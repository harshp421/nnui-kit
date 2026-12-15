"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const Sheet = createReactComponent("ui-sheet", "Sheet", { onOpen: "open", onClose: "close" });
Sheet.Root = Sheet;
export default Sheet;
