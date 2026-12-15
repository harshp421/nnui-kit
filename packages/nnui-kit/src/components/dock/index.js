import "../../styles/components/dock.css";
import { UiDock } from "./ui-dock.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-dock`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiDock {});
    }
  }
}
export { UiDock };
