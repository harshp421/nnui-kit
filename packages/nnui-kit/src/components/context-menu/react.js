"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const ContextMenu = createReactComponent("ui-context-menu", "ContextMenu", { onOpen: "open", onClose: "close", onSelect: "select" });
ContextMenu.Root = ContextMenu;
export default ContextMenu;
