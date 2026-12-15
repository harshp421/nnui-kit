"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const Sparkline = createReactComponent("ui-sparkline", "Sparkline", { onHoverPoint: "hoverpoint" });
Sparkline.Root = Sparkline;
export default Sparkline;
