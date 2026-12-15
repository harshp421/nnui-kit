"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const SegmentedControl = createReactComponent("ui-segmented-control", "SegmentedControl", { onChange: "change" });
SegmentedControl.Root = SegmentedControl;
export default SegmentedControl;
