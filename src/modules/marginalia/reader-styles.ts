export const MARGINALIA_STYLES = `
.sap-marginalia-layer {
  position: fixed;
  overflow: hidden;
  z-index: 8;
  pointer-events: none;
}
.sap-marginalia-connectors {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.sap-marginalia-connectors path {
  fill: none;
  stroke: var(--sap-annotation-color);
  stroke-width: 1.6;
  opacity: .8;
}
.sap-marginalia-card, .sap-marginalia-marker {
  position: absolute;
  box-sizing: border-box;
  pointer-events: auto;
}
.sap-marginalia-card {
  --sap-note-border: color-mix(in srgb, var(--sap-annotation-color) 85%, var(--sap-ui-surface));
  display: flex;
  flex-direction: column;
  gap: var(--sap-ui-space-3);
  padding: var(--sap-ui-space-4);
  border-color: var(--sap-note-border);
  box-shadow: var(--sap-ui-shadow-1);
  overflow-wrap: anywhere;
}
.sap-marginalia-card[data-expanded="true"],
.sap-marginalia-card[data-editing="true"] { z-index: 1; }
.sap-marginalia-card[data-expanded="true"]:not([data-editing="true"]) {
  max-height: var(--sap-marginalia-card-height);
}
.sap-marginalia-card > :not(.sap-marginalia-content) { flex: none; }
.sap-marginalia-content { display: grid; gap: var(--sap-ui-space-3); min-height: 0; }
.sap-marginalia-card[data-expanded="true"]:not([data-editing="true"]) .sap-marginalia-content {
  display: block;
  overflow-y: auto;
  overscroll-behavior: contain;
}
.sap-marginalia-card[data-expanded="true"]:not([data-editing="true"]) blockquote:not([hidden]) {
  margin-block-end: var(--sap-ui-space-3);
}
.sap-marginalia-card[data-editing="true"] {
  box-shadow: var(--sap-ui-shadow-2);
}
.sap-marginalia-card[data-menu-open="true"] { z-index: 2; }
.sap-marginalia-header, .sap-marginalia-actions {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--sap-ui-space-2);
  min-width: 0;
}
.sap-marginalia-type {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  flex: 0 0 24px;
  border-radius: var(--sap-ui-radius-control);
  color: color-mix(in srgb, var(--sap-annotation-color) 63%, var(--sap-ui-ink));
  background: color-mix(in srgb, var(--sap-annotation-color) 24%, var(--sap-ui-surface));
}
.sap-marginalia-page {
  flex: 1;
  margin-inline-start: var(--sap-ui-space-2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--sap-ui-muted);
  font-size: 11px;
}
.sap-marginalia-card blockquote, .sap-marginalia-comment {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  margin: 0;
  min-width: 0;
  max-height: 6.5em;
  overflow: hidden;
  white-space: pre-wrap;
}
.sap-marginalia-card blockquote {
  -webkit-line-clamp: 3;
  color: var(--sap-ui-muted);
  padding-inline-start: var(--sap-ui-space-3);
  border-inline-start: 2px solid var(--sap-note-border);
  font-size: 12px;
}
.sap-marginalia-comment {
  -webkit-line-clamp: 2;
  font-weight: 500;
}
.sap-marginalia-card[data-expanded="true"]:not([data-editing="true"]) :is(blockquote, .sap-marginalia-comment) {
  display: block;
  max-height: none;
  overflow: visible;
}
.sap-marginalia-card[data-expanded="true"] .sap-marginalia-disclosure svg {
  transform: rotate(180deg);
}
.sap-marginalia-icon, .sap-marginalia-marker {
  flex: 0 0 24px;
  width: 24px;
  min-width: 0;
  min-height: 0;
  block-size: 24px;
  padding: 0;
}
.sap-marginalia-header .sap-marginalia-icon svg { width: 14px; height: 14px; }
.sap-marginalia-marker {
  border: 1px solid var(--sap-annotation-color);
  color: color-mix(in srgb, var(--sap-annotation-color) 55%, var(--sap-ui-ink));
  background: color-mix(in srgb, var(--sap-annotation-color) 21%, var(--sap-ui-surface));
}
.sap-marginalia-tags { display: flex; flex-wrap: wrap; gap: var(--sap-ui-space-1); min-width: 0; }
.sap-marginalia-tags .sap-ui-badge {
  display: inline-block;
  max-width: 100%;
  overflow-wrap: anywhere;
}
.sap-marginalia-editor {
  position: relative;
  min-width: 0;
  border: 1px solid var(--sap-note-border);
  border-radius: var(--sap-ui-radius-control);
}
.sap-marginalia-editor:focus-within { border-color: var(--sap-ui-focus); }
.sap-marginalia-editor textarea.sap-ui-field {
  width: 100%;
  min-height: 61px;
  max-height: min(225px, 36vh);
  padding: var(--sap-ui-space-2) var(--sap-ui-space-3) 0;
  border: 0;
  outline-offset: -2px;
  resize: none;
  background: transparent;
}
.sap-marginalia-actions {
  justify-content: flex-end;
  padding: var(--sap-ui-space-1) var(--sap-ui-space-2) var(--sap-ui-space-1) var(--sap-ui-space-3);
}
.sap-marginalia-count {
  flex: 1;
  min-width: 0;
  color: var(--sap-ui-muted);
  font-size: 10px;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.sap-marginalia-error {
  padding: 0 var(--sap-ui-space-3) var(--sap-ui-space-2);
}
.sap-marginalia-menu {
  position: absolute;
  z-index: 2;
  top: calc(100% + var(--sap-ui-space-2));
  right: 0;
  display: grid;
  gap: var(--sap-ui-space-1);
  min-width: 144px;
  padding: var(--sap-ui-space-2);
}
.sap-marginalia-ai-menu { right: auto; left: calc(100% - 78px); }
.sap-marginalia-options { min-width: 70px; }
.sap-marginalia-ai-menu.sap-menu-inset { right: 0; left: auto; }
.sap-marginalia-menu.sap-menu-above { top: auto; bottom: calc(100% + var(--sap-ui-space-2)); }
.sap-marginalia-menu .sap-ui-button {
  justify-content: flex-start;
  white-space: nowrap;
  text-align: start;
}
.sap-marginalia-toggle[hidden] { display: none !important; }
`;
