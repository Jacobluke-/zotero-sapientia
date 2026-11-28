import { h } from "./dom";

export const UI_STYLES = `
.sap-ui {
  --sap-ui-bg: light-dark(#f7f7f7, #202020);
  --sap-ui-surface: light-dark(#fff, #242424);
  --sap-ui-raised: light-dark(#fff, #2d2d2d);
  --sap-ui-subtle: light-dark(rgb(0 0 0 / .03), rgb(255 255 255 / .06));
  --sap-ui-ink: light-dark(rgb(0 0 0 / .88), rgb(255 255 255 / .93));
  --sap-ui-muted: light-dark(rgb(0 0 0 / .6), rgb(255 255 255 / .67));
  --sap-ui-placeholder: light-dark(rgb(0 0 0 / .45), rgb(255 255 255 / .52));
  --sap-ui-border: light-dark(rgb(0 0 0 / .08), rgb(255 255 255 / .13));
  --sap-ui-border-strong: light-dark(rgb(0 0 0 / .22), rgb(255 255 255 / .30));
  --sap-ui-hover: light-dark(rgb(0 0 0 / .05), rgb(255 255 255 / .09));
  --sap-ui-selected: light-dark(rgb(0 0 0 / .08), rgb(255 255 255 / .13));
  --sap-ui-focus: light-dark(rgb(0 96 226 / .7), #8bbaff);
  --sap-ui-primary: var(--sap-ui-ink);
  --sap-ui-on-primary: light-dark(#fff, #191919);
  --sap-ui-accent: light-dark(#0070d6, #8bbaff);
  --sap-ui-danger: light-dark(#c4320a, #ffab95);
  --sap-ui-warning: light-dark(#b25e00, #ffc382);
  --sap-ui-success: light-dark(#167444, #79d7a1);
  --sap-ui-danger-soft: light-dark(rgb(240 68 56 / .1), rgb(240 68 56 / .17));
  --sap-ui-warning-soft: light-dark(rgb(242 138 46 / .12), rgb(242 138 46 / .17));
  --sap-ui-success-soft: light-dark(rgb(95 200 138 / .14), rgb(95 200 138 / .17));
  --sap-ui-font: system-ui, sans-serif;
  --sap-ui-mono: ui-monospace, monospace;
  --sap-ui-text: 13px;
  --sap-ui-text-small: 12px;
  --sap-ui-text-heading: 16px;
  --sap-ui-radius-small: 5px;
  --sap-ui-radius-control: 7px;
  --sap-ui-radius-panel: 10px;
  --sap-ui-radius-pill: 999px;
  --sap-ui-shadow-1: 0 0 0 .5px rgb(0 0 0 / .06), 0 1px 1px -1px rgb(0 0 0 / .10), 0 1px 2px rgb(0 0 0 / .05);
  --sap-ui-shadow-2: 0 0 0 .5px rgb(0 0 0 / .08), 0 8px 24px -6px rgb(0 0 0 / .14), 0 2px 6px -2px rgb(0 0 0 / .06);
  --sap-ui-space-1: 2px;
  --sap-ui-space-2: 4px;
  --sap-ui-space-3: 6px;
  --sap-ui-space-4: 8px;
  --sap-ui-space-5: 12px;
  --sap-ui-space-6: 16px;
  --sap-ui-space-7: 24px;
  --sap-ui-height-small: 24px;
  --sap-ui-height: 28px;
  --sap-ui-height-large: 32px;
  --sap-ui-duration-quick: 120ms;
  --sap-ui-duration-standard: 220ms;
  --sap-ui-duration-panel: 320ms;
  --sap-ui-ease: cubic-bezier(.22, 1, .36, 1);
  --sap-ui-layer-sticky: 1;
  --sap-ui-layer-overlay: 6;
  color: var(--sap-ui-ink);
  font: var(--sap-ui-text)/1.5 var(--sap-ui-font);
}
:where(.sap-ui) [hidden] { display: none !important; }
:where(.sap-ui) :is(button, a, summary, [tabindex]):focus-visible {
  outline: 2px solid var(--sap-ui-focus);
  outline-offset: 2px;
}
:where(.sap-ui) :is(.sap-ui-list-row, [role="menuitem"], [role="option"], [role="tab"]):focus-visible {
  outline-offset: -2px;
}
:where(.sap-ui) :is(.sap-ui-button, .sap-ui-icon-button) {
  appearance: none;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--sap-ui-space-3);
  min-inline-size: 0;
  min-block-size: var(--sap-ui-height);
  padding: var(--sap-ui-space-1) var(--sap-ui-space-5);
  border: 1px solid var(--sap-ui-border);
  border-radius: var(--sap-ui-radius-control);
  background: var(--sap-ui-surface);
  color: var(--sap-ui-ink);
  font: inherit;
  line-height: 1.25;
  text-align: center;
  cursor: pointer;
}
:where(.sap-ui) .sap-ui-icon-button {
  padding: 0;
  inline-size: var(--sap-ui-height);
  flex: none;
  color: var(--sap-ui-muted);
}
:where(.sap-ui) :is(.sap-ui-icon-button, .sap-ui-button[data-variant="quiet"]) {
  border-color: transparent;
  background: transparent;
}
:where(.sap-ui) :is(.sap-ui-button, .sap-ui-icon-button):hover:enabled {
  background: var(--sap-ui-hover);
  color: var(--sap-ui-ink);
}
:where(.sap-ui) :is(.sap-ui-button, .sap-ui-icon-button):is(:active, [aria-pressed="true"], [aria-expanded="true"], [aria-selected="true"]) {
  background: var(--sap-ui-selected);
}
:where(.sap-ui) .sap-ui-button[data-variant="primary"] {
  background: var(--sap-ui-primary);
  color: var(--sap-ui-on-primary);
}
:where(.sap-ui) .sap-ui-button[data-variant="primary"]:hover:enabled {
  background: color-mix(in srgb, var(--sap-ui-primary) 90%, var(--sap-ui-surface));
  color: var(--sap-ui-on-primary);
}
:where(.sap-ui) .sap-ui-button[data-variant="danger"] {
  background: var(--sap-ui-danger-soft);
  color: var(--sap-ui-danger);
}
:where(.sap-ui) .sap-ui-button[data-variant="danger"]:hover:enabled {
  background: color-mix(in srgb, var(--sap-ui-danger) 20%, var(--sap-ui-surface));
  color: var(--sap-ui-danger);
}
:where(.sap-ui) :is(.sap-ui-button, .sap-ui-icon-button, .sap-ui-field, .sap-ui-checkbox, .sap-ui-switch):disabled {
  opacity: .5;
  cursor: default;
}
:where(.sap-ui) .sap-ui-field {
  box-sizing: border-box;
  min-inline-size: 0;
  min-block-size: var(--sap-ui-height);
  padding: var(--sap-ui-space-2) var(--sap-ui-space-4);
  border: 1px solid var(--sap-ui-border);
  border-radius: var(--sap-ui-radius-control);
  background: var(--sap-ui-surface);
  color: var(--sap-ui-ink);
  font: inherit;
}
:where(.sap-ui) .sap-ui-field::placeholder { color: var(--sap-ui-placeholder); }
:where(.sap-ui) .sap-ui-field:focus { outline: none; border-color: var(--sap-ui-border-strong); }
:where(.sap-ui) .sap-ui-field[aria-invalid="true"] { border-color: var(--sap-ui-danger); }
:where(.sap-ui) .sap-ui-checkbox { accent-color: var(--sap-ui-primary); }
:where(.sap-ui) .sap-ui-switch {
  appearance: none;
  inline-size: 28px;
  block-size: 16px;
  margin: 0;
  border: 0;
  border-radius: var(--sap-ui-radius-pill);
  background: var(--sap-ui-border-strong);
  position: relative;
  cursor: pointer;
}
:where(.sap-ui) .sap-ui-switch::after {
  content: "";
  position: absolute;
  inset-block-start: 2px;
  inset-inline-start: 2px;
  inline-size: 12px;
  block-size: 12px;
  border-radius: 50%;
  background: var(--sap-ui-on-primary);
  transition: inset-inline-start var(--sap-ui-duration-quick) var(--sap-ui-ease);
}
:where(.sap-ui) .sap-ui-switch:checked { background: var(--sap-ui-primary); }
:where(.sap-ui) .sap-ui-switch:checked::after { inset-inline-start: 14px; }
:where(.sap-ui) .sap-ui-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--sap-ui-space-2);
  padding: var(--sap-ui-space-1) var(--sap-ui-space-3);
  border-radius: var(--sap-ui-radius-small);
  background: var(--sap-ui-subtle);
  color: var(--sap-ui-ink);
  font-size: var(--sap-ui-text-small);
  line-height: 1.35;
}
:where(.sap-ui) .sap-ui-badge[data-tone="success"] {
  color: var(--sap-ui-success);
  background: var(--sap-ui-success-soft);
}
:where(.sap-ui) .sap-ui-badge[data-tone="warning"] {
  color: var(--sap-ui-warning);
  background: var(--sap-ui-warning-soft);
}
:where(.sap-ui) .sap-ui-badge[data-tone="danger"],
:where(.sap-ui) .sap-ui-error {
  color: var(--sap-ui-danger);
  background: var(--sap-ui-danger-soft);
}
:where(.sap-ui) .sap-ui-error {
  padding: var(--sap-ui-space-3) var(--sap-ui-space-4);
  border-radius: var(--sap-ui-radius-control);
  overflow-wrap: anywhere;
}
:where(.sap-ui) :is(.sap-ui-panel, .sap-ui-popover, .sap-ui-dialog),
:where(.sap-ui):is(.sap-ui-panel, .sap-ui-popover, .sap-ui-dialog) {
  box-sizing: border-box;
  border: 1px solid var(--sap-ui-border);
  border-radius: var(--sap-ui-radius-panel);
  background: var(--sap-ui-surface);
  color: var(--sap-ui-ink);
}
:where(.sap-ui) :is(.sap-ui-popover, .sap-ui-dialog),
:where(.sap-ui):is(.sap-ui-popover, .sap-ui-dialog) {
  background: var(--sap-ui-raised);
  box-shadow: var(--sap-ui-shadow-2);
}
:where(.sap-ui) .sap-ui-popover, :where(.sap-ui).sap-ui-popover {
  padding: var(--sap-ui-space-2);
}
:where(.sap-ui) .sap-ui-dialog {
  inline-size: min(360px, calc(100% - 32px));
  padding: var(--sap-ui-space-6);
}
:where(.sap-ui) .sap-ui-dialog::backdrop { background: rgb(0 0 0 / .22); }
:where(.sap-ui) .sap-ui-dialog h2 { margin: 0; font-size: var(--sap-ui-text-heading); overflow-wrap: anywhere; }
:where(.sap-ui) .sap-ui-dialog-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sap-ui-space-4);
  justify-content: end;
  margin-block-start: var(--sap-ui-space-5);
}
:where(.sap-ui) .sap-ui-list-row {
  min-inline-size: 0;
  border-radius: var(--sap-ui-radius-control);
}
:where(.sap-ui) .sap-ui-list-row:is(:hover, :focus-within) { background: var(--sap-ui-hover); }
:where(.sap-ui) .sap-ui-list-row:is([aria-current="true"], [aria-selected="true"], [aria-checked="true"]) {
  background: var(--sap-ui-selected);
}
:where(.sap-ui) .sap-ui-segments {
  display: inline-flex;
  gap: var(--sap-ui-space-1);
  padding: var(--sap-ui-space-1);
  border-radius: var(--sap-ui-radius-control);
  background: var(--sap-ui-subtle);
}
@media (prefers-reduced-motion: reduce) {
  .sap-ui {
    --sap-ui-duration-quick: 0ms;
    --sap-ui-duration-standard: 0ms;
    --sap-ui-duration-panel: 0ms;
  }
}
`;

const mountedStyles = new WeakMap<
  Document,
  { style: HTMLStyleElement; count: number }
>();

export function ensureUIStyles(doc: Document): () => void {
  let mounted = mountedStyles.get(doc);
  if (!mounted) {
    const style = h(doc, "style", {}, UI_STYLES);
    (doc.head ?? doc.documentElement)?.append(style);
    mounted = { style, count: 0 };
    mountedStyles.set(doc, mounted);
  }
  mounted.count++;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--mounted.count === 0) {
      mounted.style.remove();
      mountedStyles.delete(doc);
    }
  };
}
