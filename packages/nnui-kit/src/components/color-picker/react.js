"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const ColorPicker = createReactComponent("ui-color-picker", "ColorPicker", { onChange: "change", onInput: "input" });
ColorPicker.Root = ColorPicker;
export default ColorPicker;
