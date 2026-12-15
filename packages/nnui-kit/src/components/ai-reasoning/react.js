"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const AiReasoning = createReactComponent("ui-ai-reasoning", "AiReasoning", { onToggle: "toggle" });
AiReasoning.Root = AiReasoning;
export default AiReasoning;
