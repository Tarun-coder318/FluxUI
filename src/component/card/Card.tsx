import React, { CSSProperties, useState } from "react";
import {  defaultPalettes } from "./Palettes";

export interface CardProps {
  image?: string | React.ReactNode;
variant?: keyof typeof defaultPalettes;
  title?: string;
  description?: string;
  buttonText?: string;
  onClick?: () => void;
  style?: CSSProperties;
  imageStyle?: CSSProperties;
  titleStyle?: CSSProperties;
  descriptionStyle?: CSSProperties;
  buttonStyle?: CSSProperties;
   
}

export const Card: React.FC<CardProps> = ({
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
  buttonStyle,

}) => {
  const [hover, setHover] = useState(false);
  const Currentpalette = defaultPalettes[variant.toLowerCase()] || defaultPalettes.sunset;

  // Card background based on variant

    const baseCardStyle: CSSProperties = {
    width: "300px",
    height: "400px",
    borderRadius: "12px",
    padding: "16px",
    background: hover
      ? Currentpalette.cardHoverBg || Currentpalette.cardBg
      : Currentpalette.cardBg,
    backgroundImage: Currentpalette.gradientBg,
    boxShadow: hover
      ? Currentpalette.shadowHover || "0 12px 24px rgba(0,0,0,0.2)"
      : "0 4px 8px rgba(0,0,0,0.1)",
    transform: hover
      ? Currentpalette.cardTransform || "scale(1.03)"
      : "scale(1)",
    transition: Currentpalette.cardTransition || "all 0.3s ease",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    cursor: "pointer",
    ...style,
  };

  const baseImageStyle: CSSProperties = {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "10px",
    transform: hover
      ? Currentpalette.imageTransform || "scale(1.05)"
      : "scale(1)",
    transition: Currentpalette.imageTransition || "all 0.3s ease",
    ...imageStyle,
  };

  const baseTitleStyle: CSSProperties = {
    alignItems:"center",
    display:"flex",
    justifyContent:"center",
    fontSize: "20px",
    fontWeight: 600,
    margin: 0,
    color: Currentpalette.titleColor,
    transition: "color 0.3s ease",
    ...titleStyle,
  };

  const baseDescriptionStyle: CSSProperties = {
    fontSize: "14px",
     alignItems:"center",
    display:"flex",
    justifyContent:"center",
    color: Currentpalette.descriptionColor,
    flexGrow: 1,
     lineHeight: "1.5",          // spacing between lines
  wordWrap: "break-word",     // long words wrap ho jayein
  overflowWrap: "anywhere",   // text overflow na kare
  textAlign: "center",
    margin: 0,
    ...descriptionStyle,
  };

  const baseButtonStyle: CSSProperties = {
    padding: "5px 10px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: Currentpalette.buttonBg,
    color: Currentpalette.buttonTextColor,
    cursor: "pointer",
    fontWeight: 500,
    transform: hover
      ? Currentpalette.buttonTransform 
      : "translateY(0)",
    transition: Currentpalette.buttonTransition  ,
    ...buttonStyle,
  };


  let imageElement: React.ReactNode = null;
  if (image) {
    if (typeof image === "string") {
      imageElement = <img src={image} alt="card" style={baseImageStyle} />;
    } else if (React.isValidElement(image)) {
      const element = image as React.ReactElement<{ style?: CSSProperties }>;
      imageElement = React.cloneElement(element, {
        style: { ...(element.props.style || {}), ...imageStyle },
      });
    }
  }

  return (
    <div
      style={baseCardStyle}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {imageElement}
      {title && <h3 style={baseTitleStyle}>{title}</h3>}
      {description && <p style={baseDescriptionStyle}>{description}</p>}
      {buttonText && (
        <button style={baseButtonStyle} onClick={onClick}>
          {buttonText}
        </button>
      )}
    </div>
  );
};
