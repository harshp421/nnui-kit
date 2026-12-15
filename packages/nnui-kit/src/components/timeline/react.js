"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const Timeline = createReactComponent("ui-timeline", "Timeline", { onStepClick: "stepclick" });
Timeline.Root = Timeline;
export default Timeline;
