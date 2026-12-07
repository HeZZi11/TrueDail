/* @ds-bundle: {"format":4,"namespace":"DemoDesignSystem_3d9ba1","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"Pill","sourcePath":"components/core/Pill.jsx"},{"name":"Wordmark","sourcePath":"components/core/Wordmark.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"CarouselDots","sourcePath":"components/navigation/CarouselDots.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"},{"name":"StickyBar","sourcePath":"components/navigation/StickyBar.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"Card","sourcePath":"components/surfaces/Card.jsx"},{"name":"StatCard","sourcePath":"components/surfaces/StatCard.jsx"},{"name":"Testimonial","sourcePath":"components/surfaces/Testimonial.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"980f4b997bad","components/actions/IconButton.jsx":"b497a03d46cf","components/core/Icon.jsx":"1e7a55265c04","components/core/Pill.jsx":"552ed9c059ce","components/core/Wordmark.jsx":"eec85b0fb49b","components/feedback/Dialog.jsx":"3aca48c1a5d4","components/feedback/Toast.jsx":"d9f03cb2647e","components/feedback/Tooltip.jsx":"d69dbea9c559","components/forms/Checkbox.jsx":"c501c6f0308f","components/forms/Input.jsx":"bd34c7006bed","components/forms/Radio.jsx":"4e10e62469ce","components/forms/Select.jsx":"8e393a44affd","components/forms/Switch.jsx":"8ce75063a69f","components/navigation/CarouselDots.jsx":"fc6066c7eec4","components/navigation/NavBar.jsx":"6e0148b37b7a","components/navigation/StickyBar.jsx":"9a8accb716a9","components/navigation/Tabs.jsx":"b0c30f0c19c4","components/surfaces/Card.jsx":"cb1595e3f44f","components/surfaces/StatCard.jsx":"83bdd73339ef","components/surfaces/Testimonial.jsx":"fc987744d5f7"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DemoDesignSystem_3d9ba1 = window.DemoDesignSystem_3d9ba1 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ICON_BASE = "https://unpkg.com/lucide-static@0.460.0/icons/";
function Icon({
  name,
  size = 20,
  color = "currentColor",
  className = "",
  style,
  ...rest
}) {
  const url = "url(" + ICON_BASE + name + ".svg)";
  return /*#__PURE__*/React.createElement("span", _extends({
    "aria-hidden": "true",
    className: "ds-icon " + className,
    style: {
      width: size,
      height: size,
      backgroundColor: color,
      WebkitMaskImage: url,
      maskImage: url,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Button({
  variant = "primary",
  icon,
  iconRight,
  disabled,
  fullWidth,
  href,
  children,
  className = "",
  ...rest
}) {
  const cls = ["ds-btn", "ds-btn--" + variant, fullWidth ? "ds-btn--full" : "", className].filter(Boolean).join(" ");
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 16
  }), /*#__PURE__*/React.createElement("span", null, children), iconRight && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: 16
  }));
  if (href) return /*#__PURE__*/React.createElement("a", _extends({
    className: cls,
    href: href,
    "aria-disabled": disabled || undefined
  }, rest), inner);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: cls,
    disabled: disabled
  }, rest), inner);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function IconButton({
  icon,
  label,
  variant = "secondary",
  size = 20,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    title: label,
    className: "ds-iconbtn ds-iconbtn--" + variant + " " + className
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: size
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Pill.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Pill({
  variant = "outline",
  icon,
  children,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: "ds-pill ds-pill--" + variant + " " + className
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 14
  }), children);
}
Object.assign(__ds_scope, { Pill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Pill.jsx", error: String((e && e.message) || e) }); }

// components/core/Wordmark.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Wordmark({
  name = "Demo",
  size = 28,
  color = "currentColor",
  className = "",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: "ds-wordmark " + className,
    style: {
      fontSize: size,
      color,
      ...style
    }
  }, rest), name);
}
Object.assign(__ds_scope, { Wordmark });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Wordmark.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Dialog({
  open = true,
  onClose,
  title,
  children,
  actions,
  contained = false,
  className = "",
  ...rest
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "ds-overlay" + (contained ? " ds-overlay--contained" : ""),
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", _extends({
    role: "dialog",
    "aria-modal": "true",
    className: "ds-dialog " + className,
    onClick: e => e.stopPropagation()
  }, rest), onClose && /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "x",
    label: "Close",
    variant: "ghost",
    className: "ds-dialog__close",
    onClick: onClose
  }), title && /*#__PURE__*/React.createElement("h2", {
    className: "ds-dialog__title"
  }, title), children && /*#__PURE__*/React.createElement("div", {
    className: "ds-dialog__body"
  }, children), actions && /*#__PURE__*/React.createElement("div", {
    className: "ds-dialog__actions"
  }, actions)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Toast({
  variant = "default",
  title,
  children,
  icon,
  onClose,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "status",
    className: "ds-toast" + (variant !== "default" ? " ds-toast--" + variant : "") + " " + className
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 20,
    style: {
      marginTop: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "ds-toast__content"
  }, title && /*#__PURE__*/React.createElement("div", {
    className: "ds-toast__title"
  }, title), children && /*#__PURE__*/React.createElement("div", {
    className: "ds-toast__msg"
  }, children)), onClose && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "ds-toast__close",
    "aria-label": "Dismiss",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 16
  })));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tooltip({
  label,
  placement = "top",
  open = false,
  children,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: "ds-tip" + (placement === "bottom" ? " ds-tip--bottom" : "") + (open ? " ds-tip--open" : "") + " " + className
  }, rest), children, /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    className: "ds-tip__bubble"
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Checkbox({
  label,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: "ds-check " + className
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    className: "ds-check__input"
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "ds-check__box"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 14,
    color: "#fff"
  })), label && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  label,
  hint,
  error,
  id,
  className = "",
  ...rest
}) {
  const auto = React.useId();
  const iid = id || auto;
  return /*#__PURE__*/React.createElement("div", {
    className: "ds-field " + className
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "ds-field__label",
    htmlFor: iid
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    id: iid,
    className: "ds-input" + (error ? " is-error" : ""),
    "aria-invalid": error ? true : undefined
  }, rest)), (error || hint) && /*#__PURE__*/React.createElement("span", {
    className: "ds-field__hint" + (error ? " is-error" : "")
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Radio({
  label,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: "ds-check " + className
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "radio",
    className: "ds-check__input"
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "ds-radio__dot"
  }), label && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Select({
  label,
  hint,
  options = [],
  placeholder,
  id,
  className = "",
  ...rest
}) {
  const auto = React.useId();
  const iid = id || auto;
  return /*#__PURE__*/React.createElement("div", {
    className: "ds-field " + className
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "ds-field__label",
    htmlFor: iid
  }, label), /*#__PURE__*/React.createElement("div", {
    className: "ds-select-wrap"
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: iid,
    className: "ds-select",
    defaultValue: placeholder ? "" : undefined
  }, rest), placeholder && /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true
  }, placeholder), options.map(o => {
    const v = typeof o === "string" ? {
      value: o,
      label: o
    } : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v.value,
      value: v.value
    }, v.label);
  })), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 16,
    color: "var(--ink)"
  })), hint && /*#__PURE__*/React.createElement("span", {
    className: "ds-field__hint"
  }, hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Switch({
  label,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: "ds-check " + className
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    role: "switch",
    className: "ds-check__input"
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "ds-switch__track"
  }), label && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/CarouselDots.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function CarouselDots({
  count = 3,
  active = 0,
  onChange,
  tone = "light",
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: "ds-dots" + (tone === "on-dark" ? " ds-dots--on-dark" : "") + " " + className
  }, rest), Array.from({
    length: count
  }, (_, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    type: "button",
    className: "ds-dot",
    "aria-label": "Go to slide " + (i + 1),
    "aria-current": i === active,
    onClick: () => onChange && onChange(i)
  })));
}
Object.assign(__ds_scope, { CarouselDots });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/CarouselDots.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function NavBar({
  links = [],
  actions,
  logo,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("header", _extends({
    className: "ds-nav " + className
  }, rest), /*#__PURE__*/React.createElement("a", {
    className: "ds-nav__logo",
    href: "#"
  }, logo || /*#__PURE__*/React.createElement(__ds_scope.Wordmark, null)), /*#__PURE__*/React.createElement("ul", {
    className: "ds-nav__links"
  }, links.map(l => {
    const v = typeof l === "string" ? {
      label: l,
      href: "#"
    } : l;
    return /*#__PURE__*/React.createElement("li", {
      key: v.label
    }, /*#__PURE__*/React.createElement("a", {
      className: "ds-nav__link",
      href: v.href || "#",
      onClick: v.onClick
    }, v.label));
  })), actions && /*#__PURE__*/React.createElement("div", {
    className: "ds-nav__actions"
  }, actions));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/StickyBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function StickyBar({
  actions = [],
  fixed = false,
  visible = true,
  logo,
  className = "",
  ...rest
}) {
  const cls = ["ds-sticky", fixed ? "ds-sticky--fixed" : "", fixed && !visible ? "ds-sticky--hidden" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls
  }, rest), logo || /*#__PURE__*/React.createElement(__ds_scope.Wordmark, {
    color: "#fff"
  }), /*#__PURE__*/React.createElement("div", {
    className: "ds-sticky__actions"
  }, actions.map(a => /*#__PURE__*/React.createElement(__ds_scope.Button, {
    key: a.label,
    variant: "on-green",
    icon: a.icon,
    href: a.href,
    onClick: a.onClick
  }, a.label))));
}
Object.assign(__ds_scope, { StickyBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/StickyBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  className = "",
  ...rest
}) {
  const norm = items.map(i => typeof i === "string" ? {
    id: i,
    label: i
  } : i);
  const [inner, setInner] = React.useState(defaultValue ?? (norm[0] && norm[0].id));
  const cur = value ?? inner;
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "tablist",
    className: "ds-tabs " + className
  }, rest), norm.map(t => /*#__PURE__*/React.createElement("button", {
    key: t.id,
    role: "tab",
    type: "button",
    className: "ds-tab",
    "aria-selected": cur === t.id,
    onClick: () => {
      setInner(t.id);
      onChange && onChange(t.id);
    }
  }, t.label)));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  variant = "feature",
  eyebrow,
  title,
  icon,
  footer,
  children,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: "ds-card ds-card--" + variant + " " + className
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 32,
    className: "ds-card__icon"
  }), eyebrow && /*#__PURE__*/React.createElement("div", {
    className: "ds-card__eyebrow"
  }, eyebrow), title && /*#__PURE__*/React.createElement("h3", {
    className: "ds-card__title"
  }, title), children && /*#__PURE__*/React.createElement("div", {
    className: "ds-card__body"
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    className: "ds-card__footer"
  }, footer));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Card.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/StatCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function StatCard({
  value,
  label,
  variant = "black",
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: "ds-stat" + (variant !== "black" ? " ds-stat--" + variant : "") + " " + className
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "ds-stat__value"
  }, value), /*#__PURE__*/React.createElement("div", {
    className: "ds-stat__label"
  }, label));
}
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/StatCard.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Testimonial.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Testimonial({
  quote,
  name,
  role,
  variant = "dark",
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("figure", _extends({
    className: "ds-quote" + (variant === "mint" ? " ds-quote--mint" : "") + " " + className,
    style: {
      margin: 0
    }
  }, rest), /*#__PURE__*/React.createElement("blockquote", {
    className: "ds-quote__text"
  }, quote), /*#__PURE__*/React.createElement("figcaption", {
    className: "ds-quote__credit"
  }, name && /*#__PURE__*/React.createElement("span", {
    className: "ds-quote__name"
  }, name), role && /*#__PURE__*/React.createElement("span", {
    className: "ds-quote__role"
  }, role)));
}
Object.assign(__ds_scope, { Testimonial });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Testimonial.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Pill = __ds_scope.Pill;

__ds_ns.Wordmark = __ds_scope.Wordmark;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.CarouselDots = __ds_scope.CarouselDots;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.StickyBar = __ds_scope.StickyBar;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.StatCard = __ds_scope.StatCard;

__ds_ns.Testimonial = __ds_scope.Testimonial;

})();
