"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const Select = createReactComponent("ui-select", "Select", { onChange: "change", onInput: "input" });
Select.Root = Select;
export default Select;
