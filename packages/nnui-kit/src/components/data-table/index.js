import "../../styles/components/data-table.css";
import { UiDataTable } from "./ui-data-table.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-data-table`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiDataTable {});
    }
  }
}
export { UiDataTable };
