import "../../styles/components/context-menu.css";
import { UiContextMenu } from "./ui-context-menu.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-context-menu`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiContextMenu {});
    }
  }
}
export { UiContextMenu };
