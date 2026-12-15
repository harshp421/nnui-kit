import "../../styles/components/tooltip.css";
import { UiTooltip } from "./ui-tooltip.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-tooltip`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiTooltip {});
    }
  }
}
export { UiTooltip };
