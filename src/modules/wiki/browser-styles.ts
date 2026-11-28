export const wikiStyles = `
.sap-wiki {
  display: flex;
  flex-direction: column;
  min-height: 0;
  height: 100%;
  gap: var(--sap-ui-space-2);
}
.sap-wiki [hidden], .sap-wiki[hidden], .sap-wiki-status:empty { display: none; }
.sap-wiki-toolbar { display: flex; gap: var(--sap-ui-space-2); align-items: center; }
.sap-wiki-toolbar button[aria-pressed="true"],
.sap-wiki-toolbar button[aria-expanded="true"],
.sap-wiki-list button[aria-current="true"] { background: var(--sap-ui-selected); }
.sap-wiki-search {
  flex: 1;
  min-width: 0;
  min-height: var(--sap-ui-height);
  font: inherit;
  color: inherit;
  background: transparent;
  border: 1px solid var(--sap-ui-border);
  border-radius: 5px;
  padding-inline: var(--sap-ui-space-2);
}
.sap-wiki-content {
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: var(--sap-ui-space-3);
  min-height: 0;
  overflow: hidden;
}
.sap-wiki-list, .sap-wiki-details { overflow: auto; overflow-wrap: anywhere; margin: 0; }
.sap-wiki-list {
  list-style: none;
  padding: 0 var(--sap-ui-space-2) 0 0;
  border-inline-end: 1px solid var(--sap-ui-border);
}
.sap-wiki-list button, .sap-wiki-details button {
  text-align: start;
  padding: var(--sap-ui-space-1) var(--sap-ui-space-2);
  border: 0;
  border-radius: 5px;
  color: inherit;
  background: transparent;
  font: inherit;
  cursor: pointer;
  overflow-wrap: anywhere;
}
.sap-wiki-list button { width: 100%; }
.sap-wiki-details button { padding-inline: 0; text-decoration: underline; }
.sap-wiki-details h2, .sap-wiki-details h3 { margin-block: 0.4em; font-size: 1.15em; }
.sap-wiki-kind { color: var(--sap-ui-muted); margin-block: 0; }
.sap-wiki-details blockquote { margin-inline: 0; padding-inline-start: 0.6em; border-inline-start: 2px solid var(--sap-ui-border); }
.sap-wiki-graph {
  position: relative;
  height: clamp(120px, 35vh, 400px);
  margin-block-start: var(--sap-ui-space-2);
  border-block: 1px solid var(--sap-ui-border);
}
`;
