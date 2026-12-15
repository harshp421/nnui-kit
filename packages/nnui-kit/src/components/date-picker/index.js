import "../../styles/components/date-picker.css";
import { UiDatePicker } from "./ui-date-picker.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-date-picker`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiDatePicker {});
    }
  }
}
export { UiDatePicker };
