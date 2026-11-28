import { getString } from "../../utils/locale";
import { h } from "../ui/dom";
import type { WikiReview } from "./store";

export function renderWikiReview(doc: Document, review: WikiReview) {
  return h(
    doc,
    "div",
    { class: "sap-write-note" },
    ...review.changes.map((change) => {
      const section = h(
        doc,
        "section",
        {},
        h(doc, "strong", {}, change.title),
        h(
          doc,
          "p",
          {},
          getString(`wiki-review-${change.action}`) +
            " · " +
            getString(`wiki-${change.kind}`),
        ),
        h(doc, "p", {}, change.summary),
      );
      if (change.addedAliases.length) {
        section.append(
          h(
            doc,
            "p",
            {},
            getString("wiki-review-added-aliases", {
              aliases: change.addedAliases.join(", "),
            }),
          ),
        );
      }
      for (const entry of [
        ...change.findings,
        ...change.links.map((link) => ({
          text: link.label + " → " + link.title,
          evidence: link.evidence,
        })),
        ...change.removedLinks.map((link) => ({
          text: getString("wiki-review-removed-evidence", {
            relationship: link.label + " → " + link.title,
          }),
          evidence: link.evidence,
        })),
      ]) {
        section.append(h(doc, "p", {}, entry.text));
        for (const evidence of entry.evidence) {
          section.append(
            h(
              doc,
              "blockquote",
              {},
              evidence.quote,
              " ",
              h(
                doc,
                "a",
                {
                  href: evidence.url,
                  click: (event: Event) => {
                    event.preventDefault();
                    Zotero.getMainWindow()?.ZoteroPane.loadURI(evidence.url);
                  },
                },
                "p. " + evidence.page,
              ),
            ),
          );
        }
      }
      return section;
    }),
  );
}
