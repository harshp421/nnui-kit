import "../../styles/components/popover.css";
import { UiPopover } from "./ui-popover.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-popover`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiPopover {});
    }
  }
}
export { UiPopover };
