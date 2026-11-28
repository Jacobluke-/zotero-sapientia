import { h } from "./dom";

export function dismissOnEscape(panel: HTMLElement, close: () => void) {
  panel.addEventListener("keydown", (event) => {
    const key = event as KeyboardEvent;
    if (key.key !== "Escape" || key.defaultPrevented || key.isComposing) return;
    event.preventDefault();
    event.stopPropagation();
    close();
  });
}

export function menuNavigation(panel: HTMLElement) {
  panel.addEventListener("keydown", (event) => {
    const { key, isComposing } = event as KeyboardEvent;
    if (isComposing || !["ArrowUp", "ArrowDown", "Home", "End"].includes(key))
      return;
    const options = Array.from<HTMLButtonElement>(
      panel.querySelectorAll<HTMLButtonElement>("button:enabled:not([hidden])"),
    );
    if (!options.length) return;
    event.preventDefault();
    const focused = options.findIndex(
      (option) => option === panel.ownerDocument?.activeElement,
    );
    const index =
      key === "Home" || (key === "ArrowDown" && focused < 0)
        ? 0
        : key === "End" || focused < 0
          ? options.length - 1
          : (focused + (key === "ArrowUp" ? -1 : 1) + options.length) %
            options.length;
    options[index].focus();
  });
}

export function createConfirmation(
  doc: Document,
  options: {
    title: string;
    confirm: string;
    cancel: string;
    onConfirm(): void;
  },
) {
  const heading = h(
    doc,
    "h2",
    { id: `sap-confirm-${Services.uuid.generateUUID()}` },
    options.title,
  );
  const error = h(doc, "p", {
    class: "sap-ui-error",
    role: "alert",
    hidden: true,
  });
  const cancel = h(
    doc,
    "button",
    {
      type: "button",
      class: "sap-ui-button",
      autofocus: true,
      click: () => element.close(),
    },
    options.cancel,
  );
  const confirm = h(
    doc,
    "button",
    {
      type: "button",
      class: "sap-ui-button",
      "data-variant": "danger",
      click: options.onConfirm,
    },
    options.confirm,
  );
  const element = h(
    doc,
    "dialog",
    {
      class: "sap-ui-dialog",
      "aria-labelledby": heading.id,
    },
    heading,
    error,
    h(doc, "div", { class: "sap-ui-dialog-actions" }, cancel, confirm),
  );
  return {
    element,
    error,
    confirm,
    open(title = options.title, trigger?: HTMLElement) {
      heading.textContent = title;
      error.hidden = true;
      trigger?.focus();
      element.showModal();
      cancel.focus();
    },
    close() {
      element.close();
    },
  };
}
