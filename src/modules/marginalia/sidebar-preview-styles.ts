export const SIDEBAR_PREVIEW_STYLES = `
#sidebarContent .preview:not(.expanded3):has(> .comment > .sap-marginalia-preview) > .text {
  display: none;
}
#sidebarContent .comment:has(> .sap-marginalia-preview) {
  position: relative;
}
#sidebarContent .sap-marginalia-preview:not([data-editing]) ~ .expandable-editor {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.sap-marginalia-preview[data-editing] {
  display: none;
}
#sidebarContent .sap-marginalia-preview[data-editing] ~ .expandable-editor .editor {
  margin: 4px 8px;
  font: 13px/1.5 system-ui, sans-serif;
}
#sidebarContent .sap-marginalia-preview[data-editing] ~ .expandable-editor .editor .content {
  display: block;
  box-sizing: border-box;
  min-block-size: 4.5em;
  max-block-size: 14rem;
  overflow-y: auto;
  padding: 6px 8px;
  border: 1px solid var(--fill-quinary);
  border-radius: 7px;
  background: var(--material-background);
  scrollbar-width: none;
}
.sap-marginalia-preview {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--sap-ui-space-1);
  padding: var(--sap-ui-space-2) var(--sap-ui-space-4);
}
.sap-marginalia-preview .sap-marginalia-rendered-comment {
  min-inline-size: 0;
  overflow-wrap: anywhere;
}
.sap-marginalia-preview[data-expanded="false"] .sap-marginalia-rendered-comment {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  max-block-size: 3em;
  overflow: hidden;
}
.sap-marginalia-preview-controls {
  display: flex;
  justify-content: end;
}
.sap-marginalia-ask-footer {
  padding: 0 var(--sap-ui-space-4) var(--sap-ui-space-2);
}
.sap-marginalia-preview-controls .sap-ui-icon-button {
  --sap-ui-height: 24px;
  block-size: 24px;
}
.sap-marginalia-rendered-comment > :first-child { margin-block-start: 0; }
.sap-marginalia-rendered-comment > :last-child { margin-block-end: 0; }
.sap-marginalia-rendered-comment :is(p, blockquote, ul, ol, h1, h2, h3, h4, h5, h6) {
  margin-block: var(--sap-ui-space-2);
}
.sap-marginalia-rendered-comment :is(h1, h2, h3, h4, h5, h6) { font-size: inherit; }
.sap-marginalia-rendered-comment :is(ul, ol) { padding-inline-start: var(--sap-ui-space-6); }
.sap-marginalia-rendered-comment blockquote {
  margin-inline: 0;
  padding-inline-start: var(--sap-ui-space-3);
  border-inline-start: 2px solid var(--sap-ui-border-strong);
}
.sap-marginalia-rendered-comment :is(pre, .katex-display, table) {
  max-inline-size: 100%;
  overflow-x: auto;
}
.sap-marginalia-rendered-comment table { display: block; border-collapse: collapse; }
.sap-marginalia-rendered-comment :is(th, td) {
  padding: var(--sap-ui-space-1) var(--sap-ui-space-2);
  border: 1px solid var(--sap-ui-border);
}
.sap-marginalia-rendered-comment code { font-family: var(--sap-ui-mono); }
.sap-marginalia-rendered-comment a { color: var(--sap-ui-accent); }
.sap-marginalia-rewrite-menu:popover-open {
  display: grid;
  position: fixed;
  inset: auto;
  margin: 0;
  inline-size: 168px;
}
.sap-marginalia-rewrite-menu .sap-ui-button { justify-content: start; }
`;
