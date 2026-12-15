const A = typeof globalThis.HTMLElement < "u" ? globalThis.HTMLElement : class {
};
class L extends A {
  constructor() {
    super(), this._cleanups = [], this._initialized = !1, this._ensureSettersForGetters();
  }
  /**
   * React 19 reconciler compatibility guard:
   * React 19 checks `'prop' in element` and executes `element[prop] = value`.
   * If a class prototype has a getter without a setter, JavaScript strict mode throws
   * "TypeError: Cannot set property X of #<Element> which has only a getter".
   * This guard automatically adds a reflecting setter if one was omitted on any subclass.
   */
  _ensureSettersForGetters() {
    let t = Object.getPrototypeOf(this);
    for (; t && t !== A.prototype && t !== Object.prototype; ) {
      const e = Object.getOwnPropertyDescriptors(t);
      for (const [s, i] of Object.entries(e))
        i.get && !i.set && Object.defineProperty(t, s, {
          get: i.get,
          set(a) {
            const n = s.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
            typeof a == "boolean" ? a ? this.setAttribute(n, "") : this.removeAttribute(n) : a != null ? this.setAttribute(n, String(a)) : this.removeAttribute(n);
          },
          configurable: !0,
          enumerable: i.enumerable
        });
      t = Object.getPrototypeOf(t);
    }
  }
  /**
   * Forbid attachShadow to enforce unbroken accessibility trees.
   */
  attachShadow() {
    throw new Error(
      `[${this.tagName.toLowerCase()}] Shadow DOM is forbidden in this architecture to preserve native accessibility and form association.`
    );
  }
  connectedCallback() {
    this._initialized || (this.childElementCount === 0 ? queueMicrotask(() => {
      !this.isConnected || this._initialized || (this.init(), this._initialized = !0);
    }) : (this.init(), this._initialized = !0));
  }
  disconnectedCallback() {
    this._cleanups.forEach((t) => {
      try {
        t();
      } catch (e) {
        console.error(e);
      }
    }), this._cleanups = [], this._initialized = !1, this.destroy();
  }
  /**
   * Override in subclasses for initialization logic.
   */
  init() {
  }
  /**
   * Override in subclasses for teardown logic.
   */
  destroy() {
  }
  /**
   * Safe event listener that automatically unbinds on disconnectedCallback.
   */
  listen(t, e, s, i) {
    t && (t.addEventListener(e, s, i), this._cleanups.push(() => {
      t.removeEventListener(e, s, i);
    }));
  }
  /**
   * Standardized native lowercase event dispatcher.
   */
  dispatch(t, e = {}) {
    var a, n;
    const s = ((n = (a = this.ownerDocument) == null ? void 0 : a.defaultView) == null ? void 0 : n.CustomEvent) || typeof window < "u" && window.CustomEvent || CustomEvent, i = new s(t, {
      bubbles: !0,
      composed: !0,
      cancelable: !0,
      detail: e
    });
    return this.dispatchEvent(i);
  }
  dispatchCustomEvent(t, e = {}) {
    return this.dispatch(t, e);
  }
  /**
   * Helper to set attribute without triggering unnecessary DOM thrashing.
   * Supports both (node, name, value) and (name, value) where node defaults to this.
   */
  setAttributeSafe(t, e, s) {
    let i = this, a = t, n = e;
    if (typeof t == "object" && t !== null && (i = t, a = e, n = s), !(!i || typeof i.setAttribute != "function" || typeof a != "string" || !a))
      if (n == null || n === !1)
        i.hasAttribute(a) && i.removeAttribute(a);
      else {
        const c = n === !0 ? "" : String(n);
        i.getAttribute(a) !== c && i.setAttribute(a, c);
      }
  }
  /**
   * Helper to safely remove attribute without triggering unnecessary DOM thrashing.
   * Supports both (node, name) and (name) where node defaults to this.
   */
  removeAttributeSafe(t, e) {
    let s = this, i = t;
    e !== void 0 && (s = t, i = e), !(!s || typeof s.removeAttribute != "function") && s.hasAttribute(i) && s.removeAttribute(i);
  }
  /**
   * Diagnostic helper to warn developers when AI-generated markup is missing expected parts.
   * Only triggers when children were provided but expected parts are absent (avoids false-positives
   * during deferred V-DOM/React mounting or before auto-scaffolding).
   */
  warnIfMissing(t, e = "") {
    typeof window < "u" && this.childElementCount > 0 && !this.querySelector(t) && console.warn(
      `[NNUI-KIT] <${this.tagName.toLowerCase()}>: Missing expected child "${t}" (${e}). Make sure your template includes this element for proper functionality.`
    );
  }
  /**
   * Machine-Readable AI Component Introspection Protocol
   * Exposes live schema, ARIA state, attributes, state snapshots, and framework
   * snippets directly to AI coding agents (Claude, Cursor, Copilot, Antigravity)
   * and developer tooling.
   */
  inspectAI() {
    const t = this.tagName.toLowerCase(), e = this.constructor.observedAttributes || [], s = {};
    if (this.attributes)
      for (const o of this.attributes)
        s[o.name] = o.value;
    const i = Array.from(this.querySelectorAll ? this.querySelectorAll("[data-part]") : []).map((o) => o.getAttribute("data-part")), a = Array.from(new Set(i)), n = typeof this.getAiState == "function" ? this.getAiState() : { ...s }, c = {
      protocol: "nnui.ai.v1",
      tag: t,
      version: "1.0.0",
      isLightDom: !0,
      schema: {
        observedAttributes: e,
        parts: a,
        hasPersistence: this.hasAttribute ? this.hasAttribute("persist") : !1,
        persistenceMode: this.getAttribute && this.getAttribute("persist") || null,
        isCrossTabSynced: this.hasAttribute ? this.hasAttribute("sync") : !1
      },
      liveState: n,
      frameworkSnippets: {
        html: `<${t}${Object.entries(s).map(([o, l]) => ` ${o}="${l}"`).join("")}></${t}>`,
        react19: `<${t}${Object.entries(s).map(([o, l]) => ` ${o}="${l}"`).join("")} />`,
        vue: `<${t}${Object.entries(s).map(([o, l]) => ` ${o}="${l}"`).join("")} />`,
        svelte: `<${t}${Object.entries(s).map(([o, l]) => ` ${o}="${l}"`).join("")} />`
      },
      diagnostics: typeof this.validateAiMarkup == "function" ? this.validateAiMarkup() : []
    };
    return c.then = function(o, l) {
      try {
        const h = typeof o == "function" ? o(c) : c;
        return Promise.resolve(h);
      } catch (h) {
        return typeof l == "function" ? Promise.resolve(l(h)) : Promise.reject(h);
      }
    }, c.catch = function(o) {
      return c.then(null, o);
    }, c;
  }
}
const R = {
  ENTER: "Enter",
  SPACE: " ",
  SPACEBAR: "Spacebar",
  ESCAPE: "Escape",
  ARROW_DOWN: "ArrowDown",
  ARROW_UP: "ArrowUp",
  ARROW_LEFT: "ArrowLeft",
  ARROW_RIGHT: "ArrowRight",
  HOME: "Home",
  END: "End",
  TAB: "Tab"
};
let C = 0;
function x(r = "ui") {
  return `${r}-${++C}-${Math.random().toString(36).slice(2, 7)}`;
}
function j(r, t, e = !1) {
  r.forEach((s, i) => {
    i === t ? (s.setAttribute("tabindex", "0"), e && s.focus()) : s.setAttribute("tabindex", "-1");
  });
}
function k(r, t, e, s = !0) {
  if (t === 0) return -1;
  let i = r + e;
  return s ? (i < 0 && (i = t - 1), i >= t && (i = 0)) : i = Math.max(0, Math.min(t - 1, i)), i;
}
const T = typeof window > "u" || typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("anchor-name", "--test") && (CSS.supports("position-area", "bottom span-right") || CSS.supports("inset-area", "bottom span-right"));
function g(r, t, e = "bottom", s = 6) {
  if (!r || !t) return;
  typeof e == "object" && e !== null && (s = e.offset ?? s, e = e.placement || "bottom");
  let i = "start", a = "bottom";
  if (typeof e == "string")
    if (e.includes("-")) {
      const p = e.split("-");
      a = p[0], i = p[1] || "start";
    } else
      a = e, i = "start";
  const n = r.getBoundingClientRect(), c = t.getBoundingClientRect(), o = window.innerWidth || (document.documentElement ? document.documentElement.clientWidth : 1200), l = window.innerHeight || (document.documentElement ? document.documentElement.clientHeight : 800);
  if (n.width === 0 && n.height === 0 && n.top === 0 && n.left === 0)
    return r.parentElement && r.parentElement.getBoundingClientRect().width > 0 ? g(r.parentElement, t, e, s) : void 0;
  const h = typeof e == "object" && e !== null && e.matchAnchorWidth || !1;
  let f = t.offsetWidth || c.width;
  if (!f || f <= 0) {
    const p = t.firstElementChild;
    if (p && (f = p.offsetWidth || p.getBoundingClientRect().width, !f || f <= 0)) {
      const b = parseFloat(p.style.width || t.style.width);
      b > 0 && (f = b);
    }
  }
  if (f >= o - 20) {
    const p = t.firstElementChild, b = p ? p.offsetWidth || p.getBoundingClientRect().width : 0;
    f = b > 0 && b < o - 20 ? b : o - 32;
  }
  (!f || f <= 0) && (f = 280), h && n.width > 0 && (f = n.width);
  let d = t.offsetHeight || c.height;
  if (!d || d <= 0) {
    const p = t.firstElementChild;
    if (p && (d = p.offsetHeight || p.getBoundingClientRect().height, !d || d <= 0)) {
      const b = parseFloat(p.style.height || t.style.height);
      b > 0 && (d = b);
    }
  }
  (!d || d <= 0) && (d = 320);
  let y = 0, u = 0;
  if (a === "bottom") {
    y = n.bottom + s, u = i === "end" ? n.right - f : n.left;
    const p = l - (n.bottom + s), b = n.top - s;
    y + d > l && b > p && b >= d && (y = n.top - d - s);
  } else a === "top" ? (y = n.top - d - s, u = i === "end" ? n.right - f : n.left, y < 0 && n.bottom + d + s <= l && (y = n.bottom + s)) : a === "right" ? (y = n.top, u = n.right + s, u + f > o && n.left - f - s > 0 && (u = n.left - f - s)) : a === "left" && (y = n.top, u = n.left - f - s, u < 0 && n.right + f + s <= o && (u = n.right + s));
  u + f > o - 8 && (u = Math.max(8, o - f - 8)), u < 8 && (u = 8), y + d > l - 8 && (y = Math.max(8, l - d - 8)), y < 8 && (y = 8);
  const m = `${Math.round(y)}px`, w = `${Math.round(u)}px`;
  typeof t.style.setProperty == "function" && (t.style.setProperty("position", "fixed", "important"), t.style.setProperty("top", m, "important"), t.style.setProperty("left", w, "important"), t.style.setProperty("right", "auto", "important"), t.style.setProperty("bottom", "auto", "important"), t.style.setProperty("margin", "0", "important"), h && t.style.setProperty("width", `${Math.round(n.width)}px`, "important"), t.style.setProperty("max-width", "calc(100vw - 16px)", "important")), t.style.position = "fixed", t.style.top = m, t.style.left = w, t.style.right = "auto", t.style.bottom = "auto", t.style.margin = "0", h && (t.style.width = `${Math.round(n.width)}px`), t.style.maxWidth = "calc(100vw - 16px)";
}
function I(r, t, e = {}) {
  let s = !0, i = null;
  const a = () => {
    s && (i || (i = requestAnimationFrame(() => {
      i = null, g(r, t, e.placement || "bottom", e.offset || 6);
    })));
  };
  g(r, t, e.placement || "bottom", e.offset || 6);
  let n = null;
  if (typeof IntersectionObserver < "u" && r instanceof HTMLElement) {
    n = new IntersectionObserver((o) => {
      for (const l of o)
        l.target === r && (s = l.isIntersecting, s ? (t.style && t.style.visibility === "hidden" && (t.style.visibility = ""), a()) : e.autoHideOnDisconnect !== !1 && t.style && (t.style.visibility = "hidden"));
    }, { threshold: [0, 0.1, 1] });
    try {
      n.observe(r);
    } catch {
    }
  }
  let c = null;
  if (typeof ResizeObserver < "u") {
    c = new ResizeObserver(() => {
      a();
    });
    try {
      r instanceof HTMLElement && c.observe(r), t instanceof HTMLElement && c.observe(t);
    } catch {
    }
  }
  return typeof window < "u" && (window.addEventListener("scroll", a, { passive: !0, capture: !0 }), window.addEventListener("resize", a, { passive: !0 })), () => {
    i && (cancelAnimationFrame(i), i = null), n && (n.disconnect(), n = null), c && (c.disconnect(), c = null), typeof window < "u" && (window.removeEventListener("scroll", a, { capture: !0 }), window.removeEventListener("resize", a)), t && t.style && t.style.visibility === "hidden" && (t.style.visibility = "");
  };
}
function W(r, t = {}) {
  if (typeof window > "u") return () => {
  };
  const e = r.getAttribute("persist") || t.defaultMode || null, s = r.hasAttribute("sync") || t.sync || !1;
  if (!e && !s) return () => {
  };
  let i = r.getAttribute("data-persist-id") || r.getAttribute("persist-id") || r.getAttribute("data-persist-key") || t.id;
  i || (i = (r.id || r.getAttribute("name") || r.tagName.toLowerCase()).replace(/^demo-/, "").replace(/-data-grid$/, "grid").replace(/data-grid/, "grid").replace(/^ui-/, "").replace(/^nnui-/, ""));
  const { getState: a, setState: n, keys: c = [] } = t;
  if (typeof a != "function" || typeof n != "function")
    return () => {
    };
  let o = null, l = !1;
  if (s && typeof BroadcastChannel < "u")
    try {
      o = new BroadcastChannel(`nnui_sync_${i}`), o.onmessage = (u) => {
        if (!(!u.data || u.data.source === i + "_" + h) && u.data.state) {
          l = !0;
          try {
            n(u.data.state, { remote: !0 });
          } finally {
            l = !1;
          }
        }
      };
    } catch (u) {
      console.warn("[Persistence] BroadcastChannel init error:", u);
    }
  const h = Math.random().toString(36).substring(2, 9), f = $(e, i, c, r);
  if (f && Object.keys(f).length > 0) {
    l = !0;
    try {
      n(f, { initial: !0 });
    } finally {
      l = !1;
    }
  }
  const d = () => {
    if (l) return;
    const u = a();
    if (!u) return;
    const m = {};
    if (c.length > 0)
      for (const w of c)
        u[w] !== void 0 && (m[w] = u[w]);
    else
      Object.assign(m, u);
    if (e && _(e, i, m, r), o)
      try {
        o.postMessage({
          source: i + "_" + h,
          id: i,
          state: m,
          timestamp: Date.now()
        });
      } catch (w) {
        console.warn("[Persistence] Broadcast error:", w);
      }
  };
  r._persistState = d;
  const y = () => {
    if (e === "url") {
      const u = E(i, c, r);
      if (u && Object.keys(u).length > 0) {
        l = !0;
        try {
          n(u, { popstate: !0 });
        } finally {
          l = !1;
        }
      }
    }
  };
  return e === "url" && window.addEventListener("popstate", y), () => {
    if (r._persistState === d && delete r._persistState, e === "url" && window.removeEventListener("popstate", y), o) {
      try {
        o.close();
      } catch {
      }
      o = null;
    }
  };
}
function $(r, t, e, s) {
  return r === "url" ? E(t, e, s) : r === "session" ? v(window.sessionStorage, t) : r === "local" ? v(window.localStorage, t) : null;
}
function _(r, t, e, s) {
  r === "url" ? O(t, e, s) : r === "session" ? S(window.sessionStorage, t, e) : r === "local" && S(window.localStorage, t, e);
}
function v(r, t) {
  try {
    const e = r.getItem(`nnui_persist_${t}`);
    return e ? JSON.parse(e) : null;
  } catch {
    return null;
  }
}
function S(r, t, e) {
  try {
    r.setItem(`nnui_persist_${t}`, JSON.stringify(e));
  } catch {
  }
}
function E(r, t, e) {
  try {
    const s = new URLSearchParams(window.location.search), i = {}, a = (e == null ? void 0 : e.id) || "";
    for (const n of t) {
      const c = [n];
      n === "sortKey" ? c.push("sort", "sort_key") : n === "sortDir" ? c.push("sort_dir", "dir", "order") : n === "search" && c.push("q", "query");
      const o = [];
      for (const l of c)
        o.push(`${r}_${l}`), a && a !== r && o.push(`${a}_${l}`), o.push(`grid_${l}`), o.push(`demo-data-grid_${l}`), o.push(`data-grid_${l}`), o.push(l);
      for (const l of o)
        if (s.has(l)) {
          i[n] = P(s.get(l));
          break;
        }
    }
    if (s.has(r))
      try {
        const n = JSON.parse(s.get(r));
        return { ...i, ...n };
      } catch {
      }
    else if (a && s.has(a))
      try {
        const n = JSON.parse(s.get(a));
        return { ...i, ...n };
      } catch {
      }
    return Object.keys(i).length > 0 ? i : null;
  } catch {
    return null;
  }
}
function O(r, t, e) {
  try {
    const s = new URL(window.location.href), i = s.searchParams, a = (e == null ? void 0 : e.id) || "";
    for (const [c, o] of Object.entries(t)) {
      const l = `${r}_${c}`, h = a && a !== r ? `${a}_${c}` : null;
      o == null || o === "" || Array.isArray(o) && o.length === 0 ? (i.delete(l), h && i.delete(h), i.delete(c)) : typeof o == "object" ? (i.set(l, JSON.stringify(o)), h && i.delete(h)) : (i.set(l, String(o)), h && i.delete(h));
    }
    const n = s.pathname + (i.toString() ? "?" + i.toString() : "") + s.hash;
    n !== window.location.pathname + window.location.search + window.location.hash && window.history.replaceState(null, "", n);
  } catch {
  }
}
function P(r) {
  if (r === "true") return !0;
  if (r === "false") return !1;
  if (!isNaN(r) && r.trim() !== "") return Number(r);
  if (r.startsWith("{") || r.startsWith("["))
    try {
      return JSON.parse(r);
    } catch {
    }
  return r;
}
export {
  L as B,
  R as K,
  g as a,
  j as b,
  I as c,
  W as d,
  k as e,
  x as g,
  T as i
};
