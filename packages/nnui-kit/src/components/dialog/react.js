"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const Dialog = createReactComponent("ui-dialog", "Dialog", { onOpen: "open", onClose: "close" });
Dialog.Root = Dialog;
export default Dialog;
