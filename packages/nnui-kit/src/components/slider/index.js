import "../../styles/components/slider.css";
import { UiSlider } from "./ui-slider.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-slider`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiSlider {});
    }
  }
}
export { UiSlider };
