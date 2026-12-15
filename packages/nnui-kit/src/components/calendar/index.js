import "../../styles/components/calendar.css";
import { UiCalendar } from "./ui-calendar.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-calendar`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiCalendar {});
    }
  }
}
export { UiCalendar };
