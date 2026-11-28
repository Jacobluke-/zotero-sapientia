import { assert } from "chai";
import { createWikiBrowser } from "../../src/modules/wiki/browser";
import { mainWindow } from "../helpers";

describe("Wiki browser", () => {
  it("finds aliases and opens evidence from a related page", async () => {
    const doc = mainWindow().document;
    const root = doc.createElementNS(
      "http://www.w3.org/1999/xhtml",
      "section",
    ) as HTMLElement;
    const opened: string[] = [];
    const url = "zotero://open-pdf/library/items/PDFKEY01?page=3";
    const view = createWikiBrowser(
      root,
      async () => [
        {
          key: "concept",
          title: "Language Models",
          kind: "concept",
          summary: "A concept",
          aliases: ["LLM"],
          findings: [],
          links: [{ targetKey: "paper", label: "Supported by", evidence: [] }],
        },
        {
          key: "paper",
          title: "A paper",
          kind: "paper",
          summary: "A paper summary",
          aliases: [],
          findings: [
            {
              text: "A finding",
              evidence: [
                { attachmentKey: "PDFKEY01", page: 3, quote: "A quote", url },
              ],
            },
          ],
          links: [],
        },
      ],
      (value) => opened.push(value),
    );
    try {
      await view.show();
      const search = root.querySelector("input")!;
      search.value = "llm";
      search.dispatchEvent(new (mainWindow().Event)("input"));
      const results = root.querySelectorAll(
        ".sap-wiki-list button",
      ) as NodeListOf<HTMLButtonElement>;
      assert.deepEqual(
        Array.from<HTMLButtonElement>(results).map((button) =>
          button.textContent?.trim(),
        ),
        ["Language Models"],
      );
      results[0].click();
      root
        .querySelector<HTMLButtonElement>(".sap-wiki-details button")!
        .click();
      root.querySelector<HTMLAnchorElement>(".sap-wiki-details a")!.click();
      assert.deepEqual(opened, [url]);
    } finally {
      view.dispose();
    }
  });
});
