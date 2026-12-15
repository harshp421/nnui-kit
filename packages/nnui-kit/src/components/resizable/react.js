"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const Resizable = createReactComponent("ui-resizable", "Resizable", { onResize: "resize" });
Resizable.Root = Resizable;
export default Resizable;
