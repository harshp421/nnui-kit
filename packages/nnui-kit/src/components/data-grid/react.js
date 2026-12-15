"use client";
import "./index.js";
import { createReactComponent } from "../../react-factory.js";

export const DataGrid = createReactComponent("ui-data-grid", "DataGrid", { onSort: "sort", onSelectionChange: "selection-change", onStreamUpdate: "stream-update" });
DataGrid.Root = DataGrid;
export default DataGrid;
