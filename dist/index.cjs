"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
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
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  Button: () => Button,
  Card: () => Card,
  CtaCard: () => CtaCard,
  HomeIcon: () => HomeIcon,
  ImageCard: () => ImageCard,
  Navbar: () => Navbar,
  ProductCard: () => ProductCard,
  ProfileCard: () => ProfileCard,
  TestimonialCard: () => TestimonialCard,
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
      color: white; 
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
  showLabel = true,
  defaultActive = false,
  onChange,
  activeLabel = "On",
  inactiveLabel = "Off",
  activeIcon = "",
  inactiveIcon = "",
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
      background: currentActive ? "#fafafa" : "#d1d5db",
      color: currentActive ? "white" : "#4b5563",
      justifyContent: currentActive ? "flex-end" : "flex-start",
      //  New Styles for the "Cut Piece" effect
      borderRadius: "50px",
      // Makes the button rounded
      boxShadow: currentActive ? "inset 2px 2px 8px rgba(0,0,0,0.6)" : " inset 2px 2px 8px rgba(0,0,0,0.6)"
    },
    favorite: {
      background: "transparent",
      color: currentActive ? "#f59e0b" : "#6b7280",
      border: `2px solid ${currentActive ? "#f59e0b" : "#d1d5db"}`
    },
    like: {
      background: currentActive ? "#fb7185" : "transparent",
      color: currentActive ? "white" : "#6b7280",
      border: `2px solid ${currentActive ? "transparent" : "#d1d5db"}`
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
    display: variant === "switch" ? "block" : "none",
    transition: "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
    // Added animation
    boxShadow: "0 2px 4px rgba(0,0,0,0.2), inset 0 0 1px rgba(0,0,0,0.1)"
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
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: "6px"
            },
            children: [
              !currentActive && showLabel && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { fontSize: "12px", color: "#374151" }, children: inactiveLabel }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "div",
                {
                  style: {
                    ...switchKnobStyle,
                    transform: currentActive ? `translateX(${sizeStyles[size].minWidth - sizeStyles[size].height}px)` : "translateX(0)"
                  }
                }
              ),
              currentActive && showLabel && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { fontSize: "12px", color: "#374151" }, children: activeLabel })
            ]
          }
        );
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

// src/component/navbar/SearchBar.tsx
var import_react2 = require("react");

// src/component/navbar/Palettes.ts
var defaultPalettes = {
  modernLight: {
    background: "#fcfcfc",
    text: "#334155",
    border: "#e2e8f0",
    primary: "#3b82f6",
    primaryContrast: "#ffffff",
    inputBg: "#ffffff",
    inputText: "#334155",
    inputBorder: "#cbd5e1",
    shadow: "0 4px 10px rgba(0, 0, 0, 0.04)",
    insetShadow: "inset 0 2px 4px rgba(0, 0, 0, 0.02)",
    glass: null
  },
  dark: {
    background: "#1e293b",
    text: "#e2e8f0",
    border: "rgba(255,255,255,0.1)",
    primary: "#60a5fa",
    primaryContrast: "#1e293b",
    inputBg: "rgba(255,255,255,0.05)",
    inputText: "#e2e8f0",
    inputBorder: "rgba(255,255,255,0.15)",
    shadow: "0 4px 15px rgba(0, 0, 0, 0.4)",
    insetShadow: "inset 0 3px 6px rgba(0,0,0,0.5)",
    glass: null
  },
  softEmerald: {
    background: "#f0fdf4",
    text: "#064e3b",
    border: "#d1fae5",
    primary: "#10b981",
    primaryContrast: "#ffffff",
    inputBg: "#ffffff",
    inputText: "#064e3b",
    inputBorder: "#a7f3d0",
    shadow: "0 4px 10px rgba(16, 185, 129, 0.1)",
    insetShadow: "inset 0 2px 4px rgba(0,0,0,0.01)",
    glass: null
  },
  glass: {
    background: "rgba(255,255,255,0.15)",
    text: "#ffffff",
    border: "rgba(255,255,255,0.4)",
    primary: "#90e0ef",
    primaryContrast: "#0b1220",
    inputBg: "rgba(255,255,255,0.2)",
    inputText: "#ffffff",
    inputBorder: "rgba(255,255,255,0.5)",
    shadow: "0 8px 30px 0 rgba(31, 38, 135, 0.15)",
    insetShadow: "inset 0 4px 10px rgba(255,255,255,0.2)",
    glass: {
      bg: "rgba(255,255,255,0.1)",
      border: "1px solid rgba(255,255,255,0.3)",
      backdropFilter: "blur(12px)"
    }
  },
  lofi: {
    background: "#fefdfa",
    text: "#524b45",
    border: "#e0d0c0",
    primary: "#cc9966",
    primaryContrast: "#ffffff",
    inputBg: "#ffffff",
    inputText: "#524b45",
    inputBorder: "#c6b093",
    shadow: "0 2px 6px rgba(0, 0, 0, 0.05)",
    insetShadow: "inset 0 1px 3px rgba(0,0,0,0.03)",
    glass: null
  },
  sunset: {
    background: "#fcf9ff",
    text: "#5a3a80",
    border: "#e8dfff",
    primary: "#a855f7",
    primaryContrast: "#ffffff",
    inputBg: "#ffffff",
    inputText: "#5a3a80",
    inputBorder: "#d8b4fe",
    shadow: "0 4px 10px rgba(168, 85, 247, 0.1)",
    insetShadow: "inset 0 2px 4px rgba(0,0,0,0.02)",
    glass: null
  }
};

// src/component/navbar/SearchBar.tsx
var import_fa = require("react-icons/fa");
var import_jsx_runtime3 = require("react/jsx-runtime");
var SearchBar = ({
  search = false,
  searchPlaceholder,
  searchButton = false,
  onSearch,
  searchstyle,
  searchInputStyle,
  serachButtonStyle,
  Palette: Palette5,
  trigger = "manual"
}) => {
  const currentPalette = Palette5 || defaultPalettes.modernLight;
  const [searchValue, setSearchValue] = (0, import_react2.useState)("");
  const [hover, setHover] = (0, import_react2.useState)(false);
  const [focus, setFocus] = (0, import_react2.useState)(false);
  const handelSearch = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    if (trigger === "live" && onSearch) {
      onSearch(value);
    }
  };
  const BaseSearch = {
    container: {
      display: "flex",
      maxWidth: "450px",
      borderRadius: "30px",
      border: `1px solid ${currentPalette.inputBorder}`,
      overflow: "hidden",
      boxShadow: `
          inset 0 6px 15px rgba(0, 0, 0, 0.15), 
          inset 0 -3px 6px rgba(0, 0, 0, 0.08), 
          0 2px 5px rgba(0, 0, 0, 0.1)         
        `,
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      backgroundColor: currentPalette.inputBg
    },
    containerHover: {
      transform: "scale(1.02)",
      boxShadow: `inset 0 6px 20px ${currentPalette.primary}33, 0 4px 12px ${currentPalette.primary}33`
    },
    input: {
      flexGrow: 1,
      padding: "1px 30px",
      border: "none",
      outline: "none",
      fontSize: "16px",
      backgroundColor: currentPalette.inputBg,
      color: currentPalette.inputText,
      boxShadow: "inset 0 2px 5px rgba(0,0,0,0.08)",
      transition: "all 0.3s ease"
    },
    inputFocusEffect: {
      backgroundColor: currentPalette.inputBg,
      border: "none",
      outline: "none",
      boxShadow: `inset 0 0 5px ${currentPalette.primary}88, inset 0 0 10px ${currentPalette.primary}55`
    },
    button: {
      background: currentPalette.primary,
      color: currentPalette.primaryContrast,
      border: "none",
      padding: "10px 18px",
      minWidth: "80px",
      cursor: "pointer",
      fontSize: "16px",
      //   transition: "all 0.3s ease",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderTopRightRadius: "30px",
      borderBottomRightRadius: "30px",
      boxShadow: `
          inset 0 6px 15px rgba(0, 0, 0, 0.15), 
          inset 0 -3px 6px rgba(0, 0, 0, 0.08), 
          0 2px 5px rgba(0, 0, 0, 0.1)         
        `
    },
    buttonHover: {
      background: `linear-gradient(135deg, ${currentPalette.primary}aa, ${currentPalette.primary}ff)`,
      transform: "translateY(-2px)",
      boxShadow: `inset 0 0 5px ${currentPalette.primary}88, inset 0 0 10px ${currentPalette.primary}55`
    },
    buttonActive: {
      transform: "scale(1.2)"
    },
    icon: {
      marginLeft: "6px",
      fontSize: "18px",
      transition: "transform 0.3s ease"
    },
    iconHover: {
      transform: "rotate(20deg) scale(1.2)"
    }
  };
  const getFinalSearch = (Searchstyle, hover2) => ({
    ...BaseSearch.container,
    ...hover2 ? BaseSearch.containerHover : {},
    ...Searchstyle
  });
  const getFinalSearchInput = (searchInputStyle2, focus2) => ({
    ...BaseSearch.input,
    ...focus2 ? BaseSearch.inputFocusEffect : {},
    ...searchInputStyle2
  });
  const getFinalSearchButton = (searchButtonStyle, hover2) => ({
    ...BaseSearch.button,
    ...hover2 ? BaseSearch.buttonHover : {},
    ...searchButtonStyle
  });
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_jsx_runtime3.Fragment, { children: search && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
    "div",
    {
      style: {
        ...getFinalSearch(searchstyle, hover),
        position: "relative"
      },
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          import_fa.FaSearch,
          {
            style: {
              position: "absolute",
              left: "4px",
              fontSize: "20px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "#9ca3af",
              pointerEvents: "none"
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "input",
          {
            type: "text",
            placeholder: searchPlaceholder || "Search...",
            value: searchValue,
            onChange: handelSearch,
            onKeyDown: (e) => e.key === "Enter" && onSearch?.(searchValue),
            style: getFinalSearchInput(searchInputStyle, focus),
            onFocus: () => setFocus(true),
            onBlur: () => setFocus(false)
          }
        ),
        searchButton && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "button",
          {
            onClick: () => onSearch?.(searchValue),
            style: getFinalSearchButton(serachButtonStyle),
            children: "Search"
          }
        )
      ]
    }
  ) });
};

// src/component/navbar/Logo.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
var Logo = ({
  logo = /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "MyLogo" }),
  logoStyle,
  Palette: Palette5
}) => {
  const currentPalette = Palette5 || defaultPalettes.modernLight;
  const baselogoStyle = {
    fontWeight: "bold",
    fontSize: "1.25rem",
    color: currentPalette.text
  };
  const getFinalLogoStyle = (logoStyle2) => ({
    ...baselogoStyle,
    ...logoStyle2
  });
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { style: getFinalLogoStyle(logoStyle), children: logo });
};

// src/component/navbar/Links.tsx
var import_react3 = require("react");
var import_jsx_runtime5 = require("react/jsx-runtime");
var Links = ({
  links = [],
  linksContainerStyle,
  IndividuallinksStyle,
  Palette: Palette5
}) => {
  const currentPalette = Palette5 || defaultPalettes.modernLight;
  const [hover, setHover] = (0, import_react3.useState)(false);
  const linksContainer = {
    display: "flex",
    gap: "1rem "
  };
  const Individuallinks = {
    textDecoration: "none",
    color: currentPalette.text,
    fontSize: "0.95rem",
    transition: "color 0.2s"
  };
  const getFinalLinksStyle = (linksContainerStyle2) => ({
    ...linksContainer,
    ...linksContainerStyle2
  });
  const getFinalLinkStyle = (IndividuallinksStyle2) => ({
    ...Individuallinks,
    ...IndividuallinksStyle2
  });
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: getFinalLinksStyle(linksContainerStyle), children: links.map((link, i) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    "a",
    {
      href: link.href,
      style: { ...getFinalLinkStyle(IndividuallinksStyle), color: hover ? currentPalette.primary : currentPalette.text },
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      children: link.label
    },
    i
  )) });
};

// src/component/navbar/Profile.tsx
var import_react4 = __toESM(require("react"), 1);
var import_jsx_runtime6 = require("react/jsx-runtime");
var Profile = ({
  profileIcon = /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
    "img",
    {
      src: "https://via.placeholder.com/40",
      alt: "profile",
      style: { width: "40px", height: "40px", borderRadius: "50%" }
    }
  ),
  profileStyle,
  onClick,
  Palette: Palette5
}) => {
  const currentPalette = Palette5 || defaultPalettes.modernLight;
  const baseProfileStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    overflow: "hidden",
    cursor: "pointer",
    border: `2px solid ${currentPalette.primary}`,
    boxShadow: " inset 0 2px 6px rgba(0,0,0,0.2)",
    transition: "transform 0.2s, box-shadow 0.2s",
    backgroundColor: currentPalette.background,
    ...profileStyle
  };
  let iconElement = profileIcon;
  if (import_react4.default.isValidElement(profileIcon)) {
    const element = profileIcon;
    iconElement = import_react4.default.cloneElement(element, {
      style: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        ...element.props.style || {}
      }
    });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
    "div",
    {
      style: baseProfileStyle,
      onClick,
      onMouseEnter: (e) => Object.assign(e.currentTarget.style, {
        transform: "scale(1.1)",
        boxShadow: "inset 0 4px 12px rgba(0,0,0,0.3)"
      }),
      onMouseLeave: (e) => Object.assign(e.currentTarget.style, baseProfileStyle),
      children: iconElement
    }
  );
};

// src/component/navbar/Navbar.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
var Navbar = ({
  logo = /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "MyLogo" }),
  variant = "light",
  links = [],
  sticky = false,
  searchstyle,
  style,
  logoStyle,
  linksContainerStyle,
  IndividuallinksStyle,
  trigger,
  profileIcon,
  profileStyle,
  profileOnClick,
  children,
  onSearch
  //   className,
  //   linksContainerClassname,
  //   IndividuallinksClassname,
  //   logoClassname,
}) => {
  const palette = defaultPalettes[variant] || defaultPalettes.modernLight;
  const navbarStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: palette.glass ? palette.glass.bg : palette.background,
    border: palette.glass ? palette.glass.border : `1px solid ${palette.border}`,
    backdropFilter: palette.glass?.backdropFilter,
    padding: "0.75rem 1.5rem",
    borderBottom: `1px solid ${palette.border}`,
    fontFamily: "Arial, sans-serif",
    position: sticky ? "sticky" : "relative",
    top: sticky ? 0 : void 0,
    zIndex: sticky ? 50 : void 0
  };
  const getFinalNavbarStyle = (style2) => ({
    ...navbarStyle,
    ...style2
  });
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("nav", { style: getFinalNavbarStyle(style), children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Logo, { logo, logoStyle, Palette: palette }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      SearchBar,
      {
        search: true,
        searchPlaceholder: "Search something...",
        searchButton: true,
        trigger,
        onSearch,
        searchstyle,
        Palette: palette
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      Links,
      {
        links,
        linksContainerStyle,
        IndividuallinksStyle,
        Palette: palette
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Profile, { profileIcon, onClick: profileOnClick, profileStyle, Palette: palette }),
    children
  ] });
};

// src/component/card/Card.tsx
var import_react5 = __toESM(require("react"), 1);

// src/component/card/Palettes.ts
var defaultPalettes2 = {
  default: {
    cardBg: "#fff",
    cardHoverBg: "#f0f0f0",
    titleColor: "#111",
    descriptionColor: "#555",
    buttonBg: "#007bff",
    buttonHoverBg: "#0056b3",
    buttonTextColor: "#fff",
    cardTransform: "scale(1.03)",
    cardTransition: "all 0.3s ease",
    shadowHover: "0 12px 24px rgba(0,0,0,0.2)",
    imageTransform: "scale(1.05)",
    imageTransition: "all 0.3s ease",
    buttonTransform: "translateY(-2px)",
    buttonTransition: "all 0.2s ease"
  },
  violet: {
    cardBg: "#f3e8ff",
    cardHoverBg: "#e9d5ff",
    titleColor: "#6b21a8",
    descriptionColor: "#4c1d95",
    buttonBg: "#8b5cf6",
    buttonHoverBg: "#7c3aed",
    buttonTextColor: "#fff",
    gradientBg: "linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%)",
    cardTransform: "scale(1.02) translateY(-10px)",
    cardTransition: "all 0.35s ease",
    shadowHover: "0 14px 28px rgba(107,33,168,0.3)",
    imageTransform: "scale(1.04)",
    imageTransition: "all 0.35s ease",
    buttonTransform: "translateY(-3px)",
    buttonTransition: "all 0.25s ease"
  },
  light: {
    cardBg: "#f9f9f9",
    cardHoverBg: "#e5e5e5",
    titleColor: "#111",
    descriptionColor: "#333",
    buttonBg: "#6c757d",
    buttonHoverBg: "#5a6268",
    buttonTextColor: "#fff",
    cardTransform: "scale(1.02)",
    cardTransition: "all 0.3s ease",
    shadowHover: "0 10px 20px rgba(0,0,0,0.15)",
    imageTransform: "scale(1.03)",
    imageTransition: "all 0.3s ease",
    buttonTransform: "translateY(-1px)",
    buttonTransition: "all 0.2s ease"
  },
  dark: {
    cardBg: "#1f2937",
    cardHoverBg: "#374151",
    titleColor: "#f9fafb",
    descriptionColor: "#d1d5db",
    buttonBg: "#3b82f6",
    buttonHoverBg: "#2563eb",
    buttonTextColor: "#fff",
    gradientBg: "linear-gradient(135deg, #1f2937 0%, #374151 100%)",
    cardTransform: "scale(1.03)",
    cardTransition: "all 0.3s ease",
    shadowHover: "0 12px 24px rgba(0,0,0,0.25)",
    imageTransform: "scale(1.05)",
    imageTransition: "all 0.3s ease",
    buttonTransform: "translateY(-2px)",
    buttonTransition: "all 0.2s ease"
  },
  sunset: {
    cardBg: "#ffedd5",
    cardHoverBg: "#fed7aa",
    titleColor: "#b45309",
    descriptionColor: "#78350f",
    buttonBg: "#f97316",
    buttonHoverBg: "#ea580c",
    buttonTextColor: "#fff",
    gradientBg: "linear-gradient(135deg, #ffedd5 0%, #fed7aa 100%)",
    cardTransform: "scale(1.04) rotate(1deg)",
    cardTransition: "all 0.35s ease",
    shadowHover: "0 14px 28px rgba(249,115,22,0.3)",
    imageTransform: "scale(1.08)",
    imageTransition: "all 0.35s ease",
    buttonTransform: "translateY(-3px)",
    buttonTransition: "all 0.25s ease"
  }
};

// src/component/card/Card.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
var Card = ({
  image,
  variant = "dark",
  title,
  description,
  buttonText,
  onClick,
  style,
  imageStyle,
  titleStyle,
  descriptionStyle,
  buttonStyle
}) => {
  const [hover, setHover] = (0, import_react5.useState)(false);
  const Currentpalette = defaultPalettes2[variant.toLowerCase()] || defaultPalettes2.sunset;
  const baseCardStyle = {
    width: "300px",
    height: "400px",
    borderRadius: "12px",
    padding: "16px",
    background: hover ? Currentpalette.cardHoverBg || Currentpalette.cardBg : Currentpalette.cardBg,
    backgroundImage: Currentpalette.gradientBg,
    boxShadow: hover ? Currentpalette.shadowHover || "0 12px 24px rgba(0,0,0,0.2)" : "0 4px 8px rgba(0,0,0,0.1)",
    transform: hover ? Currentpalette.cardTransform || "scale(1.03)" : "scale(1)",
    transition: Currentpalette.cardTransition || "all 0.3s ease",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    cursor: "pointer",
    ...style
  };
  const baseImageStyle = {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "10px",
    transform: hover ? Currentpalette.imageTransform || "scale(1.05)" : "scale(1)",
    transition: Currentpalette.imageTransition || "all 0.3s ease",
    ...imageStyle
  };
  const baseTitleStyle = {
    alignItems: "center",
    display: "flex",
    justifyContent: "center",
    fontSize: "20px",
    fontWeight: 600,
    margin: 0,
    color: Currentpalette.titleColor,
    transition: "color 0.3s ease",
    ...titleStyle
  };
  const baseDescriptionStyle = {
    fontSize: "14px",
    alignItems: "center",
    display: "flex",
    justifyContent: "center",
    color: Currentpalette.descriptionColor,
    flexGrow: 1,
    lineHeight: "1.5",
    // spacing between lines
    wordWrap: "break-word",
    // long words wrap ho jayein
    overflowWrap: "anywhere",
    // text overflow na kare
    textAlign: "center",
    margin: 0,
    ...descriptionStyle
  };
  const baseButtonStyle = {
    padding: "5px 10px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: Currentpalette.buttonBg,
    color: Currentpalette.buttonTextColor,
    cursor: "pointer",
    fontWeight: 500,
    transform: hover ? Currentpalette.buttonTransform : "translateY(0)",
    transition: Currentpalette.buttonTransition,
    ...buttonStyle
  };
  let imageElement = null;
  if (image) {
    if (typeof image === "string") {
      imageElement = /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("img", { src: image, alt: "card", style: baseImageStyle });
    } else if (import_react5.default.isValidElement(image)) {
      const element = image;
      imageElement = import_react5.default.cloneElement(element, {
        style: { ...element.props.style || {}, ...imageStyle }
      });
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
    "div",
    {
      style: baseCardStyle,
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      children: [
        imageElement,
        title && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { style: baseTitleStyle, children: title }),
        description && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { style: baseDescriptionStyle, children: description }),
        buttonText && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { style: baseButtonStyle, onClick, children: buttonText })
      ]
    }
  );
};

// src/component/card/ImageCard.tsx
var import_react6 = require("react");
var import_jsx_runtime9 = require("react/jsx-runtime");
var ImageCard = ({
  image,
  variant = "light",
  title,
  description,
  buttonText,
  onButtonClick,
  style,
  imageStyle,
  titleStyle,
  descriptionStyle,
  buttonStyle
}) => {
  const [hover, setHover] = (0, import_react6.useState)(false);
  const palette = defaultPalettes2[variant] || defaultPalettes2.light;
  const baseCardStyle = {
    width: "300px",
    borderRadius: "12px",
    overflow: "hidden",
    background: hover ? palette.cardHoverBg : palette.cardBg,
    boxShadow: hover ? palette.shadowHover || "0 8px 16px rgba(0,0,0,0.2)" : "0 4px 8px rgba(0,0,0,0.1)",
    transform: hover ? palette.cardTransform || "scale(1.03)" : "scale(1)",
    transition: palette.cardTransition || "all 0.3s ease",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    ...style
  };
  const baseImageStyle = {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    ...imageStyle
  };
  const baseTitleStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "18px",
    fontWeight: 600,
    lineHeight: "1.5",
    // spacing between lines
    wordWrap: "break-word",
    // long words wrap ho jayein
    overflowWrap: "anywhere",
    // text overflow na kare
    textAlign: "center",
    margin: "12px 16px 8px",
    color: palette.titleColor,
    ...titleStyle
  };
  const baseDescriptionStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "14px",
    color: palette.descriptionColor,
    lineHeight: "1.5",
    // spacing between lines
    wordWrap: "break-word",
    // long words wrap ho jayein
    overflowWrap: "anywhere",
    // text overflow na kare
    textAlign: "center",
    margin: "0 16px 12px",
    flexGrow: 1,
    ...descriptionStyle
  };
  const baseButtonStyle = {
    margin: "0 16px 16px",
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: palette.buttonBg,
    color: palette.buttonTextColor,
    cursor: "pointer",
    fontWeight: 500,
    transition: palette.buttonTransition || "all 0.2s ease",
    ...buttonStyle
  };
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
    "div",
    {
      style: baseCardStyle,
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("img", { src: image, alt: "card", style: baseImageStyle }),
        title && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { style: baseTitleStyle, children: title }),
        description && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { style: baseDescriptionStyle, children: description }),
        buttonText && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { style: baseButtonStyle, onClick: onButtonClick, children: buttonText })
      ]
    }
  );
};

// src/component/card/CtaCard.tsx
var import_react7 = require("react");
var import_jsx_runtime10 = require("react/jsx-runtime");
var CtaCard = ({
  variant = "light",
  title,
  description,
  buttonText,
  onClick,
  style,
  titleStyle,
  descriptionStyle,
  buttonStyle
}) => {
  const [hover, setHover] = (0, import_react7.useState)(false);
  const palette = defaultPalettes2[variant] || defaultPalettes2.light;
  const baseCardStyle = {
    width: "280px",
    height: "200px",
    borderRadius: "12px",
    padding: "20px",
    background: hover ? palette.cardHoverBg : palette.cardBg,
    backgroundImage: palette.gradientBg,
    boxShadow: hover ? palette.shadowHover || "0 12px 24px rgba(0,0,0,0.2)" : "0 4px 8px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    gap: "12px",
    cursor: "pointer",
    transition: palette.cardTransition || "all 0.3s ease",
    transform: hover ? palette.cardTransform : "scale(1)",
    ...style
  };
  const baseTitleStyle = {
    fontSize: "18px",
    fontWeight: 600,
    margin: 0,
    color: palette.titleColor,
    ...titleStyle
  };
  const baseDescriptionStyle = {
    fontSize: "14px",
    color: palette.descriptionColor,
    margin: 0,
    ...descriptionStyle
  };
  const baseButtonStyle = {
    padding: "12px 24px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: palette.buttonBg,
    color: palette.buttonTextColor,
    fontSize: "16px",
    fontWeight: 600,
    cursor: "pointer",
    transition: palette.buttonTransition || "all 0.3s ease",
    transform: hover ? palette.buttonTransform : "translateY(0)",
    ...buttonStyle
  };
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
    "div",
    {
      style: baseCardStyle,
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      children: [
        title && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { style: baseTitleStyle, children: title }),
        description && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { style: baseDescriptionStyle, children: description }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { style: baseButtonStyle, onClick, children: buttonText })
      ]
    }
  );
};

// src/component/card/ProfileCard.tsx
var import_react8 = require("react");
var import_jsx_runtime11 = require("react/jsx-runtime");
var ProfileCard = ({
  variant = "light",
  name,
  role,
  bio,
  onFollow,
  onMessage,
  image,
  style,
  imageStyle,
  nameStyle,
  roleStyle,
  bioStyle,
  buttonStyle
}) => {
  const [hover, setHover] = (0, import_react8.useState)(false);
  const palette = defaultPalettes2[variant] || defaultPalettes2.light;
  const baseCardStyle = {
    width: "280px",
    minHeight: "300px",
    height: "400px",
    borderRadius: "14px",
    padding: "20px",
    background: hover ? palette.cardHoverBg : palette.cardBg,
    backgroundImage: palette.gradientBg,
    boxShadow: hover ? palette.shadowHover || "0 12px 24px rgba(0,0,0,0.2)" : "0 4px 8px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    gap: "5px",
    cursor: "pointer",
    transition: palette.cardTransition || "all 0.3s ease",
    transform: hover ? palette.cardTransform : "scale(1)",
    ...style
  };
  const baseImageStyle = {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "10px",
    border: `3px solid ${palette.buttonBg}`,
    transition: palette.imageTransition,
    transform: hover ? palette.imageTransform : "scale(1)",
    ...imageStyle
  };
  const baseNameStyle = {
    fontSize: "18px",
    fontWeight: 600,
    margin: "6px 0 2px 0",
    color: palette.titleColor,
    ...nameStyle
  };
  const baseRoleStyle = {
    fontSize: "14px",
    fontWeight: 500,
    color: palette.descriptionColor,
    marginBottom: "6px",
    ...roleStyle
  };
  const baseBioStyle = {
    fontSize: "13px",
    lineHeight: "1.4",
    color: palette.descriptionColor,
    marginBottom: "12px",
    ...bioStyle
  };
  const baseButtonStyle = {
    padding: "8px 16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: palette.buttonBg,
    color: palette.buttonTextColor,
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    transition: palette.buttonTransition || "all 0.3s ease",
    transform: hover ? palette.buttonTransform : "translateY(0)",
    ...buttonStyle
  };
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
    "div",
    {
      style: baseCardStyle,
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("img", { src: image, alt: name, style: baseImageStyle }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h3", { style: baseNameStyle, children: name }),
        role && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { style: baseRoleStyle, children: role }),
        bio && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { style: baseBioStyle, children: bio }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { style: { display: "flex", gap: "10px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { style: baseButtonStyle, onClick: onFollow, children: "Follow" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { style: baseButtonStyle, onClick: onMessage, children: "Message" })
        ] })
      ]
    }
  );
};

// src/component/card/ProductCard.tsx
var import_react9 = require("react");
var import_jsx_runtime12 = require("react/jsx-runtime");
var ProductCard = ({
  variant = "light",
  title,
  description,
  price,
  rating,
  image,
  onAddToCart,
  onBuyNow,
  style,
  imageStyle,
  titleStyle,
  descriptionStyle,
  priceStyle,
  ratingStyle,
  buttonStyle
}) => {
  const [hover, setHover] = (0, import_react9.useState)(false);
  const palette = defaultPalettes2[variant] || defaultPalettes2.light;
  const baseCardStyle = {
    width: "280px",
    minHeight: "400px",
    height: "450px",
    borderRadius: "14px",
    padding: "20px",
    background: hover ? palette.cardHoverBg : palette.cardBg,
    backgroundImage: palette.gradientBg,
    boxShadow: hover ? palette.shadowHover || "0 12px 24px rgba(0,0,0,0.2)" : "0 4px 8px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "flex-start",
    textAlign: "center",
    gap: "8px",
    cursor: "pointer",
    transition: palette.cardTransition || "all 0.3s ease",
    transform: hover ? palette.cardTransform : "scale(1)",
    ...style
  };
  const baseImageStyle = {
    width: "100%",
    height: "180px",
    borderRadius: "10px",
    objectFit: "cover",
    marginBottom: "10px",
    transition: palette.imageTransition,
    transform: hover ? palette.imageTransform : "scale(1)",
    ...imageStyle
  };
  const baseTitleStyle = {
    fontSize: "18px",
    fontWeight: 600,
    color: palette.titleColor,
    marginBottom: "4px",
    ...titleStyle
  };
  const baseDescriptionStyle = {
    fontSize: "13px",
    lineHeight: "1.4",
    color: palette.descriptionColor,
    marginBottom: "6px",
    ...descriptionStyle
  };
  const basePriceStyle = {
    fontSize: "16px",
    fontWeight: 700,
    color: palette.buttonBg,
    marginBottom: "6px",
    ...priceStyle
  };
  const baseRatingStyle = {
    fontSize: "14px",
    color: "#FFD700",
    // gold stars
    marginBottom: "12px",
    ...ratingStyle
  };
  const baseButtonStyle = {
    padding: "8px 16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: palette.buttonBg,
    color: palette.buttonTextColor,
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    transition: palette.buttonTransition || "all 0.3s ease",
    transform: hover ? palette.buttonTransform : "translateY(0)",
    ...buttonStyle
  };
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
    "div",
    {
      style: baseCardStyle,
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("img", { src: image, alt: title, style: baseImageStyle }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h3", { style: baseTitleStyle, children: title }),
        description && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { style: baseDescriptionStyle, children: description }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { style: basePriceStyle, children: [
          "$",
          price
        ] }),
        rating !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { style: baseRatingStyle, children: "\u2605".repeat(Math.round(rating)) + "\u2606".repeat(5 - Math.round(rating)) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { style: { display: "flex", gap: "10px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { style: baseButtonStyle, onClick: onAddToCart, children: "Add to Cart" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { style: baseButtonStyle, onClick: onBuyNow, children: "Buy Now" })
        ] })
      ]
    }
  );
};

// src/component/card/TestimonialCard.tsx
var import_react10 = require("react");
var import_jsx_runtime13 = require("react/jsx-runtime");
var TestimonialCard = ({
  variant = "light",
  name,
  role,
  testimonial,
  rating,
  image,
  style,
  imageStyle,
  nameStyle,
  roleStyle,
  testimonialStyle,
  ratingStyle
}) => {
  const [hover, setHover] = (0, import_react10.useState)(false);
  const palette = defaultPalettes2[variant] || defaultPalettes2.light;
  const baseCardStyle = {
    width: "300px",
    minHeight: "250px",
    height: "350px",
    borderRadius: "16px",
    padding: "20px",
    background: hover ? palette.cardHoverBg : palette.cardBg,
    backgroundImage: palette.gradientBg,
    boxShadow: hover ? palette.shadowHover || "0 12px 24px rgba(0,0,0,0.2)" : "0 4px 8px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    gap: "10px",
    cursor: "pointer",
    transition: palette.cardTransition || "all 0.3s ease",
    transform: hover ? palette.cardTransform : "scale(1)",
    ...style
  };
  const baseImageStyle = {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    objectFit: "cover",
    border: `2px solid ${palette.buttonBg}`,
    transition: palette.imageTransition,
    transform: hover ? palette.imageTransform : "scale(1)",
    ...imageStyle
  };
  const baseNameStyle = {
    fontSize: "16px",
    fontWeight: 600,
    color: palette.titleColor,
    ...nameStyle
  };
  const baseRoleStyle = {
    fontSize: "13px",
    fontWeight: 500,
    color: palette.descriptionColor,
    marginBottom: "8px",
    ...roleStyle
  };
  const baseTestimonialStyle = {
    fontSize: "14px",
    lineHeight: 1.5,
    color: palette.descriptionColor,
    fontStyle: "italic",
    marginBottom: "8px",
    ...testimonialStyle
  };
  const baseRatingStyle = {
    fontSize: "14px",
    color: "#FFD700",
    // gold stars
    ...ratingStyle
  };
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
    "div",
    {
      style: baseCardStyle,
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("img", { src: image, alt: name, style: baseImageStyle }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h4", { style: baseNameStyle, children: name }),
        role && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { style: baseRoleStyle, children: role }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { style: baseTestimonialStyle, children: [
          '"',
          testimonial,
          '"'
        ] }),
        rating !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { style: baseRatingStyle, children: "\u2605".repeat(Math.round(rating)) + "\u2606".repeat(5 - Math.round(rating)) })
      ]
    }
  );
};

// src/component/icons/HomeIcon.tsx
var import_jsx_runtime14 = require("react/jsx-runtime");
var HomeIcon = (props) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
  "svg",
  {
    viewBox: "0 0 24 24",
    fill: "currentColor",
    width: "24",
    height: "24",
    ...props,
    children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("path", { d: "M3 9.5L12 3l9 6.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V9.5z" })
  }
);
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Button,
  Card,
  CtaCard,
  HomeIcon,
  ImageCard,
  Navbar,
  ProductCard,
  ProfileCard,
  TestimonialCard,
  ToggleButton
});
//# sourceMappingURL=index.cjs.map