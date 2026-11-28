import Graph from "graphology";
import forceAtlas2 from "graphology-layout-forceatlas2";
import type { GraphLayout } from "./graph-data";

const worker = globalThis as unknown as {
  onmessage: (event: MessageEvent) => void;
  postMessage: (positions: Record<string, { x: number; y: number }>) => void;
};

worker.onmessage = (event) => {
  const data = event.data as GraphLayout;
  const graph = new Graph({ type: "undirected" });
  for (const [key, point] of data.nodes) graph.addNode(key, point);
  for (const [source, target] of data.edges)
    graph.mergeUndirectedEdge(source, target);
  worker.postMessage(
    forceAtlas2(graph, {
      iterations: Math.min(60, Math.max(12, Math.floor(24_000 / graph.order))),
      settings: {
        ...forceAtlas2.inferSettings(graph),
        barnesHutOptimize: true,
      },
    }),
  );
};
