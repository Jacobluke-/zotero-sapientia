import { assert } from "chai";
import { createWikiGraph } from "../../src/modules/wiki/graph";
import type { WikiPage } from "../../src/modules/wiki/model";
import { mainWindow } from "../helpers";

const profile = Services.env.get("SAPIENTIA_WIKI_GRAPH_PROFILE");

(profile ? describe : describe.skip)("Wiki graph profile", () => {
  it("profiles a thousand pages and three thousand links", async () => {
    const win = mainWindow();
    const doc = win.document;
    const container = doc.createElementNS(
      "http://www.w3.org/1999/xhtml",
      "div",
    ) as HTMLElement;
    container.style.cssText =
      "position: fixed; inset: 40px auto auto 40px; width: 800px; height: 450px; z-index: 9999";
    doc.documentElement!.append(container);
    const realm = win as unknown as {
      Worker: { prototype: Worker };
      WebGL2RenderingContext: {
        prototype: { drawArraysInstanced: (...args: number[]) => void };
      };
      MouseEvent: new (type: string, options: Record<string, unknown>) => Event;
      WheelEvent: new (type: string, options: Record<string, unknown>) => Event;
      performance: { now(): number };
    };
    const now = () => realm.performance.now();
    const worker = realm.Worker.prototype;
    const gl = realm.WebGL2RenderingContext.prototype;
    const post = worker.postMessage;
    const terminate = worker.terminate;
    const draw = gl.drawArraysInstanced;
    let draws = 0;
    let starts = 0;
    let stops = 0;
    const layouts: number[] = [];
    worker.postMessage = function (message) {
      starts++;
      const start = now();
      this.addEventListener("message", () => layouts.push(now() - start), {
        once: true,
      });
      return post.call(this, message, []);
    };
    worker.terminate = function () {
      stops++;
      return terminate.call(this);
    };
    gl.drawArraysInstanced = function (...args) {
      draws++;
      return draw.apply(this, args);
    };
    const graph = createWikiGraph(
      container,
      () => {},
      () => assert.fail("WebGL2 is required for profiling"),
    );
    const pages = new Map<string, WikiPage>();
    for (let i = 0; i < 1000; i++) {
      const key = "page-" + i;
      pages.set(key, {
        key,
        kind: i % 3 === 0 ? "paper" : "concept",
        title: "Wiki page " + i,
        summary: "",
        aliases: [],
        findings: [],
        links: [1, 17, 109].map((offset) => ({
          targetKey: "page-" + ((i + offset) % 1000),
          label: "Related",
          evidence: [],
        })),
      });
    }
    const memory = Reflect.get(
      Components.classes,
      "@mozilla.org/memory-reporter-manager;1",
    ).getService(Components.interfaces.nsIMemoryReporterManager);
    const readMemory = () => ({
      residentBytes: Number(memory.resident),
      heapBytes: Number(memory.heapAllocated),
    });
    const frame = () =>
      new Promise<number>((resolve) => win.requestAnimationFrame(resolve));
    const delay = (ms: number) =>
      new Promise<void>((resolve) => win.setTimeout(resolve, ms));
    try {
      const closedMemory = [readMemory()];
      const openTimes: number[] = [];
      const start = now();
      graph.show(pages, "page-0", false);
      openTimes.push(now() - start);
      for (let attempt = 0; stops === 0 && attempt < 200; attempt++)
        await delay(25);
      assert.lengthOf(layouts, 1);
      assert.equal(stops, 1);
      const canvases = container.querySelectorAll("canvas").length;
      assert.isAbove(canvases, 0);
      const pointer = container.querySelector(".sigma-mouse")!;
      const pointerOptions = {
        clientX: 390,
        clientY: 240,
        bubbles: true,
        cancelable: true,
      };
      await delay(200);
      const idleStart = draws;
      await delay(500);
      const settledMemory = readMemory();
      await new Promise<void>((resolve) => memory.minimizeMemoryUsage(resolve));
      const idleDrawCalls = draws - idleStart;
      assert.equal(idleDrawCalls, 0);
      const interactionStart = draws;
      pointer.dispatchEvent(new realm.MouseEvent("mousedown", pointerOptions));
      const frames: number[] = [];
      let previous = await frame();
      for (let i = 1; i <= 90; i++) {
        pointer.dispatchEvent(
          new realm.MouseEvent("mousemove", {
            ...pointerOptions,
            clientX: 390 + Math.round(60 * Math.sin(i / 8)),
          }),
        );
        if (i % 10 === 0)
          pointer.dispatchEvent(
            new realm.WheelEvent("wheel", {
              ...pointerOptions,
              deltaY: i % 20 === 0 ? -80 : 80,
            }),
          );
        const current = await frame();
        frames.push(current - previous);
        previous = current;
      }
      pointer.dispatchEvent(new realm.MouseEvent("mouseup", pointerOptions));
      const interactionDrawCalls = draws - interactionStart;
      assert.isAbove(interactionDrawCalls, 0);
      const openMemory = readMemory();
      graph.hide();
      assert.isNull(container.querySelector("canvas"));
      closedMemory.push(readMemory());
      for (let cycle = 0; cycle < 8; cycle++) {
        const opened = now();
        graph.show(pages, "page-0", false);
        openTimes.push(now() - opened);
        await frame();
        graph.hide();
        assert.isNull(container.querySelector("canvas"));
        closedMemory.push(readMemory());
      }
      assert.equal(starts, 1);
      assert.equal(stops, 1);
      graph.show(pages, "page-0", true);
      graph.hide();
      assert.equal(starts, 2);
      assert.equal(stops, 2);
      assert.isNull(container.querySelector("canvas"));
      await delay(500);
      const sorted = [...frames].sort((a, b) => a - b);
      await IOUtils.writeJSON(profile, {
        zotero: Zotero.version,
        platform: Services.appinfo.OS,
        nodes: pages.size,
        edges: 3000,
        layoutMilliseconds: layouts,
        openMilliseconds: openTimes,
        canvases,
        idleDrawCalls,
        interactionDrawCalls,
        frameIntervals: {
          count: frames.length,
          p50: sorted[45],
          p95: sorted[85],
          max: sorted[89],
        },
        workerStarts: starts,
        workerStops: stops,
        openMemory,
        closedMemory,
        settledMemory,
        collectedMemory: readMemory(),
      });
    } finally {
      graph.dispose();
      worker.postMessage = post;
      worker.terminate = terminate;
      gl.drawArraysInstanced = draw;
      container.remove();
    }
  });
});
