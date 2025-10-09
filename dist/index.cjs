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
  AddIcon: () => AddIcon,
  AlertBellIcon: () => AlertBellIcon,
  BackIcon: () => BackIcon,
  BellIcon: () => BellIcon,
  BookmarkIcon: () => BookmarkIcon,
  Button: () => Button,
  CalendarIcon: () => CalendarIcon,
  CallIcon: () => CallIcon,
  Card: () => Card,
  CartIcon: () => CartIcon,
  ChatIcon: () => ChatIcon,
  CheckIcon: () => CheckIcon,
  ClockIcon: () => ClockIcon,
  CloseIcon: () => CloseIcon,
  CommentIcon: () => CommentIcon,
  CreditCardIcon: () => CreditCardIcon,
  CrossIcon: () => CrossIcon,
  CtaCard: () => CtaCard,
  DeleteIcon: () => DeleteIcon,
  DownloadIcon: () => DownloadIcon,
  DownwardIcon: () => DownwardIcon,
  EditIcon: () => EditIcon,
  EmailIcon: () => EmailIcon,
  ErrorIcon: () => ErrorIcon,
  FileIcon: () => FileIcon,
  FilterIcon: () => FilterIcon,
  FlagIcon: () => FlagIcon,
  FolderIcon: () => FolderIcon,
  ForwardIcon: () => ForwardIcon,
  GiftIcon: () => GiftIcon,
  GlobeIcon: () => GlobeIcon,
  HeartIcon: () => HeartIcon,
  HomeIcon: () => HomeIcon,
  ImageCard: () => ImageCard,
  ImageIcon: () => ImageIcon,
  InfoIcon: () => InfoIcon,
  LikeIcon: () => LikeIcon,
  LinkIcon: () => LinkIcon,
  Loader: () => Loader,
  LocationIcon: () => LocationIcon,
  LockIcon: () => LockIcon,
  LoginIcon: () => LoginIcon,
  LogoutIcon: () => LogoutIcon,
  MailIcon: () => MailIcon,
  MapIcon: () => MapIcon,
  MenuDotsIcon: () => MenuDotsIcon,
  MenuIcon: () => MenuIcon,
  MessageIcon: () => MessageIcon,
  MoreIcon: () => MoreIcon,
  MusicIcon: () => MusicIcon,
  MuteBellIcon: () => MuteBellIcon,
  Navbar: () => Navbar,
  NotificationIcon: () => NotificationIcon,
  OptionsIcon: () => OptionsIcon,
  PauseIcon: () => PauseIcon,
  PhoneIcon: () => PhoneIcon,
  PinIcon: () => PinIcon,
  PlayIcon: () => PlayIcon,
  PriceTagIcon: () => PriceTagIcon,
  PrintIcon: () => PrintIcon,
  ProductCard: () => ProductCard,
  ProfileCard: () => ProfileCard,
  ProfileIcon: () => ProfileIcon,
  RatingStarIcon: () => RatingStarIcon,
  RefreshIcon: () => RefreshIcon,
  RemoveIcon: () => RemoveIcon,
  SaveIcon: () => SaveIcon,
  SearchIcon: () => SearchIcon,
  SettingsIcon: () => SettingsIcon,
  ShareIcon: () => ShareIcon,
  Shopping: () => Shopping,
  ShoppingBagIcon: () => ShoppingBagIcon,
  StarIcon: () => StarIcon,
  StopIcon: () => StopIcon,
  TestimonialCard: () => TestimonialCard,
  TickIcon: () => TickIcon,
  ToggleButton: () => ToggleButton,
  UnlikeIcon: () => UnlikeIcon,
  UnlinkIcon: () => UnlinkIcon,
  UnlockIcon: () => UnlockIcon,
  UploadIcon: () => UploadIcon,
  UpwardIcon: () => UpwardIcon,
  UserIcon: () => UserIcon,
  UsersIcon: () => UsersIcon,
  VideoIcon: () => VideoIcon,
  WarningIcon: () => WarningIcon,
  WishlistIcon: () => WishlistIcon,
  WorldIcon: () => WorldIcon,
  ZoomInIcon: () => ZoomInIcon,
  ZoomOutIcon: () => ZoomOutIcon,
  createIcon: () => createIcon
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
  buttonStyle,
  addToCartIcon,
  buyNowIcon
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
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("button", { style: baseButtonStyle, onClick: onAddToCart, children: [
            "Add to Cart ",
            addToCartIcon
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("button", { style: baseButtonStyle, onClick: onBuyNow, children: [
            "Buy Now ",
            buyNowIcon
          ] })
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

// src/component/icons/Icons.tsx
var import_jsx_runtime14 = require("react/jsx-runtime");
var createIcon = (path, viewBox = "0 0 24 24") => {
  const Icon = (props) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox,
      fill: "currentColor",
      width: "24",
      ...props,
      children: path.map((d, index) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("path", { d }, index))
    }
  );
  return Icon;
};
var AddIcon = createIcon([
  "M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z"
]);
var RemoveIcon = createIcon([
  "M4.25 12a.75.75 0 0 1 .75-.75h14a.75.75 0 0 1 0 1.5H5a.75.75 0 0 1-.75-.75Z"
]);
var EditIcon = createIcon([
  "M4 16.25V20h3.75l11.06-11.06-3.75-3.75L4 16.25zM21.41 6.34a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
]);
var DeleteIcon = createIcon([
  "M6 7.5v10.5c0 .414.336.75.75.75h10.5a.75.75 0 0 0 .75-.75V7.5H6zm2.25-3a.75.75 0 0 1 .75-.75h5.25a.75.75 0 0 1 .75.75v.75H8.25v-.75z"
]);
var SaveIcon = createIcon([
  "M17 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7l-4-4zM12 19a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"
]);
var UploadIcon = createIcon([
  "M11.47 2.47a.75.75 0 0 1 1.06 0l4.5 4.5a.75.75 0 0 1-1.06 1.06l-3.22-3.22V16.5a.75.75 0 0 1-1.5 0V4.81L8.03 8.03a.75.75 0 0 1-1.06-1.06l4.5-4.5ZM3 15.75a.75.75 0 0 1 .75.75v2.25a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5V16.5a.75.75 0 0 1 1.5 0v2.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V16.5a.75.75 0 0 1 .75-.75Z"
]);
var DownloadIcon = createIcon([
  "M12 2.25a.75.75 0 0 1 .75.75v11.69l3.22-3.22a.75.75 0 1 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 1 1 1.06-1.06l3.22 3.22V3a.75.75 0 0 1 .75-.75Zm-9 13.5a.75.75 0 0 1 .75.75v2.25a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5V16.5a.75.75 0 0 1 1.5 0v2.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V16.5a.75.75 0 0 1 .75-.75Z"
]);
var RefreshIcon = createIcon([
  "M12 3a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7v3l4-4-4-4v3z"
]);
var HomeIcon = createIcon([
  "M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689ZM12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z"
]);
var MenuIcon = createIcon([
  "M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z"
]);
var CloseIcon = createIcon([
  "M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z"
]);
var BackIcon = createIcon([
  "M14 8a.75.75 0 0 1-.75.75H4.56l1.22 1.22a.75.75 0 1 1-1.06 1.06l-2.5-2.5a.75.75 0 0 1 0-1.06l2.5-2.5a.75.75 0 0 1 1.06 1.06L4.56 7.25h8.69A.75.75 0 0 1 14 8Z"
]);
var ForwardIcon = createIcon([
  "M2 8c0 .414.336.75.75.75h8.69l-1.22 1.22a.75.75 0 1 0 1.06 1.06l2.5-2.5a.75.75 0 0 0 0-1.06l-2.5-2.5a.75.75 0 1 0-1.06 1.06l1.22 1.22H2.75A.75.75 0 0 0 2 8Z"
]);
var UpwardIcon = createIcon([
  "M8 14a.75.75 0 0 0 .75-.75V4.56l1.22 1.22a.75.75 0 1 0 1.06-1.06l-2.5-2.5a.75.75 0 0 0-1.06 0l-2.5 2.5a.75.75 0 0 0 1.06 1.06l1.22-1.22v8.69c0 .414.336.75.75.75Z"
]);
var DownwardIcon = createIcon([
  "M8 2a.75.75 0 0 1 .75.75v8.69l1.22-1.22a.75.75 0 1 1 1.06 1.06l-2.5 2.5a.75.75 0 0 1-1.06 0l-2.5-2.5a.75.75 0 1 1 1.06-1.06l1.22 1.22V2.75A.75.75 0 0 1 8 2Z"
]);
var MoreIcon = createIcon([
  "M2 8a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM6.5 8a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM12.5 6.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z"
]);
var SettingsIcon = createIcon([
  "M6.455 1.45A.5.5 0 0 1 6.952 1h2.096a.5.5 0 0 1 .497.45l.186 1.858a4.996 4.996 0 0 1 1.466.848l1.703-.769a.5.5 0 0 1 .639.206l1.047 1.814a.5.5 0 0 1-.14.656l-1.517 1.09a5.026 5.026 0 0 1 0 1.694l1.516 1.09a.5.5 0 0 1 .141.656l-1.047 1.814a.5.5 0 0 1-.639.206l-1.703-.768c-.433.36-.928.649-1.466.847l-.186 1.858a.5.5 0 0 1-.497.45H6.952a.5.5 0 0 1-.497-.45l-.186-1.858a4.993 4.993 0 0 1-1.466-.848l-1.703.769a.5.5 0 0 1-.639-.206l-1.047-1.814a.5.5 0 0 1 .14-.656l1.517-1.09a5.033 5.033 0 0 1 0-1.694l-1.516-1.09a.5.5 0 0 1-.141-.656L2.46 3.593a.5.5 0 0 1 .639-.206l1.703.769c.433-.36.928-.65 1.466-.848l.186-1.858Zm-.177 7.567-.022-.037a2 2 0 0 1 3.466-1.997l.022.037a2 2 0 0 1-3.466 1.997Z"
]);
var UserIcon = createIcon([
  "M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z"
]);
var UsersIcon = createIcon([
  "M8.25 6.75a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM15.75 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM2.25 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM6.31 15.117A6.745 6.745 0 0 1 12 12a6.745 6.745 0 0 1 6.709 7.498.75.75 0 0 1-.372.568A12.696 12.696 0 0 1 12 21.75c-2.305 0-4.47-.612-6.337-1.684a.75.75 0 0 1-.372-.568 6.787 6.787 0 0 1 1.019-4.38ZM5.082 14.254a8.287 8.287 0 0 0-1.308 5.135 9.687 9.687 0 0 1-1.764-.44l-.115-.04a.563.563 0 0 1-.373-.487l-.01-.121a3.75 3.75 0 0 1 3.57-4.047ZM20.226 19.389a8.287 8.287 0 0 0-1.308-5.135 3.75 3.75 0 0 1 3.57 4.047l-.01.121a.563.563 0 0 1-.373.486l-.115.04c-.567.2-1.156.349-1.764.441Z"
]);
var ProfileIcon = createIcon([
  "M15 8A7 7 0 1 1 1 8a7 7 0 0 1 14 0Zm-5-2a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM8 9c-1.825 0-3.422.977-4.295 2.437A5.49 5.49 0 0 0 8 13.5a5.49 5.49 0 0 0 4.294-2.063A4.997 4.997 0 0 0 8 9Z"
]);
var LogoutIcon = createIcon([
  "M7.5 3.75A1.5 1.5 0 0 0 6 5.25v13.5a1.5 1.5 0 0 0 1.5 1.5h6a1.5 1.5 0 0 0 1.5-1.5V15a.75.75 0 0 1 1.5 0v3.75a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3V5.25a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3V9A.75.75 0 0 1 15 9V5.25a1.5 1.5 0 0 0-1.5-1.5h-6Zm5.03 4.72a.75.75 0 0 1 0 1.06l-1.72 1.72h10.94a.75.75 0 0 1 0 1.5H10.81l1.72 1.72a.75.75 0 1 1-1.06 1.06l-3-3a.75.75 0 0 1 0-1.06l3-3a.75.75 0 0 1 1.06 0Z"
]);
var LoginIcon = createIcon([
  "M16.5 3.75a1.5 1.5 0 0 1 1.5 1.5v13.5a1.5 1.5 0 0 1-1.5 1.5h-6a1.5 1.5 0 0 1-1.5-1.5V15a.75.75 0 0 0-1.5 0v3.75a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V5.25a3 3 0 0 0-3-3h-6a3 3 0 0 0-3 3V9A.75.75 0 1 0 9 9V5.25a1.5 1.5 0 0 1 1.5-1.5h6Zm-5.03 4.72a.75.75 0 0 0 0 1.06l1.72 1.72H2.25a.75.75 0 0 0 0 1.5h10.94l-1.72 1.72a.75.75 0 1 0 1.06 1.06l3-3a.75.75 0 0 0 0-1.06l-3-3a.75.75 0 0 0-1.06 0Z"
]);
var SearchIcon = createIcon([
  "M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z"
]);
var ImageIcon = createIcon([
  "M1.5 6a2.25 2.25 0 0 1 2.25-2.25h16.5A2.25 2.25 0 0 1 22.5 6v12a2.25 2.25 0 0 1-2.25 2.25H3.75A2.25 2.25 0 0 1 1.5 18V6ZM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0 0 21 18v-1.94l-2.69-2.689a1.5 1.5 0 0 0-2.12 0l-.88.879.97.97a.75.75 0 1 1-1.06 1.06l-5.16-5.159a1.5 1.5 0 0 0-2.12 0L3 16.061Zm10.125-7.81a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Z"
]);
var VideoIcon = createIcon([
  "M4.5 4.5a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h8.25a3 3 0 0 0 3-3v-9a3 3 0 0 0-3-3H4.5ZM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.06v11.38c0 1.336-1.616 2.005-2.56 1.06Z"
]);
var PlayIcon = createIcon([
  "M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z"
]);
var PauseIcon = createIcon([
  "M6.75 5.25a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V5.25Zm7.5 0A.75.75 0 0 1 15 4.5h1.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75-.75V5.25Z"
]);
var StopIcon = createIcon([
  "M4.5 7.5a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3v-9Z"
]);
var MusicIcon = createIcon([
  "M19.952 1.651a.75.75 0 0 1 .298.599V16.303a3 3 0 0 1-2.176 2.884l-1.32.377a2.553 2.553 0 1 1-1.403-4.909l2.311-.66a1.5 1.5 0 0 0 1.088-1.442V6.994l-9 2.572v9.737a3 3 0 0 1-2.176 2.884l-1.32.377a2.553 2.553 0 1 1-1.402-4.909l2.31-.66a1.5 1.5 0 0 0 1.088-1.442V5.25a.75.75 0 0 1 .544-.721l10.5-3a.75.75 0 0 1 .658.122Z"
]);
var FileIcon = createIcon([
  "M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0 0 16.5 9h-1.875a1.875 1.875 0 0 1-1.875-1.875V5.25A3.75 3.75 0 0 0 9 1.5H5.625Z",
  "M12.971 1.816A5.23 5.23 0 0 1 14.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 0 1 3.434 1.279 9.768 9.768 0 0 0-6.963-6.963Z"
]);
var FolderIcon = createIcon([
  "M19.5 21a3 3 0 0 0 3-3v-4.5a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3V18a3 3 0 0 0 3 3h15ZM1.5 10.146V6a3 3 0 0 1 3-3h5.379a2.25 2.25 0 0 1 1.59.659l2.122 2.121c.14.141.331.22.53.22H19.5a3 3 0 0 1 3 3v1.146A4.483 4.483 0 0 0 19.5 9h-15a4.483 4.483 0 0 0-3 1.146Z"
]);
var FilterIcon = createIcon([
  "M3.792 2.938A49.069 49.069 0 0 1 12 2.25c2.797 0 5.54.236 8.209.688a1.857 1.857 0 0 1 1.541 1.836v1.044a3 3 0 0 1-.879 2.121l-6.182 6.182a1.5 1.5 0 0 0-.439 1.061v2.927a3 3 0 0 1-1.658 2.684l-1.757.878A.75.75 0 0 1 9.75 21v-5.818a1.5 1.5 0 0 0-.44-1.06L3.13 7.938a3 3 0 0 1-.879-2.121V4.774c0-.897.64-1.683 1.542-1.836Z"
]);
var ZoomInIcon = createIcon([
  "M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Zm8.25-3.75a.75.75 0 0 1 .75.75v2.25h2.25a.75.75 0 0 1 0 1.5h-2.25v2.25a.75.75 0 0 1-1.5 0v-2.25H7.5a.75.75 0 0 1 0-1.5h2.25V7.5a.75.75 0 0 1 .75-.75Z"
]);
var ZoomOutIcon = createIcon([
  "M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Zm4.5 0a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 0 1.5h-6a.75.75 0 0 1-.75-.75Z"
]);
var MapIcon = createIcon([
  "M8.161 2.58a1.875 1.875 0 0 1 1.678 0l4.993 2.498c.106.052.23.052.336 0l3.869-1.935A1.875 1.875 0 0 1 21.75 4.82v12.485c0 .71-.401 1.36-1.037 1.677l-4.875 2.437a1.875 1.875 0 0 1-1.676 0l-4.994-2.497a.375.375 0 0 0-.336 0l-3.868 1.935A1.875 1.875 0 0 1 2.25 19.18V6.695c0-.71.401-1.36 1.036-1.677l4.875-2.437ZM9 6a.75.75 0 0 1 .75.75V15a.75.75 0 0 1-1.5 0V6.75A.75.75 0 0 1 9 6Zm6.75 3a.75.75 0 0 0-1.5 0v8.25a.75.75 0 0 0 1.5 0V9Z"
]);
var LocationIcon = createIcon([
  "m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
]);
var PinIcon = createIcon([
  "M12 2c-2.7 0-5 2.3-5 5 0 4.5 5 11 5 11s5-6.5 5-11c0-2.7-2.3-5-5-5zm0 7c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"
]);
var MessageIcon = createIcon([
  "M4.848 2.771A49.144 49.144 0 0 1 12 2.25c2.43 0 4.817.178 7.152.52 1.978.292 3.348 2.024 3.348 3.97v6.02c0 1.946-1.37 3.678-3.348 3.97-1.94.284-3.916.455-5.922.505a.39.39 0 0 0-.266.112L8.78 21.53A.75.75 0 0 1 7.5 21v-3.955a48.842 48.842 0 0 1-2.652-.316c-1.978-.29-3.348-2.024-3.348-3.97V6.741c0-1.946 1.37-3.68 3.348-3.97Z"
]);
var ChatIcon = createIcon([
  "M4.848 2.771A49.144 49.144 0 0 1 12 2.25c2.43 0 4.817.178 7.152.52 1.978.292 3.348 2.024 3.348 3.97v6.02c0 1.946-1.37 3.678-3.348 3.97a48.901 48.901 0 0 1-3.476.383.39.39 0 0 0-.297.17l-2.755 4.133a.75.75 0 0 1-1.248 0l-2.755-4.133a.39.39 0 0 0-.297-.17 48.9 48.9 0 0 1-3.476-.384c-1.978-.29-3.348-2.024-3.348-3.97V6.741c0-1.946 1.37-3.68 3.348-3.97ZM6.75 8.25a.75.75 0 0 1 .75-.75h9a.75.75 0 0 1 0 1.5h-9a.75.75 0 0 1-.75-.75Zm.75 2.25a.75.75 0 0 0 0 1.5H12a.75.75 0 0 0 0-1.5H7.5Z"
]);
var MailIcon = createIcon([
  "M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z",
  "M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z"
]);
var EmailIcon = createIcon([
  "M19.5 22.5a3 3 0 0 0 3-3v-8.174l-6.879 4.022 3.485 1.876a.75.75 0 1 1-.712 1.321l-5.683-3.06a1.5 1.5 0 0 0-1.422 0l-5.683 3.06a.75.75 0 0 1-.712-1.32l3.485-1.877L1.5 11.326V19.5a3 3 0 0 0 3 3h15Z",
  "M1.5 9.589v-.745a3 3 0 0 1 1.578-2.642l7.5-4.038a3 3 0 0 1 2.844 0l7.5 4.038A3 3 0 0 1 22.5 8.844v.745l-8.426 4.926-.652-.351a3 3 0 0 0-2.844 0l-.652.351L1.5 9.589Z"
]);
var BellIcon = createIcon([
  "M5.25 9a6.75 6.75 0 0 1 13.5 0v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 0 1-.297 1.206c-1.544.57-3.16.99-4.831 1.243a3.75 3.75 0 1 1-7.48 0 24.585 24.585 0 0 1-4.831-1.244.75.75 0 0 1-.298-1.205A8.217 8.217 0 0 0 5.25 9.75V9Zm4.502 8.9a2.25 2.25 0 1 0 4.496 0 25.057 25.057 0 0 1-4.496 0Z"
]);
var AlertBellIcon = createIcon([
  "M5.85 3.5a.75.75 0 0 0-1.117-1 9.719 9.719 0 0 0-2.348 4.876.75.75 0 0 0 1.479.248A8.219 8.219 0 0 1 5.85 3.5ZM19.267 2.5a.75.75 0 1 0-1.118 1 8.22 8.22 0 0 1 1.987 4.124.75.75 0 0 0 1.48-.248A9.72 9.72 0 0 0 19.266 2.5Z",
  "M12 2.25A6.75 6.75 0 0 0 5.25 9v.75a8.217 8.217 0 0 1-2.119 5.52.75.75 0 0 0 .298 1.206c1.544.57 3.16.99 4.831 1.243a3.75 3.75 0 1 0 7.48 0 24.583 24.583 0 0 0 4.83-1.244.75.75 0 0 0 .298-1.205 8.217 8.217 0 0 1-2.118-5.52V9A6.75 6.75 0 0 0 12 2.25ZM9.75 18c0-.034 0-.067.002-.1a25.05 25.05 0 0 0 4.496 0l.002.1a2.25 2.25 0 1 1-4.5 0Z"
]);
var MuteBellIcon = createIcon([
  "M3.53 2.47a.75.75 0 0 0-1.06 1.06l18 18a.75.75 0 1 0 1.06-1.06l-18-18ZM20.57 16.476c-.223.082-.448.161-.674.238L7.319 4.137A6.75 6.75 0 0 1 18.75 9v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 0 1-.297 1.206Z",
  "M5.25 9c0-.184.007-.366.022-.546l10.384 10.384a3.751 3.751 0 0 1-7.396-1.119 24.585 24.585 0 0 1-4.831-1.244.75.75 0 0 1-.298-1.205A8.217 8.217 0 0 0 5.25 9.75V9Zm4.502 8.9a2.25 2.25 0 1 0 4.496 0 25.057 25.057 0 0 1-4.496 0Z"
]);
var NotificationIcon = createIcon([]);
var HeartIcon = createIcon([
  "m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z"
]);
var LikeIcon = createIcon([
  "M7.493 18.5c-.425 0-.82-.236-.975-.632A7.48 7.48 0 0 1 6 15.125c0-1.75.599-3.358 1.602-4.634.151-.192.373-.309.6-.397.473-.183.89-.514 1.212-.924a9.042 9.042 0 0 1 2.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 0 0 .322-1.672V2.75A.75.75 0 0 1 15 2a2.25 2.25 0 0 1 2.25 2.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 0 1-2.649 7.521c-.388.482-.987.729-1.605.729H14.23c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 0 0-1.423-.23h-.777ZM2.331 10.727a11.969 11.969 0 0 0-.831 4.398 12 12 0 0 0 .52 3.507C2.28 19.482 3.105 20 3.994 20H4.9c.445 0 .72-.498.523-.898a8.963 8.963 0 0 1-.924-3.977c0-1.708.476-3.305 1.302-4.666.245-.403-.028-.959-.5-.959H4.25c-.832 0-1.612.453-1.918 1.227Z"
]);
var UnlikeIcon = createIcon([
  "M15.73 5.5h1.035A7.465 7.465 0 0 1 18 9.625a7.465 7.465 0 0 1-1.235 4.125h-.148c-.806 0-1.534.446-2.031 1.08a9.04 9.04 0 0 1-2.861 2.4c-.723.384-1.35.956-1.653 1.715a4.499 4.499 0 0 0-.322 1.672v.633A.75.75 0 0 1 9 22a2.25 2.25 0 0 1-2.25-2.25c0-1.152.26-2.243.723-3.218.266-.558-.107-1.282-.725-1.282H3.622c-1.026 0-1.945-.694-2.054-1.715A12.137 12.137 0 0 1 1.5 12.25c0-2.848.992-5.464 2.649-7.521C4.537 4.247 5.136 4 5.754 4H9.77a4.5 4.5 0 0 1 1.423.23l3.114 1.04a4.5 4.5 0 0 0 1.423.23ZM21.669 14.023c.536-1.362.831-2.845.831-4.398 0-1.22-.182-2.398-.52-3.507-.26-.85-1.084-1.368-1.973-1.368H19.1c-.445 0-.72.498-.523.898.591 1.2.924 2.55.924 3.977a8.958 8.958 0 0 1-1.302 4.666c-.245.403.028.959.5.959h1.053c.832 0 1.612-.453 1.918-1.227Z"
]);
var ShareIcon = createIcon([
  "M15.75 4.5a3 3 0 1 1 .825 2.066l-8.421 4.679a3.002 3.002 0 0 1 0 1.51l8.421 4.679a3 3 0 1 1-.729 1.31l-8.421-4.678a3 3 0 1 1 0-4.132l8.421-4.679a3 3 0 0 1-.096-.755Z"
]);
var CommentIcon = createIcon([
  "M4.848 2.771A49.144 49.144 0 0 1 12 2.25c2.43 0 4.817.178 7.152.52 1.978.292 3.348 2.024 3.348 3.97v6.02c0 1.946-1.37 3.678-3.348 3.97a48.901 48.901 0 0 1-3.476.383.39.39 0 0 0-.297.17l-2.755 4.133a.75.75 0 0 1-1.248 0l-2.755-4.133a.39.39 0 0 0-.297-.17 48.9 48.9 0 0 1-3.476-.384c-1.978-.29-3.348-2.024-3.348-3.97V6.741c0-1.946 1.37-3.68 3.348-3.97Z"
]);
var PhoneIcon = createIcon([
  "M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z"
]);
var CallIcon = createIcon([
  "M19.5 9.75a.75.75 0 0 1-.75.75h-4.5a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 1 1.5 0v2.69l4.72-4.72a.75.75 0 1 1 1.06 1.06L16.06 9h2.69a.75.75 0 0 1 .75.75Z",
  "M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z"
]);
var LinkIcon = createIcon([
  "M19.902 4.098a3.75 3.75 0 0 0-5.304 0l-4.5 4.5a3.75 3.75 0 0 0 1.035 6.037.75.75 0 0 1-.646 1.353 5.25 5.25 0 0 1-1.449-8.45l4.5-4.5a5.25 5.25 0 1 1 7.424 7.424l-1.757 1.757a.75.75 0 1 1-1.06-1.06l1.757-1.757a3.75 3.75 0 0 0 0-5.304Zm-7.389 4.267a.75.75 0 0 1 1-.353 5.25 5.25 0 0 1 1.449 8.45l-4.5 4.5a5.25 5.25 0 1 1-7.424-7.424l1.757-1.757a.75.75 0 1 1 1.06 1.06l-1.757 1.757a3.75 3.75 0 1 0 5.304 5.304l4.5-4.5a3.75 3.75 0 0 0-1.035-6.037.75.75 0 0 1-.354-1Z"
]);
var UnlinkIcon = createIcon([
  "M19.892 4.09a3.75 3.75 0 0 0-5.303 0l-4.5 4.5c-.074.074-.144.15-.21.229l4.965 4.966a3.75 3.75 0 0 0-1.986-4.428.75.75 0 0 1 .646-1.353 5.253 5.253 0 0 1 2.502 6.944l5.515 5.515a.75.75 0 0 1-1.061 1.06l-18-18.001A.75.75 0 0 1 3.521 2.46l5.294 5.295a5.31 5.31 0 0 1 .213-.227l4.5-4.5a5.25 5.25 0 1 1 7.425 7.425l-1.757 1.757a.75.75 0 1 1-1.06-1.06l1.756-1.757a3.75 3.75 0 0 0 0-5.304ZM5.846 11.773a.75.75 0 0 1 0 1.06l-1.757 1.758a3.75 3.75 0 0 0 5.303 5.304l3.129-3.13a.75.75 0 1 1 1.06 1.061l-3.128 3.13a5.25 5.25 0 1 1-7.425-7.426l1.757-1.757a.75.75 0 0 1 1.061 0Zm2.401.26a.75.75 0 0 1 .957.458c.18.512.474.992.885 1.403.31.311.661.555 1.035.733a.75.75 0 0 1-.647 1.354 5.244 5.244 0 0 1-1.449-1.026 5.232 5.232 0 0 1-1.24-1.965.75.75 0 0 1 .46-.957Z"
]);
var TickIcon = createIcon([
  "M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.74a.75.75 0 0 1 1.04-.207Z"
]);
var CheckIcon = createIcon([
  "M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z"
]);
var CrossIcon = createIcon([
  "M376.6 84.5c11.3-13.6 9.5-33.8-4.1-45.1s-33.8-9.5-45.1 4.1L192 206 56.6 43.5C45.3 29.9 25.1 28.1 11.5 39.4S-3.9 70.9 7.4 84.5L150.3 256 7.4 427.5c-11.3 13.6-9.5 33.8 4.1 45.1s33.8 9.5 45.1-4.1L192 306 327.4 468.5c11.3 13.6 31.5 15.4 45.1 4.1s15.4-31.5 4.1-45.1L233.7 256 376.6 84.5z"
]);
var ErrorIcon = createIcon([
  "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
]);
var InfoIcon = createIcon([
  "M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
]);
var WarningIcon = createIcon([
  "M11.484 2.17a.75.75 0 0 1 1.032 0 11.209 11.209 0 0 0 7.877 3.08.75.75 0 0 1 .722.515 12.74 12.74 0 0 1 .635 3.985c0 5.942-4.064 10.933-9.563 12.348a.749.749 0 0 1-.374 0C6.314 20.683 2.25 15.692 2.25 9.75c0-1.39.223-2.73.635-3.985a.75.75 0 0 1 .722-.516l.143.001c2.996 0 5.718-1.17 7.734-3.08ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75ZM12 15a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75v-.008a.75.75 0 0 0-.75-.75H12Z"
]);
var LockIcon = createIcon([
  "M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z"
]);
var UnlockIcon = createIcon([
  "M18 1.5c2.9 0 5.25 2.35 5.25 5.25v3.75a.75.75 0 0 1-1.5 0V6.75a3.75 3.75 0 1 0-7.5 0v3a3 3 0 0 1 3 3v6.75a3 3 0 0 1-3 3H3.75a3 3 0 0 1-3-3v-6.75a3 3 0 0 1 3-3h9v-3c0-2.9 2.35-5.25 5.25-5.25Z"
]);
var StarIcon = createIcon([
  "M9 4.5a.75.75 0 0 1 .721.544l.813 2.846a3.75 3.75 0 0 0 2.576 2.576l2.846.813a.75.75 0 0 1 0 1.442l-2.846.813a3.75 3.75 0 0 0-2.576 2.576l-.813 2.846a.75.75 0 0 1-1.442 0l-.813-2.846a3.75 3.75 0 0 0-2.576-2.576l-2.846-.813a.75.75 0 0 1 0-1.442l2.846-.813A3.75 3.75 0 0 0 7.466 7.89l.813-2.846A.75.75 0 0 1 9 4.5ZM18 1.5a.75.75 0 0 1 .728.568l.258 1.036c.236.94.97 1.674 1.91 1.91l1.036.258a.75.75 0 0 1 0 1.456l-1.036.258c-.94.236-1.674.97-1.91 1.91l-.258 1.036a.75.75 0 0 1-1.456 0l-.258-1.036a2.625 2.625 0 0 0-1.91-1.91l-1.036-.258a.75.75 0 0 1 0-1.456l1.036-.258a2.625 2.625 0 0 0 1.91-1.91l.258-1.036A.75.75 0 0 1 18 1.5ZM16.5 15a.75.75 0 0 1 .712.513l.394 1.183c.15.447.5.799.948.948l1.183.395a.75.75 0 0 1 0 1.422l-1.183.395c-.447.15-.799.5-.948.948l-.395 1.183a.75.75 0 0 1-1.422 0l-.395-1.183a1.5 1.5 0 0 0-.948-.948l-1.183-.395a.75.75 0 0 1 0-1.422l1.183-.395c.447-.15.799-.5.948-.948l.395-1.183A.75.75 0 0 1 16.5 15Z"
]);
var RatingStarIcon = createIcon([
  "M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
]);
var Shopping = createIcon([
  "M208.451,232.553c.344,3.608.551,6.367.674,8.863.211,4.268.6,8.714.967,12.982.124,2.5.331,5.255.675,8.863a2.45,2.45,0,0,0,2.4,2.4,2.472,2.472,0,0,0,2.4-2.4c.344-3.608.55-6.367.674-8.863.211-4.268.6-8.714.967-12.982.124-2.5.331-5.255.675-8.863a2.465,2.465,0,0,0-2.4-2.4,2.417,2.417,0,0,0-2.4,2.4Z"
]);
var CartIcon = createIcon([
  "M2.25 2.25a.75.75 0 0 0 0 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 0 0-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 0 0 0-1.5H5.378A2.25 2.25 0 0 1 7.5 15h11.218a.75.75 0 0 0 .674-.421 60.358 60.358 0 0 0 2.96-7.228.75.75 0 0 0-.525-.965A60.864 60.864 0 0 0 5.68 4.509l-.232-.867A1.875 1.875 0 0 0 3.636 2.25H2.25ZM3.75 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM16.5 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z"
]);
var WishlistIcon = createIcon([
  "M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
]);
var ShoppingBagIcon = createIcon([
  "M7.5 6v.75H5.513c-.96 0-1.764.724-1.865 1.679l-1.263 12A1.875 1.875 0 0 0 4.25 22.5h15.5a1.875 1.875 0 0 0 1.865-2.071l-1.263-12a1.875 1.875 0 0 0-1.865-1.679H16.5V6a4.5 4.5 0 1 0-9 0ZM12 3a3 3 0 0 0-3 3v.75h6V6a3 3 0 0 0-3-3Zm-3 8.25a3 3 0 1 0 6 0v-.75a.75.75 0 0 1 1.5 0v.75a4.5 4.5 0 1 1-9 0v-.75a.75.75 0 0 1 1.5 0v.75Z"
]);
var CreditCardIcon = createIcon([
  "M4.5 3.75a3 3 0 0 0-3 3v.75h21v-.75a3 3 0 0 0-3-3h-15Z",
  "M22.5 9.75h-21v7.5a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3v-7.5Zm-18 3.75a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 0 1.5h-6a.75.75 0 0 1-.75-.75Zm.75 2.25a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5h-3Z"
]);
var PriceTagIcon = createIcon([
  "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM9 7.5A.75.75 0 0 0 9 9h1.5c.98 0 1.813.626 2.122 1.5H9A.75.75 0 0 0 9 12h3.622a2.251 2.251 0 0 1-2.122 1.5H9a.75.75 0 0 0-.53 1.28l3 3a.75.75 0 1 0 1.06-1.06L10.8 14.988A3.752 3.752 0 0 0 14.175 12H15a.75.75 0 0 0 0-1.5h-.825A3.733 3.733 0 0 0 13.5 9H15a.75.75 0 0 0 0-1.5H9Z"
]);
var GiftIcon = createIcon([
  "M9.375 3a1.875 1.875 0 0 0 0 3.75h1.875v4.5H3.375A1.875 1.875 0 0 1 1.5 9.375v-.75c0-1.036.84-1.875 1.875-1.875h3.193A3.375 3.375 0 0 1 12 2.753a3.375 3.375 0 0 1 5.432 3.997h3.943c1.035 0 1.875.84 1.875 1.875v.75c0 1.036-.84 1.875-1.875 1.875H12.75v-4.5h1.875a1.875 1.875 0 1 0-1.875-1.875V6.75h-1.5V4.875C11.25 3.839 10.41 3 9.375 3ZM11.25 12.75H3v6.75a2.25 2.25 0 0 0 2.25 2.25h6v-9ZM12.75 12.75v9h6.75a2.25 2.25 0 0 0 2.25-2.25v-6.75h-9Z"
]);
var CalendarIcon = createIcon([
  "M12 11.993a.75.75 0 0 0-.75.75v.006c0 .414.336.75.75.75h.006a.75.75 0 0 0 .75-.75v-.006a.75.75 0 0 0-.75-.75H12ZM12 16.494a.75.75 0 0 0-.75.75v.005c0 .414.335.75.75.75h.005a.75.75 0 0 0 .75-.75v-.005a.75.75 0 0 0-.75-.75H12ZM8.999 17.244a.75.75 0 0 1 .75-.75h.006a.75.75 0 0 1 .75.75v.006a.75.75 0 0 1-.75.75h-.006a.75.75 0 0 1-.75-.75v-.006ZM7.499 16.494a.75.75 0 0 0-.75.75v.005c0 .414.336.75.75.75h.005a.75.75 0 0 0 .75-.75v-.005a.75.75 0 0 0-.75-.75H7.5ZM13.499 14.997a.75.75 0 0 1 .75-.75h.006a.75.75 0 0 1 .75.75v.005a.75.75 0 0 1-.75.75h-.006a.75.75 0 0 1-.75-.75v-.005ZM14.25 16.494a.75.75 0 0 0-.75.75v.006c0 .414.335.75.75.75h.005a.75.75 0 0 0 .75-.75v-.006a.75.75 0 0 0-.75-.75h-.005ZM15.75 14.995a.75.75 0 0 1 .75-.75h.005a.75.75 0 0 1 .75.75v.006a.75.75 0 0 1-.75.75H16.5a.75.75 0 0 1-.75-.75v-.006ZM13.498 12.743a.75.75 0 0 1 .75-.75h2.25a.75.75 0 1 1 0 1.5h-2.25a.75.75 0 0 1-.75-.75ZM6.748 14.993a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1-.75-.75Z",
  "M18 2.993a.75.75 0 0 0-1.5 0v1.5h-9V2.994a.75.75 0 1 0-1.5 0v1.497h-.752a3 3 0 0 0-3 3v11.252a3 3 0 0 0 3 3h13.5a3 3 0 0 0 3-3V7.492a3 3 0 0 0-3-3H18V2.993ZM3.748 18.743v-7.5a1.5 1.5 0 0 1 1.5-1.5h13.5a1.5 1.5 0 0 1 1.5 1.5v7.5a1.5 1.5 0 0 1-1.5 1.5h-13.5a1.5 1.5 0 0 1-1.5-1.5Z"
]);
var ClockIcon = createIcon([
  "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6Z"
]);
var GlobeIcon = createIcon([
  "M21.721 12.752a9.711 9.711 0 0 0-.945-5.003 12.754 12.754 0 0 1-4.339 2.708 18.991 18.991 0 0 1-.214 4.772 17.165 17.165 0 0 0 5.498-2.477ZM14.634 15.55a17.324 17.324 0 0 0 .332-4.647c-.952.227-1.945.347-2.966.347-1.021 0-2.014-.12-2.966-.347a17.515 17.515 0 0 0 .332 4.647 17.385 17.385 0 0 0 5.268 0ZM9.772 17.119a18.963 18.963 0 0 0 4.456 0A17.182 17.182 0 0 1 12 21.724a17.18 17.18 0 0 1-2.228-4.605ZM7.777 15.23a18.87 18.87 0 0 1-.214-4.774 12.753 12.753 0 0 1-4.34-2.708 9.711 9.711 0 0 0-.944 5.004 17.165 17.165 0 0 0 5.498 2.477ZM21.356 14.752a9.765 9.765 0 0 1-7.478 6.817 18.64 18.64 0 0 0 1.988-4.718 18.627 18.627 0 0 0 5.49-2.098ZM2.644 14.752c1.682.971 3.53 1.688 5.49 2.099a18.64 18.64 0 0 0 1.988 4.718 9.765 9.765 0 0 1-7.478-6.816ZM13.878 2.43a9.755 9.755 0 0 1 6.116 3.986 11.267 11.267 0 0 1-3.746 2.504 18.63 18.63 0 0 0-2.37-6.49ZM12 2.276a17.152 17.152 0 0 1 2.805 7.121c-.897.23-1.837.353-2.805.353-.968 0-1.908-.122-2.805-.353A17.151 17.151 0 0 1 12 2.276ZM10.122 2.43a18.629 18.629 0 0 0-2.37 6.49 11.266 11.266 0 0 1-3.746-2.504 9.754 9.754 0 0 1 6.116-3.985Z"
]);
var WorldIcon = createIcon([
  "M15.75 8.25a.75.75 0 0 1 .75.75c0 1.12-.492 2.126-1.27 2.812a.75.75 0 1 1-.992-1.124A2.243 2.243 0 0 0 15 9a.75.75 0 0 1 .75-.75Z",
  "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM4.575 15.6a8.25 8.25 0 0 0 9.348 4.425 1.966 1.966 0 0 0-1.84-1.275.983.983 0 0 1-.97-.822l-.073-.437c-.094-.565.25-1.11.8-1.267l.99-.282c.427-.123.783-.418.982-.816l.036-.073a1.453 1.453 0 0 1 2.328-.377L16.5 15h.628a2.25 2.25 0 0 1 1.983 1.186 8.25 8.25 0 0 0-6.345-12.4c.044.262.18.503.389.676l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 0 1-1.161.886l-.143.048a1.107 1.107 0 0 0-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 0 1-1.652.928l-.679-.906a1.125 1.125 0 0 0-1.906.172L4.575 15.6Z"
]);
var FlagIcon = createIcon([
  "M3 2.25a.75.75 0 0 1 .75.75v.54l1.838-.46a9.75 9.75 0 0 1 6.725.738l.108.054A8.25 8.25 0 0 0 18 4.524l3.11-.732a.75.75 0 0 1 .917.81 47.784 47.784 0 0 0 .005 10.337.75.75 0 0 1-.574.812l-3.114.733a9.75 9.75 0 0 1-6.594-.77l-.108-.054a8.25 8.25 0 0 0-5.69-.625l-2.202.55V21a.75.75 0 0 1-1.5 0V3A.75.75 0 0 1 3 2.25Z"
]);
var BookmarkIcon = createIcon([
  "M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z"
]);
var MenuDotsIcon = createIcon([
  "M4.5 12a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm6 0a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm6 0a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z"
]);
var OptionsIcon = createIcon([]);
var PrintIcon = createIcon([
  "M7.875 1.5C6.839 1.5 6 2.34 6 3.375v2.99c-.426.053-.851.11-1.274.174-1.454.218-2.476 1.483-2.476 2.917v6.294a3 3 0 0 0 3 3h.27l-.155 1.705A1.875 1.875 0 0 0 7.232 22.5h9.536a1.875 1.875 0 0 0 1.867-2.045l-.155-1.705h.27a3 3 0 0 0 3-3V9.456c0-1.434-1.022-2.7-2.476-2.917A48.716 48.716 0 0 0 18 6.366V3.375c0-1.036-.84-1.875-1.875-1.875h-8.25ZM16.5 6.205v-2.83A.375.375 0 0 0 16.125 3h-8.25a.375.375 0 0 0-.375.375v2.83a49.353 49.353 0 0 1 9 0Zm-.217 8.265c.178.018.317.16.333.337l.526 5.784a.375.375 0 0 1-.374.409H7.232a.375.375 0 0 1-.374-.409l.526-5.784a.373.373 0 0 1 .333-.337 41.741 41.741 0 0 1 8.566 0Zm.967-3.97a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H18a.75.75 0 0 1-.75-.75V10.5ZM15 9.75a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V10.5a.75.75 0 0 0-.75-.75H15Z"
]);

// src/component/loader/Loader.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
var Loader = ({
  type = "spinner",
  size = 40,
  color = "#007bff",
  fullscreen = false
}) => {
  const wapperStyle = fullscreen ? {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(255,255,255,0.7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999
  } : {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center"
  };
  const renderLoader = () => {
    switch (type) {
      case "dots":
        return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { style: { display: "flex", gap: 6 }, children: [0, 1, 2].map((i) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          "div",
          {
            style: {
              width: size / 5,
              height: size / 5,
              borderRadius: "50%",
              background: color,
              animation: `dotsBounce 1s infinite ease-in-out ${i * 0.2}s`
            }
          },
          i
        )) });
      case "bars":
        const barCount = 5;
        const loaderStyle = {
          display: "flex",
          gap: 6,
          alignItems: "flex-end"
        };
        const shapeStyle = (index) => ({
          width: size / 6,
          height: size,
          borderRadius: 4,
          background: `linear-gradient(135deg, ${color} 0%, #764ba2 100%)`,
          animation: `grow 1s ease-in-out ${index * 0.2}s infinite`
        });
        return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { style: loaderStyle, children: [...Array(barCount)].map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { style: shapeStyle(i) }, i)) });
      case "pulse":
        return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          "div",
          {
            style: {
              width: size,
              height: size,
              borderRadius: "50%",
              background: color,
              opacity: 0.6,
              animation: "pulse 1.5s infinite"
            }
          }
        );
      case "ring":
        return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          "div",
          {
            style: {
              width: size,
              height: size,
              border: `${size / 10}px solid rgba(0,0,0,0.1)`,
              borderTop: `${size / 10}px solid ${color}`,
              borderRadius: "50%",
              animation: "spin 1s linear infinite"
            }
          }
        );
      case "spinner":
      default:
        return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          "div",
          {
            style: {
              width: size,
              height: size,
              border: `${size / 8}px solid rgba(0,0,0,0.1)`,
              borderTop: `${size / 8}px solid ${color}`,
              borderRadius: "50%",
              animation: "spin 1s linear infinite"
            }
          }
        );
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { style: wapperStyle, children: [
    renderLoader(),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("style", { children: `
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes dotsBounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1); }
        }
   @keyframes grow {
          0%, 100% { height: ${size / 4}px; }
          50% { height: ${size / 2}px; }
        }

        @keyframes pulse {
          0% { transform: scale(0.9); opacity: 0.7; }
          50% { transform: scale(1.1); opacity: 1; }
          100% { transform: scale(0.9); opacity: 0.7; }
        }
      ` })
  ] });
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AddIcon,
  AlertBellIcon,
  BackIcon,
  BellIcon,
  BookmarkIcon,
  Button,
  CalendarIcon,
  CallIcon,
  Card,
  CartIcon,
  ChatIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  CommentIcon,
  CreditCardIcon,
  CrossIcon,
  CtaCard,
  DeleteIcon,
  DownloadIcon,
  DownwardIcon,
  EditIcon,
  EmailIcon,
  ErrorIcon,
  FileIcon,
  FilterIcon,
  FlagIcon,
  FolderIcon,
  ForwardIcon,
  GiftIcon,
  GlobeIcon,
  HeartIcon,
  HomeIcon,
  ImageCard,
  ImageIcon,
  InfoIcon,
  LikeIcon,
  LinkIcon,
  Loader,
  LocationIcon,
  LockIcon,
  LoginIcon,
  LogoutIcon,
  MailIcon,
  MapIcon,
  MenuDotsIcon,
  MenuIcon,
  MessageIcon,
  MoreIcon,
  MusicIcon,
  MuteBellIcon,
  Navbar,
  NotificationIcon,
  OptionsIcon,
  PauseIcon,
  PhoneIcon,
  PinIcon,
  PlayIcon,
  PriceTagIcon,
  PrintIcon,
  ProductCard,
  ProfileCard,
  ProfileIcon,
  RatingStarIcon,
  RefreshIcon,
  RemoveIcon,
  SaveIcon,
  SearchIcon,
  SettingsIcon,
  ShareIcon,
  Shopping,
  ShoppingBagIcon,
  StarIcon,
  StopIcon,
  TestimonialCard,
  TickIcon,
  ToggleButton,
  UnlikeIcon,
  UnlinkIcon,
  UnlockIcon,
  UploadIcon,
  UpwardIcon,
  UserIcon,
  UsersIcon,
  VideoIcon,
  WarningIcon,
  WishlistIcon,
  WorldIcon,
  ZoomInIcon,
  ZoomOutIcon,
  createIcon
});
//# sourceMappingURL=index.cjs.map