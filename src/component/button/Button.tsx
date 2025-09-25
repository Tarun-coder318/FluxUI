import React, { CSSProperties } from "react";

export interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger" | "success";
  size?: "sm" | "md" | "lg";
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  onClick,
  className = "",
  style,
  disabled = false,
  loading = false,
}) => {
  //  Base style
  const baseStyle: CSSProperties = {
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
    ...(loading && { cursor: "wait" }),
  };

  //  Size variants
  const sizeStyles: Record<"sm" | "md" | "lg", CSSProperties> = {
    sm: { padding: "6px 12px", fontSize: "14px" },
    md: { padding: "10px 20px", fontSize: "16px" },
    lg: { padding: "14px 28px", fontSize: "18px" },
  };

  //  Variant default gradient backgrounds
  const variantGradients: Record<
    | "primary"
    | "secondary"
    | "danger"
    | "success"
    | "classic"
    | "dark"
    | "cloud"
    | "sunset"
    | "ocean"
    | "forest"
    | "silver"
    | "gold"
    | "titanium",
    string
  > = {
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
    titanium: "linear-gradient(90deg, #444b58, #8a919e, #444b58)",
  };

  //  Loading Spinner
  const LoadingSpinner = () => (
    <div
      style={{
        width: "16px",
        height: "16px",
        border: "2px solid transparent",
        borderTop: "2px solid currentColor",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
        marginRight: "8px",
      }}
    />
  );

  //  Final style (size + base + user style)
  const finalStyle: CSSProperties = {
    ...baseStyle,
    ...sizeStyles[size],
    ...style,
  };

  //  Decide class to apply
  const appliedClassName = `gradient-hover ${variant} ${className}`.trim();

  return (
    <button
      style={finalStyle}
      className={appliedClassName}
      onClick={onClick}
      disabled={disabled || loading}
    >
      <style>
        {`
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
  `}
      </style>

      {loading && <LoadingSpinner />}
      {children}
    </button>
  );
};
