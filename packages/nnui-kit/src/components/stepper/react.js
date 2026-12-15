"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const Stepper = createReactComponent("ui-stepper", "Stepper", { onChange: "change" });
Stepper.Root = Stepper;
export default Stepper;
