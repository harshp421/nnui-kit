import "../../styles/components/otp-input.css";
import { UiOtpInput } from "./ui-otp-input.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-otp-input`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiOtpInput {});
    }
  }
}
export { UiOtpInput };
