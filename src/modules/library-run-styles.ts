export const LIBRARY_RUN_STYLES = `
.sap-library-run-inspector, .sap-library-run-surface {
  box-sizing: border-box;
  min-width: 0;
  min-height: 0;
  color: var(--sap-ui-ink);
  font-size: var(--sap-ui-text-small);
  background: var(--sap-ui-surface);
}
.sap-library-run-inspector *, .sap-library-run-surface * { box-sizing: border-box; }
.sap-library-run-inspector [hidden], .sap-library-run-surface [hidden] { display: none !important; }
.sap-library-run-inspector {
  overflow: auto;
  padding: var(--sap-ui-space-5) var(--sap-ui-space-6);
}
.sap-library-run-inspector .sap-library-close-progress {
  position: absolute;
  inset-block-start: var(--sap-ui-space-4);
  inset-inline-end: var(--sap-ui-space-4);
}
.sap-library-run-section {
  padding-block: var(--sap-ui-space-5);
  border-block-end: 1px solid var(--sap-ui-border);
}
.sap-library-run-section:first-of-type { padding-block-start: 0; }
.sap-library-run-section:first-of-type > summary {
  margin-inline-end: var(--sap-ui-height);
}
.sap-library-run-section > summary, .sap-library-run-output summary, .sap-library-run-tool summary {
  display: flex;
  align-items: center;
  min-width: 0;
  gap: var(--sap-ui-space-3);
  list-style: none;
  cursor: pointer;
  border-radius: var(--sap-ui-radius-small);
}
.sap-library-run-section > summary { font-weight: 600; }
.sap-library-run-section > summary svg,
.sap-library-run-tool summary svg:last-child,
.sap-library-run-output summary svg:last-child { flex: none; color: var(--sap-ui-muted); }
.sap-library-run-section:not([open]) > summary svg:last-child,
.sap-library-run-tool:not([open]) > summary svg:last-child,
.sap-library-run-output:not([open]) > summary svg:last-child { transform: rotate(-90deg); }
.sap-library-run-inspector > .sap-library-run-link { margin-top: var(--sap-ui-space-5); }
.sap-library-run-inspector[data-presentation="run"] > .sap-library-run-link { display: none; }
.sap-library-run-requests .sap-write-review,
.sap-library-run-requests .sap-agent-permission {
  width: 100%;
  max-width: none;
  margin: 0 0 var(--sap-ui-space-4);
}
.sap-library-run-requests .sap-write-review { padding: var(--sap-ui-space-5); }
.sap-library-run-request-region[data-pending="true"] .sap-write-review[data-phase="pending"],
.sap-library-run-request-region[data-pending="true"] .sap-agent-permission {
  border-color: color-mix(in srgb, var(--sap-ui-warning) 29%, var(--sap-ui-border));
}
.sap-library-run-requests .sap-write-header, .sap-library-run-requests .sap-write-actions { flex-wrap: wrap; gap: var(--sap-ui-space-2); }
.sap-library-run-requests .sap-write-header > .sap-write-heading { min-width: 80px; }
.sap-library-run-request-region h2 {
  margin: 0 0 var(--sap-ui-space-4);
  color: var(--sap-ui-muted);
  font-size: var(--sap-ui-text-small);
  font-weight: 600;
}
.sap-library-run-request-region { padding-block-end: var(--sap-ui-space-4); }
.sap-library-run-request-region h2 { margin-inline-end: var(--sap-ui-height); }
.sap-library-run-surface { display: flex; flex: 1; flex-direction: column; }
.sap-library-run-toolbar {
  display: flex;
  align-items: center;
  flex: none;
  gap: var(--sap-ui-space-4);
  min-height: 45px;
  padding: var(--sap-ui-space-4) var(--sap-ui-space-6);
}
.sap-library-run-crumb-title { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
.sap-library-run-link, .sap-library-run-stop { flex: none; }
.sap-library-run-status { flex: none; overflow-wrap: anywhere; }
.sap-library-run-toggle { margin-inline-start: auto; }
.sap-library-run-stop:not([hidden]) + .sap-library-run-toggle { margin-inline-start: 0; }
.sap-library-run-stop { margin-inline-start: auto; }
.sap-library-run-status::before {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
  content: "";
}
.sap-library-run-status[data-status="running"] { color: var(--sap-ui-accent); }
.sap-library-run-scroll { min-height: 0; overflow: auto; }
.sap-library-run-main {
  max-width: 820px;
  margin-inline: auto;
  padding: var(--sap-ui-space-7) clamp(var(--sap-ui-space-6), 5%, 36px) 32px;
}
.sap-library-run-meta, .sap-library-run-panel-summary { color: var(--sap-ui-muted); font-size: var(--sap-ui-text-small); }
.sap-library-run-main h1 {
  margin: var(--sap-ui-space-4) 0 var(--sap-ui-space-5);
  font-size: var(--sap-ui-text-heading);
  line-height: 1.25;
  font-weight: 650;
  overflow-wrap: anywhere;
}
.sap-library-run-bar {
  appearance: none;
  display: block;
  width: 100%;
  height: var(--sap-ui-space-2);
  overflow: hidden;
  border: 0;
  border-radius: var(--sap-ui-radius-pill);
  background: var(--sap-ui-subtle);
  color: var(--sap-ui-accent);
}
.sap-library-run-bar[data-status="needs-input"] { color: var(--sap-ui-warning); }
.sap-library-run-bar::-moz-progress-bar { background: currentColor; }
.sap-library-run-counters {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(71px, 1fr));
  gap: var(--sap-ui-space-4);
  margin: var(--sap-ui-space-6) 0 var(--sap-ui-space-7);
  font-variant-numeric: tabular-nums;
}
.sap-library-run-counters dt { margin-bottom: var(--sap-ui-space-1); color: var(--sap-ui-muted); font-size: var(--sap-ui-text-small); }
.sap-library-run-counters dd { margin: 0; font-size: var(--sap-ui-text); font-weight: 600; }
.sap-library-run-panel {
  margin-block: var(--sap-ui-space-5);
  padding: var(--sap-ui-space-5) var(--sap-ui-space-6);
}
.sap-library-run-panel h2 {
  display: flex;
  align-items: center;
  gap: var(--sap-ui-space-3);
  margin: 0 0 var(--sap-ui-space-4);
  font-size: var(--sap-ui-text-small);
  font-weight: 600;
}
.sap-library-run-panel h2 > svg { color: var(--sap-ui-muted); }
.sap-library-run-panel-summary { margin-inline-start: auto; font-weight: 400; }
.sap-library-run-timeline { margin: 0; padding: 0; list-style: none; }
.sap-library-run-progress-items { margin-top: var(--sap-ui-space-4); }
.sap-library-run-step {
  position: relative;
  display: grid;
  grid-template-columns: var(--sap-ui-space-6) minmax(0, 1fr);
  column-gap: var(--sap-ui-space-4);
  min-height: var(--sap-ui-height);
  padding-block: var(--sap-ui-space-2);
  overflow-wrap: anywhere;
}
.sap-library-run-step:not(:last-child)::before {
  position: absolute;
  inset: 18px auto 0 7px;
  width: 1px;
  background: var(--sap-ui-border);
  content: "";
}
.sap-library-run-step-icon {
  display: grid;
  place-items: center;
  width: 15px;
  height: 15px;
  border: 1px solid var(--sap-ui-border);
  border-radius: var(--sap-ui-radius-pill);
  color: var(--sap-ui-muted);
}
.sap-library-run-step[data-status="completed"] .sap-library-run-step-icon {
  border-color: var(--sap-ui-success);
  background: var(--sap-ui-success-soft);
  color: var(--sap-ui-success);
}
.sap-library-run-step[data-status="in_progress"] .sap-library-run-step-icon { border: 0; color: var(--sap-ui-accent); }
.sap-library-run-step[data-status="failed"] .sap-library-run-step-icon { color: var(--sap-ui-danger); }
.sap-library-run-step[data-status="in_progress"] .sap-library-run-step-icon svg { animation: sap-library-run-spin 1s linear infinite; }
.sap-library-run-step[data-status="pending"], .sap-library-run-earlier { color: var(--sap-ui-muted); }
.sap-library-run-earlier { padding-inline-start: var(--sap-ui-space-7); }
.sap-library-run-earlier .sap-library-run-link { justify-content: start; min-height: var(--sap-ui-height-small); text-align: start; }
.sap-library-run-tool summary > span, .sap-library-run-output summary > span { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.sap-library-run-tool summary > time { min-width: 30px; color: var(--sap-ui-muted); text-align: end; }
.sap-library-run-tool p { margin: var(--sap-ui-space-3) 0; color: var(--sap-ui-muted); }
.sap-library-run-tool pre, .sap-library-run-output pre {
  max-height: 180px;
  overflow: auto;
  margin: var(--sap-ui-space-3) 0 0;
  padding: var(--sap-ui-space-4);
  border: 1px solid var(--sap-ui-border);
  border-radius: var(--sap-ui-radius-control);
  color: var(--sap-ui-muted);
  font-family: var(--sap-ui-mono);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.sap-library-run-output-items, .sap-library-run-used-items {
  display: grid;
  gap: var(--sap-ui-space-3);
  margin: var(--sap-ui-space-4) 0 0;
  padding: 0;
  list-style: none;
}
.sap-library-run-output {
  padding: var(--sap-ui-space-4);
  border: 1px solid var(--sap-ui-border);
  border-radius: var(--sap-ui-radius-control);
}
.sap-library-run-used-items > li, .sap-library-run-artifact { display: flex; align-items: center; gap: var(--sap-ui-space-3); color: var(--sap-ui-muted); }
.sap-library-run-used-items > li > svg { flex: none; }
.sap-library-run-used-items span, .sap-library-run-artifact span { overflow-wrap: anywhere; }
.sap-library-run-artifact { min-height: 26px; }
@keyframes sap-library-run-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .sap-library-run-step[data-status="in_progress"] .sap-library-run-step-icon svg { animation: none; }
}
`;
