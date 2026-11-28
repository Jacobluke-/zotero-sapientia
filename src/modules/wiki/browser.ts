import { getString } from "../../utils/locale";
import { h } from "../ui/dom";
import { createWikiGraph } from "./graph";
import type { WikiEvidence, WikiPage } from "./model";
import { wikiStyles } from "./browser-styles";

export function createWikiBrowser(
  container: HTMLElement,
  load: () => Promise<WikiPage[]>,
  openURL: (url: string) => void,
) {
  const doc = container.ownerDocument!;
  let pages = new Map<string, WikiPage>();
  let selected = "";
  let visible = false;
  let disposed = false;
  let generation = 0;
  let graphOpen = false;
  let local = false;
  const search = h(doc, "input", {
    type: "search",
    class: "sap-wiki-search",
    placeholder: getString("wiki-search"),
    "aria-label": getString("wiki-search"),
    input: () => renderList(),
  });
  const toggle = h(
    doc,
    "button",
    {
      type: "button",
      class: "sap-chat-button",
      click: () => {
        graphOpen = !graphOpen;
        renderGraph();
      },
    },
    getString("wiki-network"),
  );
  const global = h(
    doc,
    "button",
    {
      type: "button",
      class: "sap-chat-button",
      click: () => {
        local = false;
        renderGraph();
      },
    },
    getString("wiki-global"),
  );
  const nearby = h(
    doc,
    "button",
    {
      type: "button",
      class: "sap-chat-button",
      click: () => {
        local = true;
        renderGraph();
      },
    },
    getString("wiki-neighborhood"),
  );
  const graphPanel = h(
    doc,
    "section",
    { class: "sap-wiki-graph-panel" },
    h(doc, "div", { class: "sap-wiki-toolbar" }, global, nearby),
  );
  const canvas = h(doc, "div", {
    class: "sap-wiki-graph",
    "aria-hidden": "true",
  });
  const unavailable = h(
    doc,
    "p",
    { role: "status" },
    getString("wiki-graph-unavailable"),
  );
  unavailable.hidden = true;
  graphPanel.append(canvas, unavailable);
  graphPanel.hidden = true;
  const list = h(doc, "ul", {
    class: "sap-wiki-list",
    "aria-label": getString("wiki-search"),
  });
  const details = h(doc, "article", {
    class: "sap-wiki-details",
    tabindex: "-1",
  });
  const status = h(doc, "p", { class: "sap-wiki-status", role: "status" });
  const root = h(
    doc,
    "section",
    { class: "sap-wiki" },
    h(doc, "style", {}, wikiStyles),
    h(doc, "div", { class: "sap-wiki-toolbar" }, search, toggle),
    graphPanel,
    status,
    h(doc, "div", { class: "sap-wiki-content" }, list, details),
  );
  root.hidden = true;
  container.append(root);
  const graph = createWikiGraph(canvas, select, () => {
    canvas.hidden = true;
    unavailable.hidden = false;
  });

  function renderList() {
    const query = search.value.trim().toLocaleLowerCase();
    const matches = [...pages.values()].filter((page) =>
      [page.title, ...page.aliases, page.summary].some((part) =>
        part.toLocaleLowerCase().includes(query),
      ),
    );
    list.replaceChildren(
      ...matches.map((page) =>
        h(
          doc,
          "li",
          {},
          h(
            doc,
            "button",
            {
              type: "button",
              "aria-current": String(page.key === selected),
              click: () => select(page.key),
            },
            page.title,
          ),
        ),
      ),
    );
    status.textContent =
      pages.size === 0
        ? getString("wiki-empty")
        : matches.length === 0
          ? getString("wiki-no-results")
          : "";
    toggle.disabled = pages.size === 0;
  }

  function evidenceLinks(evidence: WikiEvidence[]) {
    return evidence.map(({ quote, url }) =>
      h(
        doc,
        "blockquote",
        {},
        h(
          doc,
          "a",
          {
            href: url,
            click: (event) => {
              event.preventDefault();
              openURL(url);
            },
          },
          quote,
        ),
      ),
    );
  }

  function renderDetails() {
    details.replaceChildren();
    const page = pages.get(selected);
    if (!page) return;
    details.append(
      h(
        doc,
        "p",
        { class: "sap-wiki-kind" },
        getString(page.kind === "concept" ? "wiki-concept" : "wiki-paper"),
      ),
      h(doc, "h2", {}, page.title),
      h(doc, "p", {}, page.summary),
    );
    if (page.aliases.length)
      details.append(h(doc, "p", {}, page.aliases.join(" · ")));
    if (page.findings.length)
      details.append(
        h(doc, "h3", {}, getString("wiki-findings")),
        h(
          doc,
          "ul",
          {},
          ...page.findings.map((finding) =>
            h(doc, "li", {}, finding.text, ...evidenceLinks(finding.evidence)),
          ),
        ),
      );
    if (page.links.length)
      details.append(
        h(doc, "h3", {}, getString("wiki-links")),
        h(
          doc,
          "ul",
          {},
          ...page.links.map((link) => {
            const target = pages.get(link.targetKey);
            return h(
              doc,
              "li",
              {},
              target
                ? h(
                    doc,
                    "button",
                    { type: "button", click: () => select(target.key) },
                    target.title,
                  )
                : null,
              h(doc, "p", {}, link.label),
              ...evidenceLinks(link.evidence),
            );
          }),
        ),
      );
  }

  function renderGraph() {
    toggle.setAttribute("aria-expanded", String(graphOpen));
    graphPanel.hidden = !graphOpen || pages.size === 0;
    global.setAttribute("aria-pressed", String(!local));
    nearby.setAttribute("aria-pressed", String(local));
    nearby.disabled = !selected;
    if (!visible || graphPanel.hidden) {
      graph.hide();
      return;
    }
    canvas.hidden = false;
    unavailable.hidden = true;
    graph.show(pages, selected, local);
  }

  function select(key: string) {
    selected = key;
    renderList();
    renderDetails();
    renderGraph();
    details.focus();
  }

  function hide() {
    generation++;
    visible = false;
    root.hidden = true;
    graph.hide();
  }

  return {
    async show() {
      if (disposed) return;
      const request = ++generation;
      visible = true;
      root.hidden = false;
      try {
        const loaded = await load();
        if (request !== generation) return;
        pages = new Map(
          loaded
            .sort((a, b) => a.title.localeCompare(b.title))
            .map((page) => [page.key, page]),
        );
        if (!pages.has(selected)) {
          selected = pages.keys().next().value ?? "";
          if (!selected) local = false;
        }
        renderList();
        renderDetails();
        renderGraph();
      } catch {
        if (request === generation)
          status.textContent = getString("wiki-load-error");
      }
    },
    hide,
    dispose() {
      disposed = true;
      hide();
      graph.dispose();
      root.remove();
    },
  };
}
