import { assert } from "chai";
import { pdfURI } from "../../src/context/paper";
import {
  CHAT_PANE_ID,
  CHAT_TOGGLE_ID,
} from "../../src/modules/sidebar/section";
import { hasWikiPaper, listWikiPages } from "../../src/modules/wiki/store";
import { setWriteAllowed, writeAllowed } from "../../src/writes/request";
import {
  mainWindow,
  makeAgent,
  makePaper,
  plugin,
  reset,
  until,
  use,
} from "../helpers";

describe("Wiki from the paper Agent", function () {
  this.timeout(60_000);

  it("uses the chat and requires approval for the originating PDF", async function () {
    await reset();
    const agent = await makeAgent("Wiki tool");
    use(agent.profile(["--capabilities", '{"mcpCapabilities":{"http":true}}']));
    const sourceTitle = "Le marqueur dans la source";
    const quote = "Le marqueur figure dans la source.";
    const first = await makePaper(agent.dir, sourceTitle, "wiki-from-chat", {
      pages: [quote],
    });
    const second = await makePaper(agent.dir, "Other tab", "wiki-other-tab");
    const host = mainWindow();
    const pane = host.document.getElementById(CHAT_PANE_ID) as XULElement;
    const toggle = host.document.getElementById(CHAT_TOGGLE_ID)!;
    const previousMode = writeAllowed();
    setWriteAllowed(true);
    await Zotero.Reader.open(second.id);
    const otherTab = host.Zotero_Tabs.selectedID;
    await Zotero.Reader.open(first.id);
    const originalTab = host.Zotero_Tabs.selectedID;
    const reader = Zotero.Reader.getByTabID(originalTab)!;
    const review = () =>
      pane.querySelector<HTMLElement>(
        '.sap-write-review[data-phase="pending"]',
      );
    const send = async () => {
      const input = pane.querySelector<HTMLTextAreaElement>(".sap-chat-input")!;
      input.value = "把这篇论文加入 Wiki";
      input.dispatchEvent(new host.Event("input"));
      const submit =
        pane.querySelector<HTMLButtonElement>(".sap-composer-send")!;
      await until(() => !submit.disabled);
      submit.click();
    };
    try {
      if (pane.hidden) toggle.dispatchEvent(new host.Event("command"));
      await until(() =>
        reader._iframeWindow?.document.querySelector(".toolbar"),
      );
      assert.notExists(
        reader._iframeWindow!.document.querySelector(".sapientia-wiki-reader"),
      );
      await send();
      host.Zotero_Tabs.select(otherTab);
      await until(review);
      assert.include(review()!.textContent, "The Marker in the Source");
      assert.include(review()!.textContent, quote);
      assert.equal(
        review()!.querySelector("a")?.getAttribute("href"),
        `${pdfURI(first)}?page=1`,
      );
      assert.isFalse(await hasWikiPaper(first.parentItem!));
      review()!
        .querySelector<HTMLButtonElement>(
          ".sap-write-action:not(.sap-write-approve)",
        )!
        .click();
      await until(() => plugin().chat.getState().execution === "idle");
      assert.isFalse(await hasWikiPaper(first.parentItem!));

      host.Zotero_Tabs.select(originalTab);
      await send();
      await until(review);
      review()!.querySelector<HTMLButtonElement>(".sap-write-approve")!.click();
      await until(() => plugin().chat.getState().execution === "idle");
      assert.isTrue(await hasWikiPaper(first.parentItem!));
      assert.isFalse(await hasWikiPaper(second.parentItem!));
      assert.equal(first.parentItem!.getField("title"), sourceTitle);
      const page = (await listWikiPages()).find(
        ({ title }) => title === "The Marker in the Source",
      );
      assert.deepEqual(page?.findings[0].evidence[0], {
        attachmentKey: first.key,
        page: 1,
        quote,
        url: `${pdfURI(first)}?page=1`,
      });
      host.Zotero_Tabs.select(otherTab);
      await send();
      await until(review);
      const synthesis =
        "A marker identified in both sources. The papers report different markers.";
      assert.include(review()!.textContent, synthesis);
      review()!.querySelector<HTMLButtonElement>(".sap-write-approve")!.click();
      await until(() => plugin().chat.getState().execution === "idle");
      assert.isTrue(await hasWikiPaper(second.parentItem!));
      const updated = (await listWikiPages()).find(
        ({ title }) => title === "Wiki fixture marker",
      );
      assert.equal(updated?.summary, synthesis);
      assert.sameMembers(
        updated!.links
          .filter(({ label }) => label === "Discussed in")
          .flatMap(({ evidence }) =>
            evidence.map(({ attachmentKey }) => attachmentKey),
          ),
        [first.key, second.key],
      );
      assert.lengthOf(
        (await agent.received()).filter(
          ({ method }) => method === "session/prompt",
        ),
        3,
      );
    } finally {
      if (!pane.hidden) toggle.dispatchEvent(new host.Event("command"));
      host.Zotero_Tabs.close(originalTab);
      host.Zotero_Tabs.close(otherTab);
      setWriteAllowed(previousMode);
      await reset();
    }
  });
});
