import "../../styles/components/sparkline.css";
import { UiSparkline } from "./ui-sparkline.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-sparkline`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiSparkline {});
    }
  }
}
export { UiSparkline };
