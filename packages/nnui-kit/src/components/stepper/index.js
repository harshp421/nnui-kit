import "../../styles/components/stepper.css";
import { UiStepper } from "./ui-stepper.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-stepper`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiStepper {});
    }
  }
}
export { UiStepper };
