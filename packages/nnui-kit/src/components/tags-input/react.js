"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const TagsInput = createReactComponent("ui-tags-input", "TagsInput", { onChange: "change" });
TagsInput.Root = TagsInput;
export default TagsInput;
