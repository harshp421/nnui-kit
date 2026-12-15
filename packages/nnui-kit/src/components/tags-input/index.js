import "../../styles/components/tags-input.css";
import { UiTagsInput } from "./ui-tags-input.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-tags-input`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiTagsInput {});
    }
  }
}
export { UiTagsInput };
