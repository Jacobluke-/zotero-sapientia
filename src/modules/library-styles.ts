export const LIBRARY_STYLES = `
.sap-library-shell {
  --sap-library-history-width: clamp(144px, 18.6vw, 238px);
  --sap-library-progress-width: clamp(248px, 21vw, 300px);
  --sap-library-history-track: var(--sap-library-history-width);
  --sap-library-progress-track: 0px;
  --sap-library-panel-gap: var(--sap-ui-space-3);
  --sap-library-panel-motion: var(--sap-ui-duration-panel) var(--sap-ui-ease);
  --sap-library-content-width: min(80%, 750px);
  position: relative;
  display: grid;
  grid-template-columns: var(--sap-library-history-track) minmax(0, 1fr) var(--sap-library-progress-track);
  flex: 1;
  min-width: 0;
  min-height: 0;
  padding: var(--sap-ui-space-4);
  background: var(--sap-ui-bg);
  overflow: clip;
  transition: grid-template-columns var(--sap-library-panel-motion);
}
.sap-library-shell[data-history-collapsed="true"] {
  --sap-library-history-track: 36px;
}
.sap-library-shell:is([data-progress="true"], [data-network="true"]) {
  --sap-library-progress-track: calc(var(--sap-library-progress-width) + var(--sap-library-panel-gap));
}
.sap-library-shell > [hidden], .sap-library-surface > [hidden] { display: none !important; }
.sap-library-nav {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  padding: 8px 9px 8px 2px;
  font-size: 13px;
}
.sap-library-nav .sap-ui-button {
  justify-content: flex-start;
  width: 100%;
  min-width: 0;
  min-height: var(--sap-ui-height);
  padding: var(--sap-ui-space-1) var(--sap-ui-space-2);
  text-align: start;
}
.sap-library-nav button svg { flex: none; }
.sap-library-nav button span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sap-library-nav .sap-library-new-chat[aria-current="true"] { background: var(--sap-ui-selected); }
#sap-library-wiki-toggle[aria-pressed="true"] { background: var(--sap-ui-selected); }
#sap-library-wiki { display: flex; flex: 1; min-height: 0; min-width: 0; overflow: hidden; }
.sap-library-nav-actions {
  display: flex;
  flex-direction: column;
  align-items: start;
  gap: 3px;
  width: calc(var(--sap-library-history-width) - 11px);
}
.sap-library-nav .sap-library-history-toggle {
  display: grid;
  place-items: center;
  flex: 0 0 var(--sap-ui-height);
  width: var(--sap-ui-height);
  height: var(--sap-ui-height);
  padding: 0;
}
.sap-library-nav h2 {
  margin: 16px 7px 4px;
  color: var(--sap-ui-muted);
  font-size: var(--sap-ui-text-small);
  font-weight: 500;
}
#sap-library-history {
  display: flex;
  flex-direction: column;
  min-height: 0;
  width: calc(var(--sap-library-history-width) - 11px);
}
#sap-library-history, .sap-library-new-chat span {
  transition: opacity var(--sap-library-panel-motion);
}
.sap-library-shell[data-history-collapsed="true"] #sap-library-history,
.sap-library-shell[data-history-collapsed="true"] .sap-library-new-chat span { opacity: 0; }
.sap-library-threads {
  min-height: 0;
  overflow-y: auto;
}
.sap-library-thread {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 30px;
  padding: 0;
}
.sap-library-thread:has([aria-current="true"]) { background: var(--sap-ui-selected); }
.sap-library-thread button[data-thread-id]:hover { background: transparent; }
.sap-library-thread .sap-library-delete-thread {
  display: grid;
  place-items: center;
  width: 26px;
  min-height: var(--sap-ui-height-small);
  padding: 0;
  opacity: .65;
}
.sap-library-delete-thread:hover, .sap-library-delete-thread:focus-visible { opacity: 1; }
.sap-library-delete-thread:hover svg { color: var(--sap-ui-danger); }
.sap-library-surface {
  display: flex;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.sap-library-inspector-slot {
  position: relative;
  grid-column: 3;
  min-width: 0;
  min-height: 0;
  overflow: clip;
}
.sap-library-inspector {
  position: absolute;
  inset-block: 0;
  inset-inline-start: var(--sap-library-panel-gap);
  width: var(--sap-library-progress-width);
  min-width: 0;
  min-height: 0;
  box-sizing: border-box;
}
.sap-library-inspector .sap-write-review,
.sap-library-inspector .sap-agent-permission {
  width: 100%;
  max-height: none;
  margin: 0;
}
.sap-library-inspector [hidden] { display: none !important; }
.sap-library-progress-toggle { position: relative; }
.sap-library-progress-toggle[data-needs-input="true"]::after {
  content: "";
  position: absolute;
  inset: 2px 2px auto auto;
  width: 6px;
  height: 6px;
  background: var(--sap-ui-warning);
  border-radius: var(--sap-ui-radius-pill);
}
.sap-library-chat {
  --sap-composer-border: var(--sap-ui-border);
  --sap-composer-background: var(--sap-ui-surface);
}
.sap-library-chat .sap-chat-header {
  justify-content: flex-end;
  min-height: 38px;
  padding: 6px 9px;
  border: 0;
}
.sap-library-chat .sap-chat-identity {
  margin-inline-start: 0;
  padding: 0 4px;
  border: 0;
}
.sap-library-chat .sap-chat-transcript {
  gap: 18px;
  padding: 15px max(18px, calc((100% - var(--sap-library-content-width)) / 2)) 20px;
  scrollbar-width: thin;
}
.sap-library-chat .sap-msg-user {
  max-width: 80%;
  padding: 9px 13px;
  border-radius: var(--sap-ui-radius-panel);
  background: var(--sap-ui-subtle);
  line-height: 1.48;
}
.sap-library-reply-status {
  display: flex;
  align-items: center;
  gap: 7px;
  min-height: 24px;
  color: var(--sap-ui-muted);
  font-size: 12px;
}
.sap-library-compose {
  display: flex;
  flex: none;
  flex-direction: column;
  align-items: center;
  width: 100%;
}
.sap-library-chat[data-empty="false"] .sap-library-compose { padding-block-end: 9px; }
.sap-library-chat .sap-chat-composer { max-width: var(--sap-library-content-width); }
.sap-library-chat[data-empty="true"] .sap-library-compose {
  flex: 1;
  justify-content: safe center;
  overflow: auto;
  padding-block: 16px 24px;
}
.sap-library-heading {
  margin: 0 12px 17px;
  font-size: 23px;
  font-weight: 550;
  line-height: 1.3;
  text-align: center;
}
.sap-library-shortcuts {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px 8px;
  margin-inline: 12px;
}
.sap-library-shortcuts button { color: var(--sap-ui-muted); }
@media (max-width: 900px) {
  .sap-library-shell:is([data-progress="true"], [data-network="true"]) {
    --sap-library-progress-track: 0px;
  }
  .sap-library-inspector-slot {
    position: absolute;
    grid-column: auto;
    z-index: 5;
    inset-block: var(--sap-ui-space-2);
    inset-inline: auto var(--sap-ui-space-2);
    width: min(var(--sap-library-progress-width), calc(100% - 2 * var(--sap-ui-space-2)));
    overflow: visible;
    transform: translateX(calc(100% + var(--sap-ui-space-2)));
    transition: transform var(--sap-library-panel-motion), visibility 0s var(--sap-ui-duration-panel);
    visibility: hidden;
  }
  .sap-library-inspector-slot:dir(rtl) {
    transform: translateX(calc(-100% - var(--sap-ui-space-2)));
  }
  .sap-library-shell:is([data-progress="true"], [data-network="true"]) .sap-library-inspector-slot {
    transform: none;
    transition-delay: 0s;
    visibility: visible;
  }
  .sap-library-inspector {
    inset-inline-start: 0;
    width: 100%;
    box-shadow: var(--sap-ui-shadow-2);
  }
}
@media (prefers-reduced-motion: reduce) {
  .sap-library-shell,
  .sap-library-shell #sap-library-history,
  .sap-library-shell .sap-library-new-chat span,
  .sap-library-shell .sap-library-inspector-slot { transition: none; }
}
@media (max-width: 520px) {
  .sap-library-shell { --sap-library-history-width: 106px; }
  .sap-library-chat .sap-chat-agent { max-width: 80px; }
  .sap-library-chat .sap-chat-actions { margin-inline-end: auto; }
  .sap-library-chat .sap-chat-transcript { padding-inline: 11px; }
  .sap-library-chat .sap-chat-composer { max-width: none; }
}
`;
