import "../../styles/components/color-picker.css";
import { UiColorPicker } from "./ui-color-picker.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-color-picker`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiColorPicker {});
    }
  }
}
export { UiColorPicker };
