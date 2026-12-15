import "../../styles/components/ai-approval.css";
import { UiAiApproval } from "./ui-ai-approval.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-ai-approval`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiAiApproval {});
    }
  }
}
export { UiAiApproval };
