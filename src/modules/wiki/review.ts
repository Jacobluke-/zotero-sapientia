import { getString } from "../../utils/locale";
import { h } from "../ui/dom";
import type { prepareWikiUpdate } from "./store";

export function reviewWikiChanges(
  doc: Document,
  review: Awaited<ReturnType<typeof prepareWikiUpdate>>,
  signal: AbortSignal,
): Promise<boolean> {
  signal.throwIfAborted();
  return new Promise((resolve) => {
    const dialog = h(doc, "dialog", {
      "aria-label": getString("wiki-review-title"),
      style: "max-width:min(42rem,90vw);max-height:80vh;overflow:auto;",
    });
    const finish = (approved: boolean) => {
      signal.removeEventListener("abort", cancel);
      dialog.remove();
      resolve(approved);
    };
    const cancel = () => finish(false);
    dialog.append(h(doc, "h2", {}, getString("wiki-review-title")));
    for (const change of review.changes) {
      dialog.append(
        h(doc, "h3", {}, change.title),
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
        dialog.append(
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
        dialog.append(h(doc, "p", {}, entry.text));
        for (const evidence of entry.evidence) {
          dialog.append(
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
    }
    dialog.append(
      h(doc, "button", { click: cancel }, getString("wiki-review-cancel")),
      h(
        doc,
        "button",
        { click: () => finish(true) },
        getString("wiki-review-approve"),
      ),
    );
    dialog.addEventListener("cancel", cancel);
    signal.addEventListener("abort", cancel, { once: true });
    (doc.body ?? doc.documentElement)!.append(dialog);
    dialog.showModal();
  });
}
