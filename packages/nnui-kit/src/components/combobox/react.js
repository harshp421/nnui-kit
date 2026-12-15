"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const Combobox = createReactComponent("ui-combobox", "Combobox", { onChange: "change" });
Combobox.Root = Combobox;
export default Combobox;
