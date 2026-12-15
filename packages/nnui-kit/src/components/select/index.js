import "../../styles/components/select.css";
import { UiSelect } from "./ui-select.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-select`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiSelect {});
    }
  }
}
export { UiSelect };
