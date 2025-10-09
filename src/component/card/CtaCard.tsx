import React,{CSSProperties,useState} from "react";
import { defaultPalettes } from "./Palettes";



export interface CtaCardProps {
variant?: keyof typeof defaultPalettes;
title?: string;
description?: string;
buttonText?: string;
onClick?: () => void;
  style?: CSSProperties;
  titleStyle?: CSSProperties;
  descriptionStyle?: CSSProperties;
  buttonStyle?: CSSProperties;
}


export const CtaCard: React.FC<CtaCardProps> = ({
variant = "light",
title,
description,
buttonText,
onClick,
style,
titleStyle,
descriptionStyle,
buttonStyle,

}) => {

const [hover, setHover] = useState(false);
  const palette = defaultPalettes[variant] || defaultPalettes.light;



  const baseCardStyle: CSSProperties = {
    width: "280px",
    height: "200px",
    borderRadius: "12px",
    padding: "20px",
    background: hover ? palette.cardHoverBg : palette.cardBg,
    backgroundImage: palette.gradientBg,
    boxShadow: hover
      ? palette.shadowHover || "0 12px 24px rgba(0,0,0,0.2)"
      : "0 4px 8px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    gap: "12px",
    cursor: "pointer",
    transition: palette.cardTransition || "all 0.3s ease",
    transform: hover ? palette.cardTransform : "scale(1)",
    ...style,
  };

  const baseTitleStyle: CSSProperties = {
    fontSize: "18px",
    fontWeight: 600,
    margin: 0,
    color: palette.titleColor,
    ...titleStyle,
  };

  const baseDescriptionStyle: CSSProperties = {
    fontSize: "14px",
    color: palette.descriptionColor,
    margin: 0,
    ...descriptionStyle,
  };

  const baseButtonStyle: CSSProperties = {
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
    ...buttonStyle,
  };



  return (
    <div
      style={baseCardStyle}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {title && <h3 style={baseTitleStyle}>{title}</h3>}
      {description && <p style={baseDescriptionStyle}>{description}</p>}
      <button style={baseButtonStyle} onClick={onClick}>
        {buttonText}
      </button>
    </div>
  );


}