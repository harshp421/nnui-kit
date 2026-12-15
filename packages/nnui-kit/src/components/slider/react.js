"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const Slider = createReactComponent("ui-slider", "Slider", { onChange: "change", onInput: "input" });
Slider.Root = Slider;
export default Slider;
