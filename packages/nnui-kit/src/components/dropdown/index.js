import "../../styles/components/dropdown.css";
import { UiDropdown } from "./ui-dropdown.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-dropdown`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiDropdown {});
    }
  }
}
export { UiDropdown };
