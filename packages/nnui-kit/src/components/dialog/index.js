import "../../styles/components/dialog.css";
import { UiDialog } from "./ui-dialog.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-dialog`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiDialog {});
    }
  }
}
export { UiDialog };
