"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const FileUpload = createReactComponent("ui-file-upload", "FileUpload", { onChange: "change" });
FileUpload.Root = FileUpload;
export default FileUpload;
