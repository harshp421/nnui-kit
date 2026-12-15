import "../../styles/components/command.css";
import { UiCommand } from "./ui-command.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-command`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiCommand {});
    }
  }
}
export { UiCommand };
