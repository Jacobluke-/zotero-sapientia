export const SELECTION_RESULT_STYLES = `
.sap-selection-result {
  position: fixed;
  z-index: 1000;
  box-sizing: border-box;
  width: min(340px, calc(100vw - 16px));
  max-height: min(380px, calc(100vh - 16px));
  display: flex;
  flex-direction: column;
  overflow: hidden;
  gap: var(--sap-ui-space-3);
  padding: var(--sap-ui-space-4);
}
.sap-selection-result header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--sap-ui-space-3);
}
.sap-selection-result-content {
  min-height: 0;
  overflow: auto;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
  user-select: text;
}
.sap-selection-result-actions:not([hidden]) {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--sap-ui-space-2);
}
`;
