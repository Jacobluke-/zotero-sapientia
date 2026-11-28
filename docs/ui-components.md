# Sapientia UI components

Sapientia uses affectUI design tokens and interaction patterns in four Zotero surfaces. The components use native HTML elements inside the host documents. The native Zotero toolbar, item sidebar, Preferences window, and PDF Reader continue to own their outer layout. [Epic #26](https://github.com/TerenceLiu98/zotero-sapientia/issues/26) · [affectUI Design System](https://www.affectui.com/design-system)

## Shared entry points

Load [shared styles](../src/modules/ui/styles.ts) with `ensureUIStyles(doc)` and apply `sap-ui` to the plugin-owned root. Call the returned cleanup function when the surface unmounts. Styles are reference-counted per document so a panel and a transient annotation editor can share one copy. The root scopes theme and interaction styles away from native Zotero controls.

Add a class to the native control with [the DOM helpers](../src/modules/ui/dom.ts). Keep labels, focus targets, view state, and persistence in the feature module.

```ts
const releaseUIStyles = ensureUIStyles(doc);
const settings = h(doc, "section", { class: "sap-ui" });
const save = h(
  doc,
  "button",
  {
    class: "sap-ui-button",
    "data-variant": "primary",
    type: "button",
    click: saveSettings,
  },
  saveLabel,
);
settings.append(save);
// The surface calls releaseUIStyles() when it unmounts.
```

| Pattern                                | Shared entry and states                                                                                                                                                                                                                                               | Replaces                                                                                              |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Buttons and icon buttons               | `sap-ui-button`, `iconButton()`, and `setIconButton()`. Use primary, quiet, or danger variants as applicable. Preserve disabled, pressed, expanded, and focus states.                                                                                                 | Separate buttons in chat, approvals, Library Agent, Settings, and the Reader.                         |
| Text fields, text areas, and selectors | `sap-ui-field` on a labeled native `input`, `textarea`, or `select`. Dynamic suggestions use a text field and a list of selectable rows. Use `aria-invalid` and an error message for invalid fields.                                                                  | Settings configuration fields, model search, chat input, and annotation editors.                      |
| Checkbox and switch                    | `sap-ui-checkbox` and `sap-ui-switch` use a native checkbox for its checked and disabled states. Give a switch a visible label and `role="switch"`.                                                                                                                   | The checkbox styling used for the Marginalia Settings toggle.                                         |
| Badges, list rows, and panels          | `sap-ui-badge`, `sap-ui-list-row`, `sap-ui-panel`, and `sap-ui-segments` share tokens. Rows use selection, current, or checked state when applicable. Badges pair semantic colors with readable status text.                                                          | Settings default-agent badges, separate option row treatments, Library Agent panels, and Reader tags. |
| Menus and popovers                     | `sap-ui-popover`, `dismissOnEscape()`, and `menuNavigation()` from [overlays](../src/modules/ui/overlay.ts). Features place popovers in their own context and restore focus to the trigger. Menus support arrows, Home, and End where they present a list of actions. | Composer permission menus, model picker containers, and Marginalia action menus.                      |
| Confirmation and feedback              | `createConfirmation()` opens a named native dialog with a focused Cancel button and a destructive action. `sap-ui-error` styles errors. Keep asynchronous state in the caller and expose errors through accessible text.                                              | Library chat deletion dialog and local treatments for form, chat, and Reader errors.                  |

The design variables in [shared styles](../src/modules/ui/styles.ts) cover light and dark colors, type, spacing, radii, shadows, focus, layers, and durations. Retain Lucide for general icon buttons, official Agent brand icons in Agent selectors and Settings, the rotating Thinking orb, and the Writing pen animation. In reduced motion, preserve the state change and remove movement. [affectUI Iconography](https://www.affectui.com/design-system/iconography) · [affectUI Focus](https://www.affectui.com/design-system/focus) · [affectUI Motion](https://www.affectui.com/design-system/motion)

## Surface inventory

| Surface       | Implementation                                                                                                                                                                                                                                                                                                                | Migration and behavior                                                                                                                                                                                                                                                                                                                        |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Paper sidebar | [Chat view](../src/modules/sidebar/view.ts), [composer](../src/modules/sidebar/composer.ts), [model picker](../src/modules/sidebar/composer-picker.ts), [permissions](../src/modules/sidebar/composer-permissions.ts), [citations](../src/modules/sidebar/answer.ts), [approval card](../src/modules/sidebar/write-review.ts) | #29 shares the Composer and its controls with Library Agent. Streaming, equations, PDF jumps, and approval or rejection keep their existing workflows. [Chat Composer](https://www.affectui.com/components/chat-composer) · [Approval Card](https://www.affectui.com/components/approval-card)                                                |
| Library Agent | [Window](../src/modules/library-window.ts), [run inspector](../src/modules/library-run.ts), and the shared chat view                                                                                                                                                                                                          | #29 and #30 migrate the chat, history rows, delete dialog, progress sidebar, and Agent Run. Preserve pane spacing, independent rounding, collapse, restoration, and the focus return from a run to its reply. [Chat Progress](https://www.affectui.com/screens/agent-chat-progress) · [Agent Run](https://www.affectui.com/screens/agent-run) |
| Settings      | [Settings pane](../src/modules/settings/pane.ts), [default model](../src/modules/settings/library-model.ts), [selection shortcut rows](../src/modules/marginalia/shortcut-settings.ts)                                                                                                                                        | #31 migrates the Agent list, editor, badges, default model selectors, Marginalia switch, and shortcut capture. Arguments and environment values remain masked.                                                                                                                                                                                |
| Marginalia    | [Reader and overlay](../src/modules/marginalia/reader.ts), [note card](../src/modules/marginalia/reader-card.ts), [draft editor](../src/modules/marginalia/editor.ts), [selection result](../src/modules/marginalia/shortcut.ts)                                                                                              | #31 migrates cards, disclosures, action menus, inline and draft editing, errors, and tags. Preserve native comment storage, highlighting, positioning, and narrow-layout markers.                                                                                                                                                             |

The migration is tracked in [#27, design tokens and inventory](https://github.com/TerenceLiu98/zotero-sapientia/issues/27), [#28, shared controls](https://github.com/TerenceLiu98/zotero-sapientia/issues/28), [#29, chat and approvals](https://github.com/TerenceLiu98/zotero-sapientia/issues/29), [#30, Library Agent](https://github.com/TerenceLiu98/zotero-sapientia/issues/30), [#31, Settings and Marginalia](https://github.com/TerenceLiu98/zotero-sapientia/issues/31), and [#32, cleanup and acceptance](https://github.com/TerenceLiu98/zotero-sapientia/issues/32).

## Zotero acceptance

The Epic #26 reference captures were made in Zotero 10.0.9 using synthetic papers, annotations, and conversations. They cover both themes, a 330 px paper sidebar, and an 820 px Agent Run. The before captures use `0c2094c`. The after captures load the packaged XPI in an isolated profile.

- [Before the AffectUI migration](ui-acceptance/affectui-before.jpg)
- [After the AffectUI migration](ui-acceptance/affectui-after.jpg)

Use a Zotero 10 test profile with a fixture Agent, a PDF with highlights and comments, and a past Library Agent conversation. Include before and after screenshots in the relevant pull request or issue. Record the Zotero version, light or dark appearance, and window or pane width beside each image.

| Surface       | Visual states                                                                                           | Workflow checks                                                                                                                                                                             |
| ------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Paper sidebar | Wide and narrow sidebar, long English and Chinese replies, streaming, citations, and an approval card   | Search and choose a model with the keyboard. Send and stop, open a PDF citation, approve one request, and deny another.                                                                     |
| Library Agent | Full-width workspace, both sidebars collapsed, narrow progress drawer, run inspector, and delete dialog | Navigate chat history and restore a session. Delete a chat and reopen the window. Inspect a run, return to its reply, and verify focus returns.                                             |
| Settings      | Saved and detected agents, agent editor, invalid field, model selection, and Marginalia settings        | Add or edit an Agent, set the default model, assign and clear a shortcut, and reopen Settings to confirm the saved value. Use Escape to return focus to the edit control.                   |
| Marginalia    | Wide and narrow Reader, split view, collapsed and expanded comments, long text, and action menu         | Expand and scroll a full note, edit and save a native annotation, and verify that Ask copies the comment into the composer. Scroll and resize the Reader to check anchoring and connectors. |

Repeat the appearance checks in light and dark. Check visible keyboard focus, Escape behavior, and reduced motion. Verify that controls remain reachable with long labels and at narrow widths. Use the following commands with `ZOTERO_PLUGIN_ZOTERO_BIN_PATH` set to Zotero 10.

```sh
npm run lint:check
npm run test:typecheck
npm test
npm run test:library-restart
npm run test:marginalia-restart
npm run build
```

Install the resulting XPI through Zotero's Plugins dialog and confirm that the packaged plugin opens each surface.
