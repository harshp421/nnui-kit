import "../../styles/components/data-grid.css";
import { UiDataGrid } from "./ui-data-grid.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-data-grid`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiDataGrid {});
    }
  }
}
export { UiDataGrid };
