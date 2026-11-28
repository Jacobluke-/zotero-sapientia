import type { WikiPage } from "./model";

export type Point = { x: number; y: number };
export type GraphLayout = {
  nodes: Array<[string, Point]>;
  edges: Array<[string, string]>;
};

export function oneHop(pages: ReadonlyMap<string, WikiPage>, key: string) {
  const keys = new Set([key]);
  for (const target of pages.get(key)?.links ?? []) {
    if (pages.has(target.targetKey)) keys.add(target.targetKey);
  }
  for (const page of pages.values()) {
    if (page.links.some((link) => link.targetKey === key)) keys.add(page.key);
  }
  return new Map([...pages].filter(([pageKey]) => keys.has(pageKey)));
}
