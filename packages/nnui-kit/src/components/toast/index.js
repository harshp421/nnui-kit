import "../../styles/components/toast.css";
import { UiToaster } from "./ui-toast.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-toast`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiToaster {});
    }
  }
}
export { UiToaster };
