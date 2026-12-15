import "../../styles/components/ai-tool-call.css";
import { UiAiToolCall } from "./ui-ai-tool-call.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-ai-tool-call`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiAiToolCall {});
    }
  }
}
export { UiAiToolCall };
