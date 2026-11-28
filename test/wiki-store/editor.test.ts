import { assert } from "chai";
import {
  readWikiNote,
  writeWikiNote,
  type WikiRecord,
} from "../../src/modules/wiki/note";
import { mainWindow, until } from "../helpers";

if (!Services.env.get("SAPIENTIA_TEST_WIKI_PHASE")) {
  describe("Wiki note editor", () => {
    it("keeps the Wiki marker when the native editor saves a title edit", async () => {
      const note = new Zotero.Item("note");
      note.setNote("<p>Draft</p>");
      await note.saveTx();
      const record: WikiRecord = {
        kind: "concept",
        summary: "Native round trip",
        aliases: ["A & B"],
        contributions: [],
      };
      note.setNote(writeWikiNote(note.key, "A concept", record, new Map()));
      await note.saveTx();
      const findEditor = () =>
        Zotero.Notes._editorInstances.find(({ _item }) => _item.id === note.id);
      const heading = () =>
        findEditor()?._iframeWindow.document.querySelector<HTMLElement>(
          ".ProseMirror h1",
        );
      const editorWindow = () =>
        Array.from(Services.wm.getEnumerator("")).find(
          (window) => window.name === `zotero-note-${note.id}`,
        );
      try {
        mainWindow().ZoteroPane.openNoteWindow(note.id);
        await until(heading, { timeout: 5000 }).catch((cause) => {
          throw new Error("Waiting for the native ProseMirror heading", {
            cause,
          });
        });
        const editor = findEditor()!;
        await editor._initPromise;
        const title = heading()!;
        editor._postMessage({
          action: "insertHTML",
          pos: title.textContent!.length + 1,
          html: "-edited",
        });
        await until(() => note.getNote().includes("A concept-edited"), {
          timeout: 5000,
        }).catch((cause) => {
          throw new Error(
            `Waiting for editor save. Heading: ${title.textContent}`,
            { cause },
          );
        });
        assert.deepEqual(readWikiNote(note.getNote()), {
          title: "A concept-edited",
          record,
        });
      } finally {
        editorWindow()?.close();
        await note.eraseTx();
      }
    });
  });
}
