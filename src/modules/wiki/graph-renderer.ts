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
  const appearance = win.matchMedia("(prefers-color-scheme: dark)");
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
    appearance?.removeEventListener("change", refreshAppearance);
    renderer?.kill();
    renderer = undefined;
  }

  function refreshAppearance() {
    renderer?.setSetting("labelColor", {
      color: win.getComputedStyle(container)?.color ?? "#222",
    });
    renderer?.scheduleRefresh();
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
          label: shortLabel(page.title),
          color: page.kind === "concept" ? "#6083a2" : "#858b94",
          size: page.kind === "concept" ? 5 : 3,
        });
      });
      for (const [source, target] of edges) {
        graph.mergeUndirectedEdge(source, target, {
          size: 0.6,
        });
      }
      stopWorker();
      if (renderer) renderer.setGraph(graph);
      else {
        renderer = new Sigma(graph, container, {
          allowInvalidContainer: true,
          hideLabelsOnMove: true,
          labelFont:
            win.getComputedStyle(container)?.fontFamily ?? "sans-serif",
          labelSize: 11,
          labelDensity: 0.6,
          labelGridCellSize: 155,
          labelRenderedSizeThreshold: 4,
          labelColor: {
            color: win.getComputedStyle(container)?.color ?? "#222",
          },
          defaultDrawNodeLabel(context, node, settings) {
            if (!node.label) return;
            context.font = `${settings.labelWeight} ${settings.labelSize}px ${settings.labelFont}`;
            context.fillStyle = settings.labelColor.color ?? node.color;
            context.textBaseline = "middle";
            const width = context.measureText(node.label).width;
            const right = node.x + node.size + 4;
            const left = node.x - node.size - width - 4;
            const x = Math.max(
              4,
              right + width <= container.clientWidth - 4 ? right : left,
            );
            context.fillText(
              node.label,
              x,
              node.y,
              container.clientWidth - x - 4,
            );
          },
          edgeReducer: (_edge, data) => ({
            ...data,
            color: appearance?.matches ? "#657583" : "#a1acb6",
          }),
          defaultDrawNodeHover(context, node) {
            context.beginPath();
            context.arc(node.x, node.y, node.size + 2, 0, 2 * Math.PI);
            context.strokeStyle = node.color;
            context.lineWidth = 1;
            context.stroke();
          },
          nodeReducer: (node, data) => ({
            ...data,
            highlighted: node === selected,
            size: node === selected ? data.size + 1 : data.size,
            zIndex: node === selected ? 1 : 0,
          }),
          zIndex: true,
        });
        renderer.on("clickNode", ({ node }) => select(node));
        appearance?.addEventListener("change", refreshAppearance);
      }
      signature = next;
      layout(graph, scope, next);
    },
    hide,
  };
}

function shortLabel(title: string) {
  const characters = [...title.replace(/\s+/g, " ").trim()];
  return characters.length > 22
    ? characters.slice(0, 21).join("").trimEnd() + "\u2026"
    : characters.join("");
}

Object.assign(globalThis, { sapientiaOpenWikiGraph: openWikiGraph });
