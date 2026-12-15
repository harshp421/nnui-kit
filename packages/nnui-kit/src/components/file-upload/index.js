import "../../styles/components/file-upload.css";
import { UiFileUpload } from "./ui-file-upload.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-file-upload`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiFileUpload {});
    }
  }
}
export { UiFileUpload };
