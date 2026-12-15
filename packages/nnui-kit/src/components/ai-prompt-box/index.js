import "../../styles/components/ai-prompt-box.css";
import { UiAiPromptBox } from "./ui-ai-prompt-box.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-ai-prompt-box`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiAiPromptBox {});
    }
  }
}
export { UiAiPromptBox };
