export const wikiStyles = `
.sap-wiki {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.sap-wiki [hidden], .sap-wiki[hidden], .sap-wiki-status:empty { display: none; }
.sap-wiki-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--sap-ui-space-5);
  padding: var(--sap-ui-space-7);
  text-align: center;
}
.sap-wiki-empty-icon {
  display: grid;
  place-items: center;
  inline-size: 44px;
  block-size: 44px;
  border: 1px solid var(--sap-ui-border);
  border-radius: var(--sap-ui-radius-panel);
  background: var(--sap-ui-subtle);
  color: var(--sap-ui-muted);
}
.sap-wiki-empty h2, .sap-wiki-toolbar h2 {
  margin: 0;
  font-size: var(--sap-ui-text-heading);
  font-weight: 600;
}
.sap-wiki-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sap-ui-space-5);
  align-items: center;
  padding: var(--sap-ui-space-5) var(--sap-ui-space-6);
  border-block-end: 1px solid var(--sap-ui-border);
}
.sap-wiki-toolbar h2 { margin-inline-end: auto; }
.sap-wiki-search-control {
  position: relative;
  flex: 0 1 250px;
  min-inline-size: min(9rem, 100%);
}
.sap-wiki-search-control > svg {
  position: absolute;
  inset-inline-start: var(--sap-ui-space-4);
  inset-block-start: 50%;
  transform: translateY(-50%);
  color: var(--sap-ui-muted);
  pointer-events: none;
}
.sap-wiki-search-control .sap-wiki-search {
  inline-size: 100%;
  padding-inline-start: calc(var(--sap-ui-space-4) + 20px);
}
.sap-wiki-content {
  flex: 1;
  display: grid;
  grid-template-columns: clamp(110px, 16vw, 191px) minmax(0, 1fr);
  min-height: 0;
  overflow: hidden;
}
.sap-wiki-index, .sap-wiki-details { overflow: auto; overflow-wrap: anywhere; }
.sap-wiki-index { padding: var(--sap-ui-space-4); border-inline-end: 1px solid var(--sap-ui-border); }
.sap-wiki-list {
  list-style: none;
  margin: 0;
  padding: 0;
}
.sap-wiki-folder + .sap-wiki-folder { margin-block-start: var(--sap-ui-space-2); }
.sap-wiki-folder-toggle, .sap-wiki-list button {
  appearance: none;
  display: flex;
  align-items: flex-start;
  gap: var(--sap-ui-space-4);
  inline-size: 100%;
  text-align: start;
  padding: var(--sap-ui-space-3) var(--sap-ui-space-4);
  border: 0;
  color: inherit;
  background: transparent;
  font: inherit;
  cursor: pointer;
}
.sap-wiki-list li + li { margin-block-start: var(--sap-ui-space-1); }
.sap-wiki-folder-toggle { align-items: center; color: var(--sap-ui-muted); }
.sap-wiki-folder-icon { display: flex; align-items: center; flex: none; }
.sap-wiki-list button { padding-inline-start: calc(15px + 2 * var(--sap-ui-space-4)); }
.sap-wiki-list button span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.sap-wiki-details { padding: var(--sap-ui-space-7); scrollbar-width: thin; }
.sap-wiki-details:focus { outline-offset: -2px; }
.sap-wiki-details > * { max-inline-size: 70ch; }
.sap-wiki-page-heading h2 { margin: var(--sap-ui-space-4) 0 0; font-size: 20px; line-height: 1.3; font-weight: 600; }
.sap-wiki-aliases, .sap-wiki-status { color: var(--sap-ui-muted); font-size: var(--sap-ui-text-small); }
.sap-wiki-aliases { margin-block: var(--sap-ui-space-4) 0; }
.sap-wiki-status { margin: var(--sap-ui-space-5) var(--sap-ui-space-6); }
.sap-wiki-index .sap-wiki-status { margin-inline: var(--sap-ui-space-4); }
.sap-wiki-summary { margin-block: var(--sap-ui-space-6); white-space: pre-line; }
.sap-wiki-details h3 { margin-block: var(--sap-ui-space-7) var(--sap-ui-space-4); font-size: var(--sap-ui-text); font-weight: 600; }
.sap-wiki-findings, .sap-wiki-links { list-style: none; margin: 0; padding: 0; }
.sap-wiki-findings > li, .sap-wiki-links > li { padding-block: var(--sap-ui-space-5); border-block-start: 1px solid var(--sap-ui-border); }
.sap-wiki-relationship { display: flex; align-items: baseline; flex-wrap: wrap; gap: var(--sap-ui-space-2); }
.sap-wiki-relationship span { color: var(--sap-ui-muted); }
.sap-wiki-relationship button { min-block-size: var(--sap-ui-height-small); padding-inline: var(--sap-ui-space-3); text-align: start; }
.sap-wiki-relationship svg { flex: none; }
.sap-wiki-evidence { margin: var(--sap-ui-space-4) 0 0; padding: var(--sap-ui-space-4) var(--sap-ui-space-5); border-inline-start: 2px solid var(--sap-ui-border-strong); background: var(--sap-ui-subtle); font-size: var(--sap-ui-text-small); }
.sap-wiki-evidence p { margin: 0 0 var(--sap-ui-space-3); color: var(--sap-ui-muted); }
.sap-wiki-source { text-decoration: none; background: var(--sap-ui-surface); border: 1px solid var(--sap-ui-border); }
.sap-wiki-source:hover { background: var(--sap-ui-hover); }
.sap-wiki-graph-panel { display: flex; flex-direction: column; overflow: hidden; }
.sap-wiki-network-heading { display: flex; justify-content: space-between; align-items: center; gap: var(--sap-ui-space-4); padding: var(--sap-ui-space-5) var(--sap-ui-space-5) var(--sap-ui-space-3); }
.sap-wiki-network-heading h2 { margin: 0; font-size: var(--sap-ui-text); font-weight: 600; }
.sap-wiki-graph-toolbar { padding: 0 var(--sap-ui-space-5) var(--sap-ui-space-4); border-block-end: 1px solid var(--sap-ui-border); }
.sap-wiki-graph-toolbar button { min-block-size: var(--sap-ui-height-small); }
.sap-wiki-graph-status { margin: var(--sap-ui-space-5) var(--sap-ui-space-6); color: var(--sap-ui-muted); }
.sap-wiki-graph {
  position: relative;
  flex: 1;
  min-block-size: 0;
  color: var(--sap-ui-ink);
  background-color: var(--sap-ui-bg);
  background-image: radial-gradient(var(--sap-ui-border-strong) .5px, transparent .5px);
  background-size: 16px 16px;
}
@media (max-width: 720px) {
  .sap-wiki-details { padding: var(--sap-ui-space-6); }
  .sap-wiki-toolbar, .sap-wiki-graph-toolbar { padding-inline: var(--sap-ui-space-5); }
  .sap-wiki-search-control { flex: 1 1 130px; }
}
`;
