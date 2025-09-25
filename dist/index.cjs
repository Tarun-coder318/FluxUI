"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  Button: () => Button,
  ToggleButton: () => ToggleButton
});
module.exports = __toCommonJS(index_exports);

// src/component/button/Button.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var Button = ({
  children,
  variant = "primary",
  size = "md",
  onClick,
  className = "",
  style,
  disabled = false,
  loading = false
}) => {
  const baseStyle = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    border: "none",
    borderRadius: "50px",
    cursor: disabled ? "not-allowed" : "pointer",
    fontWeight: 600,
    position: "relative",
    overflow: "hidden",
    opacity: disabled ? 0.6 : 1,
    ...loading && { cursor: "wait" }
  };
  const sizeStyles = {
    sm: { padding: "6px 12px", fontSize: "14px" },
    md: { padding: "10px 20px", fontSize: "16px" },
    lg: { padding: "14px 28px", fontSize: "18px" }
  };
  const variantGradients = {
    primary: "linear-gradient(90deg, #007bff, #00d4ff, #007bff)",
    secondary: "linear-gradient(90deg, #6b7280, #9ca3af, #6b7280)",
    danger: "linear-gradient(90deg, #ef4444, #f87171, #ef4444)",
    success: "linear-gradient(90deg, #10b981, #34d399, #10b981)",
    dark: "linear-gradient(90deg, #1e293b, #475569, #1e293b)",
    classic: "linear-gradient(90deg, #5c626c, #a1aab7, #5c626c)",
    cloud: "linear-gradient(90deg, #b0bec5, #eceff1, #b0bec5)",
    sunset: "linear-gradient(90deg, #f97316, #fde047, #f97316)",
    ocean: "linear-gradient(90deg, #0284c7, #06b6d4, #0284c7)",
    forest: "linear-gradient(90deg, #16a34a, #4ade80, #16a34a)",
    silver: "linear-gradient(90deg, #c7c7c7, #e0e0e0, #c7c7c7)",
    gold: "linear-gradient(90deg, #d4af37, #f7d78a, #d4af37)",
    titanium: "linear-gradient(90deg, #444b58, #8a919e, #444b58)"
  };
  const LoadingSpinner = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "div",
    {
      style: {
        width: "16px",
        height: "16px",
        border: "2px solid transparent",
        borderTop: "2px solid currentColor",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
        marginRight: "8px"
      }
    }
  );
  const finalStyle = {
    ...baseStyle,
    ...sizeStyles[size],
    ...style
  };
  const appliedClassName = `gradient-hover ${variant} ${className}`.trim();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "button",
    {
      style: finalStyle,
      className: appliedClassName,
      onClick,
      disabled: disabled || loading,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    /* Base styles for all buttons */
    .gradient-hover {
      position: relative;
      overflow: hidden;
      color: white; /* Move common color to the base class */
      transition: all 0.4s ease, background-position 0.4s ease;
       font-family: 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  text-transform: uppercase;
  letter-spacing: 1px;
    }

    /* Light Sweep Pseudo-element */
    .gradient-hover::after {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: rgba(255, 255, 255, 0.2);
      transform: skewX(-30deg);
      transition: left 0.7s ease;
    }

    /* Common Hover and Active states */
    .gradient-hover:hover {
      background-position: right center;
      transform: translateY(-3px);
      box-shadow: 0 6px 20px rgba(0,0,0,0.3);
    }
    
    .gradient-hover:hover::after {
      left: 100%;
    }

    .gradient-hover:active {
      transform: translateY(1px);
      box-shadow: 0 2px 5px rgba(0,0,0,0.2);
    }

     /* Variant-specific styles */
          .gradient-hover.primary, .gradient-hover.secondary, .gradient-hover.danger,
          .gradient-hover.success, .gradient-hover.dark, .gradient-hover.cloud,
          .gradient-hover.sunset, .gradient-hover.ocean, .gradient-hover.forest,
          .gradient-hover.classic, .gradient-hover.titanium {
            color: white;
          }

          .gradient-hover.silver, .gradient-hover.gold {
            color: #333;
          }

    /* Variant-specific styles */
    .gradient-hover.primary {
      background: ${variantGradients.primary};
      background-size: 200% 100%;
      box-shadow: 0 4px 6px rgba(50,50,93,.11), 0 1px 3px rgba(0,0,0,.08), inset 0 0 0 1px rgba(0,0,0,.06);
    }
    .gradient-hover.secondary {
      background: ${variantGradients.secondary};
      background-size: 200% 100%;
    }
    .gradient-hover.danger {
      background: ${variantGradients.danger};
      background-size: 200% 100%;
    }
    .gradient-hover.success {
      background: ${variantGradients.success};
      background-size: 200% 100%;
    }
    .gradient-hover.dark {
      background: ${variantGradients.dark};
      background-size: 200% 100%;
    }
    .gradient-hover.cloud {
      background: ${variantGradients.cloud};
      background-size: 200% 100%;
    }
    .gradient-hover.sunset {
      background: ${variantGradients.sunset};
      background-size: 200% 100%;
    }
    .gradient-hover.ocean {
      background: ${variantGradients.ocean};
      background-size: 200% 100%;
    }
    .gradient-hover.forest {
      background: ${variantGradients.forest};
      background-size: 200% 100%;
    }
    .gradient-hover.classic {
      background: ${variantGradients.classic};
      background-size: 200% 100%;
    }
      .gradient-hover.silver {
      background: ${variantGradients.silver};
      background-size: 200% 100%;
    }
      .gradient-hover.gold {
      background: ${variantGradients.gold};
      background-size: 200% 100%;
    }
      .gradient-hover.titanium {
      background: ${variantGradients.titanium};
      background-size: 200% 100%;
    }
  ` }),
        loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSpinner, {}),
        children
      ]
    }
  );
};

// src/component/button/ToggleButton.tsx
var import_react = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
var ToggleButton = ({
  variant = "switch",
  size = "md",
  className = "",
  style,
  disabled = false,
  active,
  defaultActive = false,
  onChange,
  activeLabel = "On",
  inactiveLabel = "Off",
  activeIcon = "\u2605",
  inactiveIcon = "\u2606",
  animation = "scale"
}) => {
  const [isActive, setIsActive] = (0, import_react.useState)(defaultActive);
  const isControlled = active !== void 0;
  const currentActive = isControlled ? active : isActive;
  const handleToggle = () => {
    if (disabled) return;
    const newActive = !currentActive;
    if (!isControlled) {
      setIsActive(newActive);
    }
    if (onChange) {
      onChange(newActive);
    }
  };
  const baseStyle = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    border: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    fontWeight: 600,
    position: "relative",
    overflow: "hidden",
    opacity: disabled ? 0.6 : 1,
    transition: "all 0.3s ease",
    userSelect: "none"
  };
  const sizeStyles = {
    sm: {
      padding: variant === "icon" ? "6px" : "4px 8px",
      fontSize: "12px",
      borderRadius: variant === "switch" ? "12px" : "4px",
      minWidth: variant === "switch" ? "40px" : "auto",
      height: variant === "switch" ? "24px" : "auto"
    },
    md: {
      padding: variant === "icon" ? "8px" : "6px 12px",
      fontSize: "14px",
      borderRadius: variant === "switch" ? "16px" : "6px",
      minWidth: variant === "switch" ? "60px" : "auto",
      height: variant === "switch" ? "32px" : "auto"
    },
    lg: {
      padding: variant === "icon" ? "12px" : "8px 16px",
      fontSize: "16px",
      borderRadius: variant === "switch" ? "20px" : "8px",
      minWidth: variant === "switch" ? "80px" : "auto",
      height: variant === "switch" ? "40px" : "auto"
    }
  };
  const variantStyles = {
    switch: {
      background: currentActive ? "#10b981" : "#d1d5db",
      color: currentActive ? "white" : "#4b5563",
      justifyContent: currentActive ? "flex-end" : "flex-start"
    },
    favorite: {
      background: "transparent",
      color: currentActive ? "#f59e0b" : "#6b7280",
      border: `2px solid ${currentActive ? "#f59e0b" : "#d1d5db"}`
    },
    like: {
      background: currentActive ? "#ef4444" : "transparent",
      color: currentActive ? "white" : "#6b7280",
      border: `2px solid ${currentActive ? "#ef4444" : "#d1d5db"}`
    },
    checkbox: {
      background: currentActive ? "#4a6cf7" : "transparent",
      color: currentActive ? "white" : "#6b7280",
      border: `2px solid ${currentActive ? "#4a6cf7" : "#d1d5db"}`
    },
    icon: {
      background: "transparent",
      color: currentActive ? "#4a6cf7" : "#6b7280",
      borderRadius: "50%"
    }
  };
  const getAnimationStyle = () => {
    if (animation === "none") return {};
    const baseAnimation = {
      transform: "scale(1)"
    };
    if (disabled) return baseAnimation;
    switch (animation) {
      case "flip":
        return {
          ...baseAnimation,
          transform: currentActive ? "rotateY(180deg)" : "rotateY(0deg)"
        };
      case "scale":
        return {
          ...baseAnimation,
          transform: currentActive ? "scale(1.1)" : "scale(1)"
        };
      case "bounce":
        return {
          ...baseAnimation,
          transform: currentActive ? "translateY(-2px)" : "translateY(0)"
        };
      case "fade":
        return {
          ...baseAnimation,
          opacity: currentActive ? 0.8 : 1
        };
      case "slide":
        return {
          ...baseAnimation,
          transform: currentActive ? "translateX(4px)" : "translateX(0)"
        };
      default:
        return baseAnimation;
    }
  };
  const switchKnobStyle = {
    width: variant === "switch" ? `calc(${sizeStyles[size].height} - 8px)` : "auto",
    height: variant === "switch" ? `calc(${sizeStyles[size].height} - 8px)` : "auto",
    background: "white",
    borderRadius: "50%",
    transition: "all 0.3s ease",
    display: variant === "switch" ? "block" : "none",
    boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
  };
  const finalStyle = {
    ...baseStyle,
    ...sizeStyles[size],
    ...variantStyles[variant],
    ...getAnimationStyle(),
    ...style
  };
  const renderContent = () => {
    switch (variant) {
      case "switch":
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: {
            position: "absolute",
            left: "8px",
            fontSize: "10px",
            opacity: currentActive ? 0 : 1,
            transition: "opacity 0.2s ease"
          }, children: inactiveLabel }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: {
            position: "absolute",
            right: "8px",
            fontSize: "10px",
            opacity: currentActive ? 1 : 0,
            transition: "opacity 0.2s ease"
          }, children: activeLabel }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: switchKnobStyle })
        ] });
      case "favorite":
      case "like":
      case "icon":
        return currentActive ? activeIcon : inactiveIcon;
      case "checkbox":
        return currentActive ? activeLabel : inactiveLabel;
      default:
        return currentActive ? activeLabel : inactiveLabel;
    }
  };
  const appliedClassName = `toggle-button ${variant} ${size} ${animation} ${currentActive ? "active" : "inactive"} ${className}`.trim();
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "button",
    {
      style: finalStyle,
      className: appliedClassName,
      onClick: handleToggle,
      disabled,
      "aria-pressed": currentActive,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("style", { children: `
          .toggle-button {
            position: relative;
            overflow: hidden;
          }
          
          .toggle-button:hover:not(:disabled) {
            transform: translateY(-1px);
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
          }
          
          .toggle-button:active:not(:disabled) {
            transform: translateY(1px);
          }
          
          .toggle-button.flip {
            perspective: 100px;
          }
          
          .toggle-button.bounce {
            transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          }
        ` }),
        renderContent()
      ]
    }
  );
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Button,
  ToggleButton
});
//# sourceMappingURL=index.cjs.map