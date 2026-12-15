"use client";
import i, { forwardRef as o } from "react";
function s(d, t = "div", e = "") {
  const n = o(function({ as: a = t, className: r, value: l, placeholder: c, children: u, ...p }, E) {
    const b = {};
    return l !== void 0 && (t === "input" || t === "select" || t === "textarea" ? b.value = l : p["data-value"] === void 0 && (b["data-value"] = l)), c !== void 0 && (t === "input" || t === "textarea" ? b.placeholder = c : d === "value" && !u && (u = c)), i.createElement(
      a,
      {
        ref: E,
        "data-part": d,
        className: r,
        ...b,
        ...p
      },
      u
    );
  });
  return n.displayName = e || `Part(${d})`, n;
}
const B = o(function(t, e) {
  const {
    className: n = "",
    size: a = "md",
    icon: r,
    rightIcon: l,
    kbd: c,
    error: u,
    clearable: p,
    onClear: E,
    type: b = "text",
    disabled: S,
    ...x
  } = t, g = !!r, $ = !!(l || c || p), C = !!u, w = i.createElement("input", {
    ref: e,
    type: b,
    disabled: S,
    "data-ui": "input",
    "data-size": a !== "md" ? a : void 0,
    "aria-invalid": C ? "true" : void 0,
    className: `ui-input ${a !== "md" ? `ui-input-${a}` : ""} ${C ? "is-invalid" : ""} ${n}`.trim(),
    ...x
  });
  if (!g && !$)
    return w;
  const h = [];
  if (g && h.push(
    i.createElement(
      "span",
      {
        key: "icon-left",
        "data-part": "input-icon-left",
        className: "ui-input-icon-left",
        "aria-hidden": "true"
      },
      r
    )
  ), h.push(i.cloneElement(w, { key: "input" })), $) {
    const v = [];
    c && v.push(
      i.createElement(
        "kbd",
        {
          key: "kbd",
          "data-part": "input-kbd",
          className: "ui-kbd"
        },
        c
      )
    ), p && v.push(
      i.createElement(
        "button",
        {
          key: "clear",
          type: "button",
          tabIndex: -1,
          "data-part": "input-clear",
          className: "ui-input-clear",
          onClick: E,
          "aria-label": "Clear input"
        },
        "✕"
      )
    ), l && v.push(i.cloneElement(l, { key: "custom-right" })), h.push(
      i.createElement(
        "span",
        {
          key: "icon-right",
          "data-part": "input-icon-right",
          className: "ui-input-icon-right"
        },
        v
      )
    );
  }
  return i.createElement(
    "div",
    {
      "data-part": "input-group",
      "data-ui": "input-group",
      className: "ui-input-group"
    },
    h
  );
});
B.displayName = "Input";
const I = o(function({ className: t = "", children: e, ...n }, a) {
  return i.createElement(
    "div",
    {
      ref: a,
      "data-part": "input-group",
      "data-ui": "input-group",
      className: `ui-input-group ${t}`.trim(),
      ...n
    },
    e
  );
});
I.displayName = "InputGroup";
const A = o(function({ className: t = "", children: e, ...n }, a) {
  return i.createElement(
    "kbd",
    {
      ref: a,
      "data-part": "input-kbd",
      className: `ui-kbd ${t}`.trim(),
      ...n
    },
    e
  );
});
A.displayName = "Kbd";
const R = o(function({ as: t = "button", variant: e = "primary", size: n = "md", fullWidth: a, className: r = "", children: l, ...c }, u) {
  const p = t === "button";
  return i.createElement(
    t,
    {
      ref: u,
      type: p ? c.type || "button" : void 0,
      "data-ui": "button",
      "data-variant": e,
      "data-size": n !== "md" ? n : void 0,
      "data-full-width": a ? "" : void 0,
      className: `ui-button ${e ? `ui-button--${e}` : ""} ${r}`.trim(),
      ...c
    },
    l
  );
});
R.displayName = "Button";
const T = o(function({ as: t = "span", variant: e = "default", size: n = "md", className: a = "", children: r, ...l }, c) {
  return i.createElement(
    t,
    {
      ref: c,
      "data-ui": "badge",
      "data-variant": e,
      "data-size": n !== "md" ? n : void 0,
      className: `ui-badge ${a}`.trim(),
      ...l
    },
    r
  );
});
T.displayName = "Badge";
const m = o(function({ as: t = "div", className: e = "", children: n, ...a }, r) {
  return i.createElement(
    t,
    {
      ref: r,
      "data-ui": "card",
      className: `ui-card ${e}`.trim(),
      ...a
    },
    n
  );
});
m.displayName = "Card";
m.Root = m;
m.Header = s("card-header", "div", "Card.Header");
m.Title = s("card-title", "h3", "Card.Title");
m.Description = s("card-description", "p", "Card.Description");
m.Content = s("card-content", "div", "Card.Content");
m.Body = m.Content;
m.Footer = s("card-footer", "div", "Card.Footer");
const k = o(function({ as: t = "div", variant: e = "info", className: n = "", children: a, ...r }, l) {
  return i.createElement(
    t,
    {
      ref: l,
      role: "alert",
      "data-ui": "alert",
      "data-variant": e,
      className: `ui-alert ${n}`.trim(),
      ...r
    },
    a
  );
});
k.displayName = "Alert";
k.Root = k;
k.Title = s("alert-title", "h5", "Alert.Title");
k.Description = s("alert-description", "div", "Alert.Description");
const N = o(function({ as: t = "div", size: e = "md", src: n, alt: a = "", fallback: r, initials: l, className: c = "", children: u, ...p }, E) {
  const b = r ?? l;
  return i.createElement(
    t,
    {
      ref: E,
      "data-ui": "avatar",
      "data-size": e !== "md" ? e : void 0,
      className: `ui-avatar ${c}`.trim(),
      ...p
    },
    n ? i.createElement("img", { key: "avatar-img", src: n, alt: a, "data-part": "image" }) : null,
    b ? i.createElement("span", { key: "avatar-fallback", "data-part": "fallback" }, b) : null,
    u
  );
});
N.displayName = "Avatar";
N.Root = N;
N.Image = s("image", "img", "Avatar.Image");
N.Fallback = s("fallback", "span", "Avatar.Fallback");
const D = o(function({ label: t, description: e, className: n = "", error: a, ...r }, l) {
  return i.createElement(
    "label",
    {
      "data-ui": "checkbox",
      className: `${a ? "is-invalid" : ""} ${n}`.trim() || void 0
    },
    i.createElement("input", {
      ref: l,
      type: "checkbox",
      "aria-invalid": a ? "true" : void 0,
      ...r
    }),
    t ? i.createElement("span", { key: "chk-lbl", "data-part": "label" }, t) : null,
    e ? i.createElement("span", { key: "chk-desc", "data-part": "description" }, e) : null
  );
});
D.displayName = "Checkbox";
const G = o(function({ label: t, className: e = "", ...n }, a) {
  return i.createElement(
    "label",
    {
      "data-ui": "switch",
      className: `ui-switch ${e}`.trim()
    },
    i.createElement("input", {
      ref: a,
      type: "checkbox",
      role: "switch",
      ...n
    }),
    i.createElement("span", { key: "sw-thumb", "data-part": "thumb" }),
    t ? i.createElement("span", { key: "sw-lbl", "data-part": "label" }, t) : null
  );
});
G.displayName = "Switch";
const H = o(function({ value: t = 0, max: e = 100, className: n = "", ...a }, r) {
  const l = Math.min(100, Math.max(0, t / e * 100));
  return i.createElement(
    "div",
    {
      ref: r,
      role: "progressbar",
      "aria-valuenow": t,
      "aria-valuemin": 0,
      "aria-valuemax": e,
      "data-ui": "progress",
      className: `ui-progress ${n}`.trim(),
      ...a
    },
    i.createElement("div", {
      "data-part": "progress-bar",
      style: { width: `${l}%` }
    })
  );
});
H.displayName = "Progress";
const P = o(function({ orientation: t = "horizontal", label: e, className: n = "", ...a }, r) {
  return e ? i.createElement(
    "div",
    {
      ref: r,
      role: "separator",
      "data-ui": "separator",
      "data-orientation": t,
      className: `ui-separator ${n}`.trim(),
      ...a
    },
    i.createElement("span", { "data-part": "label" }, e)
  ) : i.createElement("hr", {
    ref: r,
    "data-ui": "separator",
    "data-orientation": t,
    className: `ui-separator ${n}`.trim(),
    ...a
  });
});
P.displayName = "Separator";
const F = o(function({ className: t = "", width: e, height: n, circle: a, style: r, ...l }, c) {
  return i.createElement(
    "div",
    {
      ref: c,
      "data-ui": "skeleton",
      className: `ui-skeleton ${a ? "ui-skeleton--circle" : ""} ${t}`.trim(),
      style: {
        width: e,
        height: n,
        borderRadius: a ? "50%" : void 0,
        ...r
      },
      ...l
    }
  );
});
F.displayName = "Skeleton";
const z = o(function({ size: t = "md", className: e = "", ...n }, a) {
  return i.createElement(
    "div",
    {
      ref: a,
      role: "status",
      "aria-label": "Loading",
      "data-ui": "spinner",
      "data-size": t !== "md" ? t : void 0,
      className: `ui-spinner ${e}`.trim(),
      ...n
    }
  );
});
z.displayName = "Spinner";
const f = o(function d({ title: t, description: e, className: n = "", children: a, ...r }, l) {
  return i.createElement(
    "div",
    {
      ref: l,
      "data-ui": "empty",
      className: `ui-empty ${n}`.trim(),
      ...r
    },
    t ? i.createElement(d.Title, null, t) : null,
    e ? i.createElement(d.Description, null, e) : null,
    a
  );
});
f.displayName = "Empty";
f.Root = f;
f.Icon = s("empty-icon", "div", "Empty.Icon");
f.Title = s("empty-title", "h4", "Empty.Title");
f.Description = s("empty-description", "p", "Empty.Description");
f.Action = s("empty-action", "div", "Empty.Action");
const K = o(function({ direction: t = "column", gap: e = "md", align: n, justify: a, className: r = "", children: l, ...c }, u) {
  return i.createElement(
    "div",
    {
      ref: u,
      "data-ui": "stack",
      "data-direction": t,
      "data-gap": e,
      "data-align": n,
      "data-justify": a,
      className: `ui-stack ${r}`.trim(),
      ...c
    },
    l
  );
});
K.displayName = "Stack";
const L = o(function({ cols: t = 1, columns: e, gap: n = "md", className: a = "", children: r, ...l }, c) {
  const u = e ?? t;
  return i.createElement(
    "div",
    {
      ref: c,
      "data-ui": "grid",
      "data-cols": u,
      "data-gap": n,
      className: `ui-grid ${a}`.trim(),
      ...l
    },
    r
  );
});
L.displayName = "Grid";
const M = o(function({ size: t = "lg", className: e = "", children: n, ...a }, r) {
  return i.createElement(
    "div",
    {
      ref: r,
      "data-ui": "container",
      "data-size": t,
      className: `ui-container ${e}`.trim(),
      ...a
    },
    n
  );
});
M.displayName = "Container";
const y = o(function({ className: t = "", children: e, ...n }, a) {
  return i.createElement(
    "table",
    {
      ref: a,
      "data-ui": "table",
      className: `ui-table ${t}`.trim(),
      ...n
    },
    e
  );
});
y.displayName = "Table";
y.Root = y;
y.Header = s("table-header", "thead", "Table.Header");
y.Body = s("table-body", "tbody", "Table.Body");
y.Row = s("table-row", "tr", "Table.Row");
y.Head = s("table-head", "th", "Table.Head");
y.Cell = s("table-cell", "td", "Table.Cell");
export {
  k as Alert,
  N as Avatar,
  T as Badge,
  R as Button,
  m as Card,
  D as Checkbox,
  M as Container,
  f as Empty,
  L as Grid,
  B as Input,
  I as InputGroup,
  A as Kbd,
  H as Progress,
  P as Separator,
  F as Skeleton,
  z as Spinner,
  K as Stack,
  G as Switch,
  y as Table,
  s as createPart
};
