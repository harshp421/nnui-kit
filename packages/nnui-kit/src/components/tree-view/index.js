import "../../styles/components/tree-view.css";
import { UiTreeView } from "./ui-tree-view.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-tree-view`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiTreeView {});
    }
  }
}
export { UiTreeView };
