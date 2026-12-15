"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const Dock = createReactComponent("ui-dock", "Dock", { onSelect: "select" });
Dock.Root = Dock;
export default Dock;
