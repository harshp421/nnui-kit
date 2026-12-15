"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const DatePicker = createReactComponent("ui-date-picker", "DatePicker", { onChange: "change", onOpen: "open", onClose: "close" });
DatePicker.Root = DatePicker;
export default DatePicker;
