import "../../styles/components/accordion.css";
import { UiAccordion } from "./ui-accordion.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-accordion`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiAccordion {});
    }
  }
}
export { UiAccordion };
