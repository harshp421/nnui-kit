"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const TreeView = createReactComponent("ui-tree-view", "TreeView", { onSelect: "select", onToggle: "toggle" });
TreeView.Root = TreeView;
export default TreeView;
