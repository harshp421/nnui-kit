import "../../styles/components/sheet.css";
import { UiSheet } from "./ui-sheet.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-sheet`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiSheet {});
    }
  }
}
export { UiSheet };
