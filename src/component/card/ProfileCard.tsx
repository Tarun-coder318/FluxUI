import React, { CSSProperties, useState } from "react";
import { defaultPalettes } from "./Palettes";

export interface ProfileCardProps {
  variant?: keyof typeof defaultPalettes;
  name: string;
  role?: string;
  bio?: string;
  image: string;
  onFollow?: () => void;
  onMessage?: () => void;
  style?: CSSProperties;
  imageStyle?: CSSProperties;
  nameStyle?: CSSProperties;
  roleStyle?: CSSProperties;
  bioStyle?: CSSProperties;
  buttonStyle?: CSSProperties;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({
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
  buttonStyle,
}) => {
  const [hover, setHover] = useState(false);
  const palette = defaultPalettes[variant] || defaultPalettes.light;

  const baseCardStyle: CSSProperties = {
    width: "280px",
    minHeight: "300px",
    height: "400px",
    borderRadius: "14px",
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
    gap: "5px",
    cursor: "pointer",
    transition: palette.cardTransition || "all 0.3s ease",
    transform: hover ? palette.cardTransform : "scale(1)",
    ...style,
  };

  const baseImageStyle: CSSProperties = {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "10px",
    border: `3px solid ${palette.buttonBg}`,
    transition: palette.imageTransition,
    transform: hover ? palette.imageTransform : "scale(1)",
    ...imageStyle,
  };

  const baseNameStyle: CSSProperties = {
    fontSize: "18px",
    fontWeight: 600,
    margin: "6px 0 2px 0",
    color: palette.titleColor,
    ...nameStyle,
  };

  const baseRoleStyle: CSSProperties = {
    fontSize: "14px",
    fontWeight: 500,
    color: palette.descriptionColor,
    marginBottom: "6px",
    ...roleStyle,
  };

  const baseBioStyle: CSSProperties = {
    fontSize: "13px",
    lineHeight: "1.4",
    color: palette.descriptionColor,
    marginBottom: "12px",
    ...bioStyle,
  };

  const baseButtonStyle: CSSProperties = {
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
    ...buttonStyle,
  };

  return (
    <div
      style={baseCardStyle}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img src={image} alt={name} style={baseImageStyle} />
      <h3 style={baseNameStyle}>{name}</h3>
      {role && <p style={baseRoleStyle}>{role}</p>}
      {bio && <p style={baseBioStyle}>{bio}</p>}
      <div style={{ display: "flex", gap: "10px" }}>
        <button style={baseButtonStyle} onClick={onFollow}>
          Follow
        </button>
        <button style={baseButtonStyle} onClick={onMessage}>
          Message
        </button>
      </div>
    </div>
  );
};
