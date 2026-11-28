import { assert } from "chai";
import { LIBRARY_BUTTON_ID } from "../../src/modules/library-window";
import { mainWindow, until } from "../helpers";

describe("Library Wiki workspace", function () {
  it("opens the searchable Wiki and preserves the chat composer", async function () {
    const host = mainWindow();
    host.document
      .getElementById(LIBRARY_BUTTON_ID)!
      .dispatchEvent(new host.Event("command"));
    const getWindow = () =>
      Array.from(Services.wm.getEnumerator("")).find(
        (window) =>
          window.document.documentElement.id === "sapientia-library-agent",
      ) as Window | undefined;
    await until(() =>
      getWindow()?.document.querySelector(".sap-chat-composer"),
    );
    const window = getWindow()!;
    try {
      const composer = window.document.querySelector(".sap-chat-composer");
      const wiki = window.document.querySelector<HTMLButtonElement>(
        "#sap-library-wiki-toggle",
      );
      assert.exists(wiki, "the Library Agent provides a Wiki entry");
      wiki!.click();
      await until(() =>
        window.document.querySelector("#sap-library-wiki input[type=search]"),
      );
      assert.isFalse(
        window.document
          .getElementById("sap-library-wiki")!
          .hasAttribute("hidden"),
      );
      wiki!.click();
      assert.isTrue(
        window.document
          .getElementById("sap-library-wiki")!
          .hasAttribute("hidden"),
      );
      assert.strictEqual(
        window.document.querySelector(".sap-chat-composer"),
        composer,
      );
    } finally {
      window.close();
    }
  });
});
