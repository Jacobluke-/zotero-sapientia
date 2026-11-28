import Graph from "graphology";
import Sigma from "sigma";
import { config } from "../../../package.json";
import type { GraphLayout, Point } from "./graph-data";
import type { WikiPage } from "./model";

export function openWikiGraph(
  container: HTMLElement,
  select: (key: string) => void,
) {
  let renderer: Sigma | undefined;
  let worker: Worker | undefined;
  let signature = "";
  let selected = "";
  const win = container.ownerDocument!.defaultView!;
  type LayoutCache = { signature: string; positions: Map<string, Point> };
  let globalLayout: LayoutCache | undefined;
  let localLayout: (LayoutCache & { scope: string }) | undefined;
  let workerDeadline: number | undefined;

  function stopWorker() {
    if (workerDeadline !== undefined) win.clearTimeout(workerDeadline);
    workerDeadline = undefined;
    worker?.terminate();
    worker = undefined;
  }

  function hide() {
    stopWorker();
    renderer?.kill();
    renderer = undefined;
  }

  function layout(graph: Graph, scope: string, next: string) {
    if (
      graph.order < 2 ||
      (scope ? localLayout : globalLayout)?.signature === next
    )
      return;
    const request: GraphLayout = {
      nodes: graph.mapNodes((key, { x, y }) => [key, { x, y }]),
      edges: graph.mapEdges((_key, _attributes, source, target) => [
        source,
        target,
      ]),
    };
    try {
      worker = new Worker(
        `chrome://${config.addonRef}/content/scripts/wiki-graph-worker.js`,
      );
      worker.onerror = stopWorker;
      worker.onmessage = (event) => {
        const positions = new Map<string, Point>();
        for (const [key, point] of Object.entries(
          (event as MessageEvent).data as Record<string, Point>,
        )) {
          if (!Number.isFinite(point.x) || !Number.isFinite(point.y)) continue;
          graph.mergeNodeAttributes(key, point);
          positions.set(key, point);
        }
        if (scope) localLayout = { signature: next, positions, scope };
        else globalLayout = { signature: next, positions };
        stopWorker();
      };
      workerDeadline = win.setTimeout(stopWorker, 2000);
      worker.postMessage(request);
    } catch {
      stopWorker();
    }
  }

  return {
    show(pages: ReadonlyMap<string, WikiPage>, key: string, scope: string) {
      selected = key;
      const nodes = [...pages.values()];
      const edges = nodes.flatMap((page) =>
        page.links
          .filter(
            (link) => link.targetKey !== page.key && pages.has(link.targetKey),
          )
          .map((link): [string, string] => [page.key, link.targetKey]),
      );
      const next = JSON.stringify([
        scope,
        nodes.map((page) => [page.key, page.kind, page.title]),
        edges,
      ]);
      if (renderer && signature === next) {
        renderer.scheduleRefresh();
        return;
      }
      const graph = new Graph({ type: "undirected" });
      nodes.forEach((page, index) => {
        const angle = index * Math.PI * (3 - Math.sqrt(5));
        const radius = Math.sqrt(index + 1);
        const point = (localLayout?.scope === scope
          ? localLayout.positions.get(page.key)
          : undefined) ??
          globalLayout?.positions.get(page.key) ?? {
            x: Math.cos(angle) * radius,
            y: Math.sin(angle) * radius,
          };
        graph.addNode(page.key, {
          ...point,
          label: page.title,
          color: page.kind === "concept" ? "#286e9f" : "#b26532",
          size: page.kind === "concept" ? 6 : 4,
        });
      });
      for (const [source, target] of edges) {
        graph.mergeUndirectedEdge(source, target, {
          size: 1,
          color: "#87919c",
        });
      }
      stopWorker();
      if (renderer) renderer.setGraph(graph);
      else {
        renderer = new Sigma(graph, container, {
          allowInvalidContainer: true,
          hideLabelsOnMove: true,
          labelColor: {
            color:
              container.ownerDocument!.defaultView!.getComputedStyle(container)
                ?.color ?? "#222",
          },
          nodeReducer: (node, data) => ({
            ...data,
            highlighted: node === selected,
            forceLabel: node === selected,
            zIndex: node === selected ? 1 : 0,
          }),
          zIndex: true,
        });
        renderer.on("clickNode", ({ node }) => select(node));
      }
      signature = next;
      layout(graph, scope, next);
    },
    hide,
  };
}

Object.assign(globalThis, { sapientiaOpenWikiGraph: openWikiGraph });
