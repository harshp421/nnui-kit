"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const Calendar = createReactComponent("ui-calendar", "Calendar", { onChange: "change" });
Calendar.Root = Calendar;
export default Calendar;
