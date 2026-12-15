"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const AiPromptBox = createReactComponent("ui-ai-prompt-box", "AiPromptBox", { onSubmit: "submit", onStop: "stop", onInput: "input" });
AiPromptBox.Root = AiPromptBox;
export default AiPromptBox;
