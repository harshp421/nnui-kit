import "../../styles/components/date-range-picker.css";
import { UiDateRangePicker } from "./ui-date-range-picker.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-date-range-picker`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiDateRangePicker {});
    }
  }
}
export { UiDateRangePicker };
