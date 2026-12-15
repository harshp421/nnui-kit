import "../../styles/components/navigation-menu.css";
import { UiNavigationMenu } from "./ui-navigation-menu.js";
if (typeof window !== "undefined" && typeof window.customElements !== "undefined") {
  for (const prefix of ["nnui", "ui"]) {
    const tag = `${prefix}-navigation-menu`;
    if (!window.customElements.get(tag)) {
      window.customElements.define(tag, class extends UiNavigationMenu {});
    }
  }
}
export { UiNavigationMenu };
