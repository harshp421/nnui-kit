import "../../styles/components/combobox.css";
import { UiCombobox } from "./ui-combobox.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-combobox`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiCombobox {});
    }
  }
}
export { UiCombobox };
