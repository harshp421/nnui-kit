"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const Command = createReactComponent("ui-command", "Command", { onChange: "change", onSelect: "select", onOpen: "open", onClose: "close" });
Command.Root = Command;
export default Command;
