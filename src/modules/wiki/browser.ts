import {
  ArrowUpRight,
  BookOpen,
  Folder,
  FolderOpen,
  Network,
  PanelRightClose,
  Search,
} from "lucide";
import { getString } from "../../utils/locale";
import { h, iconButton, lucideIcon } from "../ui/dom";
import { dismissOnEscape } from "../ui/overlay";
import { createWikiGraph } from "./graph";
import type { WikiEvidence, WikiPage } from "./model";
import { wikiStyles } from "./browser-styles";

export function createWikiBrowser(
  container: HTMLElement,
  load: () => Promise<WikiPage[]>,
  openURL: (url: string) => void,
  onNetworkChange?: (open: boolean) => void,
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
    class: "sap-ui-field sap-wiki-search",
    placeholder: getString("wiki-search"),
    "aria-label": getString("wiki-search"),
    input: () => renderList(),
  });
  const toggle = iconButton(
    doc,
    getString("wiki-network"),
    Network,
    () => {
      graphOpen = !graphOpen;
      renderGraph();
    },
    "sap-wiki-network-toggle",
  );
  toggle.setAttribute("aria-controls", "sap-wiki-network");
  const global = h(
    doc,
    "button",
    {
      type: "button",
      class: "sap-ui-button",
      "data-variant": "quiet",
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
      class: "sap-ui-button",
      "data-variant": "quiet",
      click: () => {
        local = true;
        renderGraph();
      },
    },
    getString("wiki-neighborhood"),
  );
  const graphPanel = h(
    doc,
    "aside",
    {
      id: "sap-wiki-network",
      class: "sap-wiki-graph-panel sap-ui-panel sap-library-inspector",
      "aria-label": getString("wiki-network"),
    },
    h(
      doc,
      "header",
      { class: "sap-wiki-network-heading" },
      h(doc, "h2", {}, getString("wiki-network")),
      iconButton(
        doc,
        getString("wiki-close-network"),
        PanelRightClose,
        closeNetwork,
        "sap-wiki-close-network",
      ),
    ),
    h(
      doc,
      "div",
      { class: "sap-wiki-graph-toolbar" },
      h(
        doc,
        "div",
        {
          class: "sap-ui-segments",
          role: "group",
          "aria-label": getString("wiki-network"),
        },
        global,
        nearby,
      ),
    ),
  );
  const canvas = h(doc, "div", {
    class: "sap-wiki-graph",
    "aria-hidden": "true",
  });
  const unavailable = h(
    doc,
    "p",
    { role: "status", class: "sap-wiki-graph-status" },
    getString("wiki-graph-unavailable"),
  );
  unavailable.hidden = true;
  graphPanel.append(canvas, unavailable);
  graphPanel.hidden = true;
  dismissOnEscape(graphPanel, closeNetwork);
  const folders = [
    createFolder("paper", "sap-wiki-papers", getString("wiki-papers")),
    createFolder("concept", "sap-wiki-concepts", getString("wiki-concepts")),
  ];
  const details = h(doc, "article", {
    class: "sap-wiki-details",
    tabindex: "-1",
  });
  const status = h(doc, "p", { class: "sap-wiki-status", role: "status" });
  const unmatched = h(
    doc,
    "p",
    { class: "sap-wiki-status", role: "status", hidden: true },
    getString("wiki-no-results"),
  );
  const empty = h(
    doc,
    "div",
    { class: "sap-wiki-empty", role: "status", hidden: true },
    h(
      doc,
      "span",
      { class: "sap-wiki-empty-icon" },
      lucideIcon(doc, BookOpen, 20),
    ),
    h(doc, "h2", {}, getString("wiki-empty")),
  );
  const toolbar = h(
    doc,
    "header",
    { class: "sap-wiki-toolbar", hidden: true },
    h(doc, "h2", {}, getString("wiki-title")),
    h(
      doc,
      "div",
      { class: "sap-wiki-search-control" },
      lucideIcon(doc, Search, 15),
      search,
    ),
    toggle,
  );
  const content = h(
    doc,
    "div",
    { class: "sap-wiki-content", hidden: true },
    h(
      doc,
      "nav",
      { class: "sap-wiki-index", "aria-label": getString("wiki-title") },
      ...folders.map(({ element }) => element),
      unmatched,
    ),
    details,
  );
  const root = h(
    doc,
    "section",
    { class: "sap-wiki" },
    h(doc, "style", {}, wikiStyles),
    toolbar,
    status,
    empty,
    content,
  );
  root.hidden = true;
  container.append(root);
  const graph = createWikiGraph(canvas, select, () => {
    canvas.hidden = true;
    unavailable.hidden = false;
  });

  function createFolder(kind: WikiPage["kind"], id: string, label: string) {
    const icon = h(
      doc,
      "span",
      { class: "sap-wiki-folder-icon" },
      lucideIcon(doc, FolderOpen, 15),
    );
    const list = h(doc, "ul", {
      id,
      class: "sap-wiki-list",
      "aria-label": label,
    });
    const button = h(
      doc,
      "button",
      {
        type: "button",
        class: "sap-ui-list-row sap-wiki-folder-toggle",
        "aria-expanded": "true",
        "aria-controls": id,
        click: () => {
          list.hidden = !list.hidden;
          button.setAttribute("aria-expanded", String(!list.hidden));
          icon.replaceChildren(
            lucideIcon(doc, list.hidden ? Folder : FolderOpen, 15),
          );
        },
      },
      icon,
      label,
    );
    return {
      kind,
      list,
      element: h(doc, "div", { class: "sap-wiki-folder" }, button, list),
    };
  }

  function renderList() {
    const query = search.value.trim().toLocaleLowerCase();
    const matches = [...pages.values()].filter((page) =>
      [page.title, ...page.aliases, page.summary].some((part) =>
        part.toLocaleLowerCase().includes(query),
      ),
    );
    for (const folder of folders) {
      const items = matches.filter((page) => page.kind === folder.kind);
      folder.element.hidden = !!query && items.length === 0;
      folder.list.replaceChildren(
        ...items.map((page) =>
          h(
            doc,
            "li",
            {},
            h(
              doc,
              "button",
              {
                type: "button",
                class: "sap-ui-list-row",
                "aria-current": String(page.key === selected),
                title: page.title,
                click: () => select(page.key),
              },
              h(doc, "span", {}, page.title),
            ),
          ),
        ),
      );
    }
    unmatched.hidden = matches.length > 0;
  }

  function evidenceLinks(evidence: WikiEvidence[]) {
    return evidence.map(({ quote, url, page }) =>
      h(
        doc,
        "blockquote",
        { class: "sap-wiki-evidence" },
        h(doc, "p", {}, quote),
        h(
          doc,
          "a",
          {
            href: url,
            class: "sap-ui-badge sap-wiki-source",
            click: (event) => {
              event.preventDefault();
              openURL(url);
            },
          },
          getString("answer-source-page", { page }),
          lucideIcon(doc, ArrowUpRight, 12),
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
        "header",
        { class: "sap-wiki-page-heading" },
        h(
          doc,
          "span",
          { class: "sap-ui-badge" },
          getString(page.kind === "concept" ? "wiki-concept" : "wiki-paper"),
        ),
        h(doc, "h2", {}, page.title),
        page.aliases.length
          ? h(doc, "p", { class: "sap-wiki-aliases" }, page.aliases.join(" · "))
          : null,
      ),
      h(doc, "p", { class: "sap-wiki-summary" }, page.summary),
    );
    if (page.findings.length)
      details.append(
        h(doc, "h3", {}, getString("wiki-findings")),
        h(
          doc,
          "ul",
          { class: "sap-wiki-findings" },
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
          { class: "sap-wiki-links" },
          ...page.links.map((link) => {
            const target = pages.get(link.targetKey);
            return h(
              doc,
              "li",
              {},
              h(
                doc,
                "div",
                { class: "sap-wiki-relationship" },
                h(doc, "span", {}, link.label),
                target
                  ? h(
                      doc,
                      "button",
                      {
                        type: "button",
                        class: "sap-ui-button",
                        "data-variant": "quiet",
                        click: () => select(target.key),
                      },
                      target.title,
                      lucideIcon(doc, ArrowUpRight, 13),
                    )
                  : null,
              ),
              ...evidenceLinks(link.evidence),
            );
          }),
        ),
      );
  }

  function renderGraph() {
    const open = visible && graphOpen && pages.size > 0;
    toggle.setAttribute("aria-expanded", String(open));
    graphPanel.hidden = !visible;
    graphPanel.toggleAttribute("inert", !open);
    graphPanel.setAttribute("aria-hidden", String(!open));
    onNetworkChange?.(open);
    global.setAttribute("aria-pressed", String(!local));
    nearby.setAttribute("aria-pressed", String(local));
    nearby.disabled = !selected;
    if (!open) {
      graph.hide();
      return;
    }
    canvas.hidden = false;
    unavailable.hidden = true;
    graph.show(pages, selected, local);
  }

  function closeNetwork() {
    if (!graphOpen) return;
    toggle.focus();
    graphOpen = false;
    renderGraph();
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
    renderGraph();
  }

  return {
    network: graphPanel,
    async show() {
      if (disposed) return;
      const request = ++generation;
      visible = true;
      root.hidden = false;
      if (!pages.size && empty.hidden)
        status.textContent = getString("wiki-loading");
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
        const populated = pages.size > 0;
        status.textContent = "";
        toolbar.hidden = content.hidden = !populated;
        empty.hidden = populated;
        renderList();
        renderDetails();
        renderGraph();
      } catch {
        if (request === generation) {
          empty.hidden = true;
          status.textContent = getString("wiki-load-error");
        }
      }
    },
    hide,
    dispose() {
      disposed = true;
      hide();
      graph.dispose();
      graphPanel.remove();
      root.remove();
    },
  };
}
