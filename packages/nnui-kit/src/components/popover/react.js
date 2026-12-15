"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const Popover = createReactComponent("ui-popover", "Popover", { onToggle: "toggle" });
Popover.Root = Popover;
export default Popover;
