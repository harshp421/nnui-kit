import "../../styles/components/ai-reasoning.css";
import { UiAiReasoning } from "./ui-ai-reasoning.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-ai-reasoning`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiAiReasoning {});
    }
  }
}
export { UiAiReasoning };
