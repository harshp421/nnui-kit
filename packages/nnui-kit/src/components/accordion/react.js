"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const Accordion = createReactComponent("ui-accordion", "Accordion", { onChange: "change" });
Accordion.Root = Accordion;
export default Accordion;
