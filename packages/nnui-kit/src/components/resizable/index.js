import "../../styles/components/resizable.css";
import { UiResizable } from "./ui-resizable.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-resizable`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiResizable {});
    }
  }
}
export { UiResizable };
