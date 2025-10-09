import React, { CSSProperties, useState } from "react";
import { defaultPalettes } from "./Palettes";

export interface ImageCardProps {
  image: string; // image URL required
  variant?: keyof typeof defaultPalettes;
  title?: string;
  description?: string;
  buttonText?: string;
  onButtonClick?: () => void;
  style?: CSSProperties;
  imageStyle?: CSSProperties;
  titleStyle?: CSSProperties;
  descriptionStyle?: CSSProperties;
  buttonStyle?: CSSProperties;
}

export const ImageCard: React.FC<ImageCardProps> = ({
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
  buttonStyle,
}) => {
  const [hover, setHover] = useState(false);
  const palette = defaultPalettes[variant] || defaultPalettes.light;

  const baseCardStyle: CSSProperties = {
    width: "300px",
    borderRadius: "12px",
    overflow: "hidden",
    background: hover ? palette.cardHoverBg : palette.cardBg,
    boxShadow: hover
      ? palette.shadowHover || "0 8px 16px rgba(0,0,0,0.2)"
      : "0 4px 8px rgba(0,0,0,0.1)",
    transform: hover ? palette.cardTransform || "scale(1.03)" : "scale(1)",
    transition: palette.cardTransition || "all 0.3s ease",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    ...style,
  };

  const baseImageStyle: CSSProperties = {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    ...imageStyle,
  };

  const baseTitleStyle: CSSProperties = {
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    fontSize: "18px",
    fontWeight: 600,
     lineHeight: "1.5",          // spacing between lines
    wordWrap: "break-word",     // long words wrap ho jayein
    overflowWrap: "anywhere",   // text overflow na kare
    textAlign: "center",
    margin: "12px 16px 8px",
    color: palette.titleColor,
    ...titleStyle,
  };

  const baseDescriptionStyle: CSSProperties = {
     display:"flex",
    justifyContent:"center",
    alignItems:"center",
    fontSize: "14px",
    color: palette.descriptionColor,
    lineHeight: "1.5",          // spacing between lines
    wordWrap: "break-word",     // long words wrap ho jayein
    overflowWrap: "anywhere",   // text overflow na kare
    textAlign: "center",
    margin: "0 16px 12px",
    flexGrow: 1,
    ...descriptionStyle,
  };

  const baseButtonStyle: CSSProperties = {
    margin: "0 16px 16px",
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: palette.buttonBg,
    color: palette.buttonTextColor,
    cursor: "pointer",
    fontWeight: 500,
    transition: palette.buttonTransition || "all 0.2s ease",
    ...buttonStyle,
  };

  return (
    <div
      style={baseCardStyle}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img src={image} alt="card" style={baseImageStyle} />
      {title && <h3 style={baseTitleStyle}>{title}</h3>}
      {description && <p style={baseDescriptionStyle}>{description}</p>}
      {buttonText && (
        <button style={baseButtonStyle} onClick={onButtonClick}>
          {buttonText}
        </button>
      )}
    </div>
  );
};
