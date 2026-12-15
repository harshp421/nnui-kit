"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const Toast = createReactComponent("ui-toast", "Toast", {});
Toast.Root = Toast;
export default Toast;
