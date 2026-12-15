import "../../styles/components/segmented-control.css";
import { UiSegmentedControl } from "./ui-segmented-control.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-segmented-control`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiSegmentedControl {});
    }
  }
}
export { UiSegmentedControl };
