"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const AiApproval = createReactComponent("ui-ai-approval", "AiApproval", { onApprove: "approve", onReject: "reject" });
AiApproval.Root = AiApproval;
export default AiApproval;
