"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const DateRangePicker = createReactComponent("ui-date-range-picker", "DateRangePicker", { onChange: "change" });
DateRangePicker.Root = DateRangePicker;
export default DateRangePicker;
