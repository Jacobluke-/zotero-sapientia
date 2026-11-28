import { config } from "../../../package.json";
import { getString } from "../../utils/locale";
import { UserError, formatError } from "../../utils/errors";
import { h } from "../ui/dom";
import { ingestWikiPaper } from "./ingest";
import { reviewWikiChanges } from "./review";
import { hasWikiPaper, applyWikiUpdate } from "./store";

export function registerWikiReader() {
  const mounts = new Map<
    Document,
    {
      button: HTMLButtonElement;
      controller: AbortController;
      refresh: () => void;
    }
  >();
  const toolbar: _ZoteroTypes.Reader.EventHandler<"renderToolbar"> = ({
    reader,
    doc,
    append,
  }) => {
    if (!reader._item?.isPDFAttachment()) return;
    const source = () => {
      const attachment = reader._item;
      const paper = attachment?.parentItem;
      if (
        attachment &&
        !attachment.deleted &&
        paper &&
        !paper.deleted &&
        paper.libraryID === Zotero.Libraries.userLibraryID
      )
        return { attachment, paper };
    };
    const existing = mounts.get(doc);
    if (existing) {
      append(existing.button);
      return;
    }
    const button = h(doc, "button", {
      type: "button",
      class: "toolbarButton sapientia-wiki-reader",
    });
    const controller = new AbortController();
    const { signal } = controller;
    let revision = 0;
    const refresh = async () => {
      const current = ++revision;
      const selected = source();
      button.hidden = !selected;
      if (!selected || button.disabled || signal.aborted) return;
      const exists = await hasWikiPaper(selected.paper);
      if (revision === current && !button.disabled && !signal.aborted)
        button.textContent = getString(
          exists ? "wiki-reader-update" : "wiki-reader-add",
        );
    };
    const report = (error: unknown) => {
      if (!signal.aborted)
        doc.defaultView?.alert(
          error instanceof UserError ? formatError(error) : String(error),
        );
    };
    button.addEventListener("click", async () => {
      if (button.disabled) return;
      const selected = source();
      if (!selected) return;
      const { attachment, paper } = selected;
      button.disabled = true;
      button.textContent = getString("wiki-reader-working");
      try {
        const review = await ingestWikiPaper(attachment, paper, signal);
        signal.throwIfAborted();
        if (await reviewWikiChanges(doc, review, signal)) {
          signal.throwIfAborted();
          await applyWikiUpdate(review);
        }
      } catch (error) {
        report(error);
      } finally {
        button.disabled = false;
        if (!signal.aborted) void refresh().catch(report);
      }
    });
    doc.defaultView?.addEventListener(
      "unload",
      () => {
        controller.abort();
        mounts.delete(doc);
      },
      { once: true },
    );
    mounts.set(doc, {
      button,
      controller,
      refresh: () => void refresh().catch(report),
    });
    append(button);
    void refresh().catch(report);
  };
  Zotero.Reader.registerEventListener("renderToolbar", toolbar, config.addonID);
  const observer = Zotero.Notifier.registerObserver(
    {
      notify() {
        for (const mount of mounts.values()) mount.refresh();
      },
    },
    ["item"],
    "sapientia-wiki-reader",
  );
  return () => {
    Zotero.Notifier.unregisterObserver(observer);
    Zotero.Reader.unregisterEventListener("renderToolbar", toolbar);
    for (const { button, controller } of mounts.values()) {
      controller.abort();
      button.remove();
    }
    mounts.clear();
  };
}
