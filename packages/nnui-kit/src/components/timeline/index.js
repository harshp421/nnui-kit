import "../../styles/components/timeline.css";
import { UiTimeline } from "./ui-timeline.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-timeline`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiTimeline {});
    }
  }
}
export { UiTimeline };
