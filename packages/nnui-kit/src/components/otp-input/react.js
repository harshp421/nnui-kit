"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const OtpInput = createReactComponent("ui-otp-input", "OtpInput", { onChange: "change", onInput: "input" });
OtpInput.Root = OtpInput;
export default OtpInput;
