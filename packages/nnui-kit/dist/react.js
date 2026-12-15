"use client";
import Z, { forwardRef as _, useRef as Y, useImperativeHandle as te, useEffect as ne } from "react";
import { register as ie } from "./index.js";
import { toast as Ce } from "./index.js";
import { createPart as e } from "./tier0.js";
import { Alert as ve, Avatar as be, Badge as he, Button as Ae, Card as Se, Checkbox as Re, Container as Ie, Empty as ye, Grid as De, Input as fe, InputGroup as Pe, Kbd as ke, Progress as we, Separator as xe, Skeleton as He, Spinner as Me, Stack as Oe, Switch as Be, Table as Le } from "./tier0.js";
typeof window < "u" && typeof window.customElements < "u" && ie(["nnui", "ui"]);
function o(W, H, I = {}) {
  const y = _(function(M, O) {
    const B = Y(null);
    te(O, () => B.current);
    const { children: $, className: L, style: ee, ...oe } = M, q = {}, D = {};
    Object.entries(oe).forEach(([n, f]) => {
      if (n.startsWith("on") && typeof f == "function") {
        const z = I[n] || n.slice(2).toLowerCase();
        D[z] = { handler: f, scoped: !!I[n] };
      } else
        q[n] = f;
    });
    const J = Y(D);
    J.current = D;
    const V = Object.keys(D).sort().join(",");
    return ne(() => {
      const n = B.current;
      if (!n || !V) return;
      const z = V.split(",").map((h) => {
        const Q = (X) => {
          const E = J.current[h];
          E && (E.scoped && X.target !== n || E.handler(X));
        };
        return n.addEventListener(h, Q), () => n.removeEventListener(h, Q);
      });
      return () => {
        z.forEach((h) => h());
      };
    }, [V]), Z.createElement(
      W,
      {
        ref: B,
        ...L ? { class: L, className: L } : {},
        style: ee,
        ...q
      },
      $
    );
  });
  return y.displayName = H, y;
}
const l = o("ui-tabs", "Tabs", { onChange: "change" });
l.Root = l;
l.List = e("tablist", "div", "Tabs.List");
l.Tab = e("tab", "button", "Tabs.Tab");
l.Trigger = l.Tab;
l.Panel = e("tabpanel", "div", "Tabs.Panel");
l.Content = l.Panel;
const u = o("ui-combobox", "Combobox", { onChange: "change" });
u.Root = u;
u.Input = e("input", "input", "Combobox.Input");
u.List = e("listbox", "ul", "Combobox.List");
u.Item = e("option", "li", "Combobox.Item");
u.Option = u.Item;
const i = o("ui-dialog", "Dialog", { onOpen: "open", onClose: "close" });
i.Root = i;
i.Trigger = e("trigger", "button", "Dialog.Trigger");
i.Content = _(function({ as: H = "dialog", className: I, children: y, ...M }, O) {
  return Z.createElement(H, { ref: O, "data-ui": "dialog", className: I, ...M }, y);
});
i.Content.displayName = "Dialog.Content";
i.Close = e("dialog-close", "button", "Dialog.Close");
i.Header = e("header", "div", "Dialog.Header");
i.Footer = e("footer", "div", "Dialog.Footer");
i.Title = e("title", "h2", "Dialog.Title");
i.Description = e("description", "p", "Dialog.Description");
const a = o("ui-select", "Select", { onChange: "change", onInput: "input" });
a.Root = a;
a.Trigger = e("trigger", "button", "Select.Trigger");
a.Value = e("value", "span", "Select.Value");
a.List = e("listbox", "ul", "Select.List");
a.Content = a.List;
a.Item = e("option", "li", "Select.Item");
a.Option = a.Item;
const s = o("ui-accordion", "Accordion", { onChange: "change" });
s.Root = s;
s.Item = e("item", "div", "Accordion.Item");
s.Trigger = e("trigger", "button", "Accordion.Trigger");
s.Header = s.Trigger;
s.Content = e("content", "div", "Accordion.Content");
s.Panel = s.Content;
const A = o("ui-popover", "Popover", { onToggle: "toggle" });
A.Root = A;
A.Trigger = e("trigger", "button", "Popover.Trigger");
A.Content = e("popover", "div", "Popover.Content");
A.Close = e("close", "button", "Popover.Close");
const P = o("ui-tooltip", "Tooltip");
P.Root = P;
P.Trigger = e("trigger", "span", "Tooltip.Trigger");
P.Content = e("content", "div", "Tooltip.Content");
const m = o("ui-command", "Command", { onChange: "change", onSelect: "select", onOpen: "open", onClose: "close" });
m.Root = m;
m.Input = e("input", "input", "Command.Input");
m.List = e("list", "ul", "Command.List");
m.Group = e("group", "div", "Command.Group");
m.Item = e("item", "li", "Command.Item");
const g = o("ui-sheet", "Sheet", { onOpen: "open", onClose: "close" });
g.Root = g;
g.Trigger = e("trigger", "button", "Sheet.Trigger");
g.Content = e("dialog", "dialog", "Sheet.Content");
g.Header = e("header", "div", "Sheet.Header");
g.Title = e("title", "h3", "Sheet.Title");
g.Footer = e("footer", "div", "Sheet.Footer");
g.Close = e("close", "button", "Sheet.Close");
const C = o("ui-slider", "Slider", { onChange: "change", onInput: "input" });
C.Root = C;
C.Track = e("track", "div", "Slider.Track");
C.Range = e("range", "div", "Slider.Range");
C.Thumb = e("thumb", "div", "Slider.Thumb");
C.Value = e("value", "span", "Slider.Value");
const d = o("ui-dropdown", "Dropdown", { onSelect: "select", onOpen: "open", onClose: "close" });
d.Root = d;
d.Trigger = e("trigger", "button", "Dropdown.Trigger");
d.Menu = e("menu", "ul", "Dropdown.Menu");
d.Content = d.Menu;
d.Item = e("item", "li", "Dropdown.Item");
const se = o("ui-toaster", "Toaster"), pe = o("ui-data-table", "DataTable"), ce = o("ui-calendar", "Calendar", { onChange: "change" }), F = o("ui-date-picker", "DatePicker", { onChange: "change" });
F.Root = F;
F.Trigger = e("trigger", "button", "DatePicker.Trigger");
const T = o("ui-data-grid", "DataGrid", {
  onSelectionChange: "selection-change",
  onSort: "sort",
  onStreamUpdate: "stream-update"
});
T.Root = T;
T.Viewport = e("viewport", "div", "DataGrid.Viewport");
T.Runway = e("runway", "div", "DataGrid.Runway");
T.Table = e("grid-table", "table", "DataGrid.Table");
T.VirtualBody = e("virtual-tbody", "tbody", "DataGrid.VirtualBody");
const G = o("ui-date-range-picker", "DateRangePicker", { onChange: "change" });
G.Root = G;
G.Trigger = e("trigger", "button", "DateRangePicker.Trigger");
const k = o("ui-tags-input", "TagsInput", { onChange: "change" });
k.Root = k;
k.Input = e("input", "input", "TagsInput.Input");
k.Tag = e("tag", "span", "TagsInput.Tag");
const v = o("ui-segmented-control", "SegmentedControl", { onChange: "change" });
v.Root = v;
v.Segment = e("segment", "button", "SegmentedControl.Segment");
v.Item = v.Segment;
v.Indicator = e("indicator", "div", "SegmentedControl.Indicator");
const j = o("ui-otp-input", "OtpInput", { onChange: "change", onInput: "input" });
j.Root = j;
j.Slot = e("slot", "input", "OtpInput.Slot");
const b = o("ui-stepper", "Stepper", { onChange: "change" });
b.Root = b;
b.Step = e("step", "button", "Stepper.Step");
b.Content = e("step-content", "div", "Stepper.Content");
b.Panel = b.Content;
const w = o("ui-resizable", "Resizable", { onResize: "resize" });
w.Root = w;
w.Panel = e("panel", "div", "Resizable.Panel");
w.Handle = e("handle", "div", "Resizable.Handle");
const N = o("ui-file-upload", "FileUpload", { onChange: "change" });
N.Root = N;
N.Dropzone = e("dropzone", "div", "FileUpload.Dropzone");
const S = o("ui-context-menu", "ContextMenu", { onSelect: "select", onOpen: "open", onClose: "close" });
S.Root = S;
S.Trigger = e("trigger", "div", "ContextMenu.Trigger");
S.Menu = e("menu", "ul", "ContextMenu.Menu");
S.Item = e("item", "li", "ContextMenu.Item");
const R = o("ui-navigation-menu", "NavigationMenu", { onOpen: "open", onClose: "close" });
R.Root = R;
R.Item = e("item", "div", "NavigationMenu.Item");
R.Trigger = e("trigger", "button", "NavigationMenu.Trigger");
R.Content = e("content", "div", "NavigationMenu.Content");
const U = o("ui-tree-view", "TreeView", { onSelect: "select", onToggle: "toggle" });
U.Root = U;
U.Item = e("item", "li", "TreeView.Item");
const ge = o("ui-ai-prompt-box", "AiPromptBox", {
  onSubmit: "submit",
  onStop: "stop",
  onInput: "input",
  onFilePaste: "filepaste",
  onFileDrop: "filedrop",
  onFileAttach: "fileattach"
}), x = o("ui-color-picker", "ColorPicker", { onChange: "change", onInput: "input", onOpen: "open", onClose: "close" });
x.Root = x;
x.Swatch = e("swatch", "button", "ColorPicker.Swatch");
x.Input = e("input", "input", "ColorPicker.Input");
const ue = o("ui-sparkline", "Sparkline", { onHoverPoint: "hoverpoint" }), K = o("ui-dock", "Dock", { onSelect: "select" });
K.Root = K;
K.Item = e("item", "button", "Dock.Item");
const p = o("ui-timeline", "Timeline", { onStepClick: "stepclick" });
p.Root = p;
p.Item = e("item", "div", "Timeline.Item");
p.Marker = e("marker", "span", "Timeline.Marker");
p.Connector = e("connector", "span", "Timeline.Connector");
p.Content = e("content", "div", "Timeline.Content");
p.Title = e("title", "h5", "Timeline.Title");
p.Description = e("description", "p", "Timeline.Description");
p.Time = e("time", "span", "Timeline.Time");
const c = o("ui-ai-reasoning", "AiReasoning", {
  onToggle: "toggle",
  onCopy: "copy",
  onStatusChange: "statuschange"
});
c.Root = c;
c.Header = e("header", "div", "AiReasoning.Header");
c.Beacon = e("beacon", "span", "AiReasoning.Beacon");
c.Summary = e("summary", "span", "AiReasoning.Summary");
c.Actions = e("actions", "div", "AiReasoning.Actions");
c.Copy = e("copy", "button", "AiReasoning.Copy");
c.Toggle = e("toggle", "button", "AiReasoning.Toggle");
c.Stream = e("stream", "div", "AiReasoning.Stream");
const t = o("ui-ai-tool-call", "AiToolCall", {
  onToggle: "toggle",
  onRetry: "retry",
  onCopy: "copy"
});
t.Root = t;
t.Header = e("header", "div", "AiToolCall.Header");
t.Info = e("info", "div", "AiToolCall.Info");
t.Name = e("name", "span", "AiToolCall.Name");
t.StatusBadge = e("status-badge", "span", "AiToolCall.StatusBadge");
t.Latency = e("latency", "span", "AiToolCall.Latency");
t.Actions = e("actions", "div", "AiToolCall.Actions");
t.Retry = e("retry", "button", "AiToolCall.Retry");
t.Copy = e("copy", "button", "AiToolCall.Copy");
t.Inspector = e("inspector", "div", "AiToolCall.Inspector");
t.Args = e("args", "div", "AiToolCall.Args");
t.Output = e("output", "div", "AiToolCall.Output");
const r = o("ui-ai-approval", "AiApproval", {
  onApprove: "approve",
  onReject: "reject"
});
r.Root = r;
r.Header = e("header", "div", "AiApproval.Header");
r.Title = e("title", "h5", "AiApproval.Title");
r.SeverityBadge = e("severity-badge", "span", "AiApproval.SeverityBadge");
r.Payload = e("payload", "div", "AiApproval.Payload");
r.Actions = e("actions", "div", "AiApproval.Actions");
r.Approve = e("approve", "button", "AiApproval.Approve");
r.Reject = e("reject", "button", "AiApproval.Reject");
r.AuditBadge = e("audit-badge", "div", "AiApproval.AuditBadge");
export {
  s as Accordion,
  r as AiApproval,
  ge as AiPromptBox,
  c as AiReasoning,
  t as AiToolCall,
  ve as Alert,
  be as Avatar,
  he as Badge,
  Ae as Button,
  ce as Calendar,
  Se as Card,
  Re as Checkbox,
  x as ColorPicker,
  u as Combobox,
  m as Command,
  Ie as Container,
  S as ContextMenu,
  T as DataGrid,
  pe as DataTable,
  F as DatePicker,
  G as DateRangePicker,
  i as Dialog,
  K as Dock,
  d as Dropdown,
  ye as Empty,
  N as FileUpload,
  De as Grid,
  fe as Input,
  Pe as InputGroup,
  ke as Kbd,
  R as NavigationMenu,
  j as OtpInput,
  A as Popover,
  we as Progress,
  w as Resizable,
  v as SegmentedControl,
  a as Select,
  xe as Separator,
  g as Sheet,
  He as Skeleton,
  C as Slider,
  ue as Sparkline,
  Me as Spinner,
  Oe as Stack,
  b as Stepper,
  Be as Switch,
  Le as Table,
  l as Tabs,
  k as TagsInput,
  p as Timeline,
  se as Toaster,
  P as Tooltip,
  U as TreeView,
  e as createPart,
  o as createReactComponent,
  ie as register,
  Ce as toast
};
