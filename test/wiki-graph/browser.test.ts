import { assert } from "chai";
import { createWikiBrowser } from "../../src/modules/wiki/browser";
import { mainWindow } from "../helpers";

describe("Wiki browser", () => {
  it("keeps empty state and catalog controls mutually exclusive", async () => {
    const doc = mainWindow().document;
    const root = doc.createElementNS(
      "http://www.w3.org/1999/xhtml",
      "section",
    ) as HTMLElement;
    let pages: Awaited<ReturnType<Parameters<typeof createWikiBrowser>[1]>> =
      [];
    const view = createWikiBrowser(
      root,
      async () => pages,
      () => {},
    );
    const hidden = (selector: string) =>
      !!root.querySelector(selector)?.closest("[hidden]");
    try {
      await view.show();
      assert.isTrue(
        hidden("input[type=search]"),
        "the empty Wiki has no search field",
      );
      assert.isTrue(
        hidden(".sap-wiki-content"),
        "the empty Wiki has no split panes",
      );
      assert.include(
        root.querySelector(".sap-wiki-empty")?.textContent,
        "No Wiki pages",
      );
      pages = [
        {
          key: "paper",
          title: "First source",
          kind: "paper",
          summary: "Summary",
          aliases: [],
          findings: [],
          links: [],
        },
      ];
      await view.show();
      assert.isTrue(hidden(".sap-wiki-empty"));
      assert.isFalse(hidden(".sap-ui-field[type=search]"));
      assert.exists(view.network.querySelector(".sap-ui-segments"));
      assert.exists(
        root.querySelector(
          '.sap-wiki-list .sap-ui-list-row[aria-current="true"]',
        ),
      );
    } finally {
      view.dispose();
    }
  });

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
      search.value = "";
      search.dispatchEvent(new (mainWindow().Event)("input"));
      const papers = root.querySelector<HTMLButtonElement>(
        "[aria-controls=sap-wiki-papers]",
      )!;
      const concepts = root.querySelector<HTMLButtonElement>(
        "[aria-controls=sap-wiki-concepts]",
      )!;
      assert.exists(papers, "the papers have a folder toggle");
      assert.exists(concepts, "the concepts have a folder toggle");
      papers.click();
      assert.equal(papers.getAttribute("aria-expanded"), "false");
      assert.equal(concepts.getAttribute("aria-expanded"), "true");
      assert.exists(root.querySelector("#sap-wiki-papers[hidden]"));
      papers.click();
      assert.notExists(root.querySelector("#sap-wiki-papers[hidden]"));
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
