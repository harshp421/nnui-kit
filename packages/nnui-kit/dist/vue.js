import { defineComponent as l, h as u } from "vue";
function a(t, e, n, d = {}) {
  return l({
    name: t,
    props: Object.keys(d),
    setup(i, { slots: o, attrs: v }) {
      return () => {
        const c = { "data-ui": n, ...v };
        for (const [s, p] of Object.entries(d))
          i[s] !== void 0 && i[s] !== !1 && (c[p] = i[s] === !0 ? "" : i[s]);
        return u(e, c, o.default ? o.default() : void 0);
      };
    }
  });
}
function r(t, e, n) {
  return l({
    name: t,
    setup(d, { slots: i, attrs: o }) {
      return () => u(e, { "data-part": n, ...o }, i.default ? i.default() : void 0);
    }
  });
}
const f = a("NnuiButton", "button", "button", {
  variant: "data-variant",
  size: "data-size",
  fullWidth: "data-full-width"
}), N = a("NnuiBadge", "span", "badge", {
  variant: "data-variant",
  size: "data-size"
}), C = l({
  name: "NnuiInput",
  props: ["modelValue", "size", "error"],
  emits: ["update:modelValue"],
  setup(t, { emit: e, attrs: n }) {
    return () => u("input", {
      "data-ui": "input",
      "data-size": t.size && t.size !== "md" ? t.size : void 0,
      "aria-invalid": t.error ? "true" : void 0,
      value: t.modelValue,
      onInput: (d) => e("update:modelValue", d.target.value),
      ...n
    });
  }
}), g = a("NnuiCard", "div", "card"), z = r("NnuiCardHeader", "div", "card-header"), b = r("NnuiCardTitle", "h3", "card-title"), h = r("NnuiCardDescription", "p", "card-description"), k = r("NnuiCardContent", "div", "card-content"), S = r("NnuiCardFooter", "div", "card-footer"), y = a("NnuiAlert", "div", "alert", { variant: "data-variant" }), x = r("NnuiAlertTitle", "h4", "alert-title"), A = r("NnuiAlertDescription", "div", "alert-description"), j = l({
  name: "NnuiProgress",
  props: { value: { type: Number, default: 0 }, max: { type: Number, default: 100 } },
  setup(t, { attrs: e }) {
    return () => {
      const n = Math.min(100, Math.max(0, t.value / t.max * 100));
      return u(
        "div",
        { role: "progressbar", "aria-valuenow": t.value, "aria-valuemin": 0, "aria-valuemax": t.max, "data-ui": "progress", ...e },
        [u("div", { "data-part": "progress-bar", style: { width: `${n}%` } })]
      );
    };
  }
}), B = a("NnuiStack", "div", "stack", {
  direction: "data-direction",
  gap: "data-gap",
  align: "data-align",
  justify: "data-justify"
}), D = a("NnuiGrid", "div", "grid", {
  cols: "data-cols",
  gap: "data-gap"
}), P = a("NnuiContainer", "div", "container", {
  size: "data-size"
}), T = a("NnuiSpinner", "div", "spinner", { size: "data-size" }), V = a("NnuiSeparator", "div", "separator", { orientation: "data-orientation" }), w = a("NnuiSkeleton", "div", "skeleton");
export {
  y as Alert,
  A as AlertDescription,
  x as AlertTitle,
  N as Badge,
  f as Button,
  g as Card,
  k as CardContent,
  h as CardDescription,
  S as CardFooter,
  z as CardHeader,
  b as CardTitle,
  P as Container,
  D as Grid,
  C as Input,
  j as Progress,
  V as Separator,
  w as Skeleton,
  T as Spinner,
  B as Stack
};
