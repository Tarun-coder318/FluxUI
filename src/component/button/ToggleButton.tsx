import React, { useState, CSSProperties } from "react";

export interface ToggleButtonProps {
  // Basic props
  variant?: "switch" | "favorite" | "like" | "checkbox" | "icon";
  size?: "sm" | "md" | "lg";
  className?: string;
  style?: CSSProperties;
  disabled?: boolean;
  showLabel?: boolean;

  // State props
  active?: boolean;
  defaultActive?: boolean;
  onChange?: (active: boolean) => void;

  // Content props
  activeLabel?: string;
  inactiveLabel?: string;
  activeIcon?: React.ReactNode;
  inactiveIcon?: React.ReactNode;

  // Animation props
  animation?: "flip" | "scale" | "bounce" | "fade" | "slide" | "none";
}

export const ToggleButton: React.FC<ToggleButtonProps> = ({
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
  animation = "scale",
}) => {
  const [isActive, setIsActive] = useState(defaultActive);

  // Controlled component behavior
  const isControlled = active !== undefined;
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

  // Base style
  const baseStyle: CSSProperties = {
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
    userSelect: "none",
  };

  // Size variants
  const sizeStyles: Record<"sm" | "md" | "lg", CSSProperties> = {
    sm: {
      padding: variant === "icon" ? "6px" : "4px 8px",
      fontSize: "12px",
      borderRadius: variant === "switch" ? "12px" : "4px",
      minWidth: variant === "switch" ? "40px" : "auto",
      height: variant === "switch" ? "24px" : "auto",
    },
    md: {
      padding: variant === "icon" ? "8px" : "6px 12px",
      fontSize: "14px",
      borderRadius: variant === "switch" ? "16px" : "6px",
      minWidth: variant === "switch" ? "60px" : "auto",
      height: variant === "switch" ? "32px" : "auto",
    },
    lg: {
      padding: variant === "icon" ? "12px" : "8px 16px",
      fontSize: "16px",
      borderRadius: variant === "switch" ? "20px" : "8px",
      minWidth: variant === "switch" ? "80px" : "auto",
      height: variant === "switch" ? "40px" : "auto",
    },
  };

  // Variant styles
  const variantStyles: Record<string, CSSProperties> = {
    switch: {
      background: currentActive ? "#fafafa" : "#d1d5db",
      color: currentActive ? "white" : "#4b5563",
      justifyContent: currentActive ? "flex-end" : "flex-start",
      //  New Styles for the "Cut Piece" effect
      borderRadius: "50px", // Makes the button rounded
      boxShadow: currentActive
        ? "inset 2px 2px 8px rgba(0,0,0,0.6)"
        : " inset 2px 2px 8px rgba(0,0,0,0.6)",
    },
    favorite: {
      background: "transparent",
      color: currentActive ? "#f59e0b" : "#6b7280",
      border: `2px solid ${currentActive ? "#f59e0b" : "#d1d5db"}`,
    },
    like: {
      background: currentActive ? "#fb7185" : "transparent",
      color: currentActive ? "white" : "#6b7280",
      border: `2px solid ${currentActive ? "transparent" : "#d1d5db"}`,
    },
    checkbox: {
      background: currentActive ? "#4a6cf7" : "transparent",
      color: currentActive ? "white" : "#6b7280",
      border: `2px solid ${currentActive ? "#4a6cf7" : "#d1d5db"}`,
    },
    icon: {
      background: "transparent",
      color: currentActive ? "#4a6cf7" : "#6b7280",
      borderRadius: "50%",
    },
  };

  // Animation styles
  const getAnimationStyle = (): CSSProperties => {
    if (animation === "none") return {};

    const baseAnimation: CSSProperties = {
      transform: "scale(1)",
    };

    if (disabled) return baseAnimation;

    switch (animation) {
      case "flip":
        return {
          ...baseAnimation,
          transform: currentActive ? "rotateY(180deg)" : "rotateY(0deg)",
        };
      case "scale":
        return {
          ...baseAnimation,
          transform: currentActive ? "scale(1.1)" : "scale(1)",
        };
      case "bounce":
        return {
          ...baseAnimation,
          transform: currentActive ? "translateY(-2px)" : "translateY(0)",
        };
      case "fade":
        return {
          ...baseAnimation,
          opacity: currentActive ? 0.8 : 1,
        };
      case "slide":
        return {
          ...baseAnimation,
          transform: currentActive ? "translateX(4px)" : "translateX(0)",
        };
      default:
        return baseAnimation;
    }
  };

  // Switch knob style
  const switchKnobStyle: CSSProperties = {
    width:
      variant === "switch" ? `calc(${sizeStyles[size].height} - 8px)` : "auto",
    height:
      variant === "switch" ? `calc(${sizeStyles[size].height} - 8px)` : "auto",
    background: "white",
    borderRadius: "50%",

    display: variant === "switch" ? "block" : "none",
    transition: "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out", // Added animation
    boxShadow: "0 2px 4px rgba(0,0,0,0.2), inset 0 0 1px rgba(0,0,0,0.1)",
  };

  // Final style composition
  const finalStyle: CSSProperties = {
    ...baseStyle,
    ...sizeStyles[size],
    ...variantStyles[variant],
    ...getAnimationStyle(),
    ...style,
  };

  // Render content based on variant
  const renderContent = () => {
    switch (variant) {
      case "switch":
        return (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            {/* agar OFF hai to left side label dikhaye */}
            {!currentActive && showLabel && (
              <span style={{ fontSize: "12px", color: "#374151" }}>
                {inactiveLabel}
              </span>
            )}

            {/* knob */}
            <div
              style={{
                ...switchKnobStyle,
                transform: currentActive
                  ? `translateX(${
                      (sizeStyles[size].minWidth as number) -
                      (sizeStyles[size].height as number)
                    }px)`
                  : "translateX(0)",
              }}
            />

            {/* agar ON hai to right side label dikhaye */}
            {currentActive && showLabel && (
              <span style={{ fontSize: "12px", color: "#374151" }}>
                {activeLabel}
              </span>
            )}
          </div>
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

  // Build class name
  const appliedClassName = `toggle-button ${variant} ${size} ${animation} ${
    currentActive ? "active" : "inactive"
  } ${className}`.trim();

  return (
    <button
      style={finalStyle}
      className={appliedClassName}
      onClick={handleToggle}
      disabled={disabled}
      aria-pressed={currentActive}
    >
      <style>
        {`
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
        `}
      </style>

      {renderContent()}
    </button>
  );
};
