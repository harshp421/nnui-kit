"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const Dropdown = createReactComponent("ui-dropdown", "Dropdown", { onSelect: "select", onOpen: "open", onClose: "close" });
Dropdown.Root = Dropdown;
export default Dropdown;
