import { assert } from "chai";
import { parseWikiResponse } from "../../src/modules/wiki/ingest";
import { setLibraryDefaultModel } from "../../src/agents/store";
import { pdfURI } from "../../src/context/paper";
import { hasWikiPaper, listWikiPages } from "../../src/modules/wiki/store";
import { setWriteAllowed, writeAllowed } from "../../src/writes/request";
import {
  mainWindow,
  makeAgent,
  makePaper,
  reset,
  until,
  use,
} from "../helpers";

describe("Wiki proposal response", function () {
  this.timeout(60_000);

  it("shows the originating PDF evidence and waits for whole-batch approval", async function () {
    await reset();
    const fixture = await makeAgent("Wiki Reader");
    const profile = fixture.profile(["--models"]);
    use(profile);
    setLibraryDefaultModel({ profileId: profile.id, modelId: "careful" });
    const attachment = await makePaper(
      fixture.dir,
      "Wiki fixture",
      "wiki-reader",
    );
    const paper = attachment.parentItem!;
    const host = mainWindow();
    const previousWriteMode = writeAllowed();
    setWriteAllowed(true);
    await Zotero.Reader.open(attachment.id);
    const reader = Zotero.Reader.getByTabID(host.Zotero_Tabs.selectedID)!;
    const other = await makePaper(
      fixture.dir,
      "Other Wiki fixture",
      "other-wiki-reader",
    );
    await Zotero.Reader.open(other.id);
    let otherTab = host.Zotero_Tabs.selectedID;
    host.Zotero_Tabs.select(reader.tabID);
    const button = () =>
      reader._iframeWindow?.document.querySelector<HTMLButtonElement>(
        ".sapientia-wiki-reader",
      );
    const dialog = () =>
      reader._iframeWindow?.document.querySelector<HTMLDialogElement>(
        "dialog[open]",
      );
    try {
      await until(() => button()?.textContent);
      button()!.click();
      host.Zotero_Tabs.select(otherTab);
      await until(dialog);
      assert.equal(host.Zotero_Tabs.selectedID, otherTab);
      assert.equal(
        dialog()!.querySelector("a")?.getAttribute("href"),
        pdfURI(attachment) + "?page=1",
      );
      host.Zotero_Tabs.close(otherTab);
      host.Zotero_Tabs.select(reader.tabID);
      assert.include(dialog()!.textContent, "wiki-reader page one");
      assert.isFalse(await hasWikiPaper(paper));
      dialog()!.querySelector("button")!.click();
      await until(() => !button()!.disabled);
      assert.isFalse(await hasWikiPaper(paper));
      button()!.click();
      await until(dialog);
      dialog()!.querySelectorAll("button")[1].click();
      await until(() => hasWikiPaper(paper));
      await until(
        () => !button()!.disabled && button()!.textContent?.includes("Update"),
      );
      assert.isFalse(await hasWikiPaper(other.parentItem!));
      const prompts = (await fixture.received()).filter(
        (entry) => entry.method === "session/prompt",
      );
      assert.lengthOf(prompts, 2);
      for (const entry of prompts) {
        assert.equal(
          JSON.parse(entry.params.prompt[1].text).title,
          paper.getField("title"),
        );
      }
      await Zotero.Reader.open(other.id);
      otherTab = host.Zotero_Tabs.selectedID;
      const otherReader = Zotero.Reader.getByTabID(otherTab)!;
      const otherButton = () =>
        otherReader._iframeWindow?.document.querySelector<HTMLButtonElement>(
          ".sapientia-wiki-reader",
        );
      await until(() => otherButton()?.textContent);
      const originalParent = other.parentItem!;
      other.parentID = paper.id;
      await other.saveTx();
      await until(() => otherButton()?.textContent?.includes("Update"));
      other.parentID = originalParent.id;
      await other.saveTx();
      await until(() => otherButton()?.textContent?.includes("Add"));
      otherButton()!.click();
      const secondReview = () =>
        otherReader._iframeWindow?.document.querySelector<HTMLDialogElement>(
          "dialog[open]",
        );
      await until(secondReview);
      assert.include(
        secondReview()!.textContent,
        "The marker differs in the second source.",
      );
      secondReview()!.querySelectorAll("button")[1].click();
      await until(() => hasWikiPaper(other.parentItem!));
      const concepts = (await listWikiPages()).filter(({ aliases }) =>
        aliases.includes("Source marker"),
      );
      assert.lengthOf(concepts, 1);
      assert.sameMembers(
        concepts[0].links.flatMap(({ evidence }) =>
          evidence.map(({ attachmentKey }) => attachmentKey),
        ),
        [attachment.key, other.key],
      );
    } finally {
      if (Zotero.Reader.getByTabID(otherTab)) host.Zotero_Tabs.close(otherTab);
      setWriteAllowed(previousWriteMode);
      host.Zotero_Tabs.close(reader.tabID);
      setLibraryDefaultModel(null);
      await reset();
    }
  });

  it("rejects free text and incomplete proposals", function () {
    assert.throws(() => parseWikiResponse("Done"));
    assert.throws(() => parseWikiResponse('{"summary":"Done"}'));
  });
});
