"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const NavigationMenu = createReactComponent("ui-navigation-menu", "NavigationMenu", { onOpen: "open", onClose: "close" });
NavigationMenu.Root = NavigationMenu;
export default NavigationMenu;
