import "../../styles/components/tabs.css";
import { UiTabs } from "./ui-tabs.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-tabs`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiTabs {});
    }
  }
}
export { UiTabs };
