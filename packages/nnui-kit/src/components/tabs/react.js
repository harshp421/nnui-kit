"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const Tabs = createReactComponent("ui-tabs", "Tabs", { onChange: "change" });
Tabs.Root = Tabs;
export default Tabs;
