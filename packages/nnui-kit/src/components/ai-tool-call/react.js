"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const AiToolCall = createReactComponent("ui-ai-tool-call", "AiToolCall", { onRetry: "retry" });
AiToolCall.Root = AiToolCall;
export default AiToolCall;
