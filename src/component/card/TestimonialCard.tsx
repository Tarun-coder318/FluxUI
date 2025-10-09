import React, { CSSProperties, useState } from "react";
import { defaultPalettes } from "./Palettes";

export interface TestimonialCardProps {
  variant?: keyof typeof defaultPalettes;
  name: string;
  role?: string;
  testimonial: string;
  rating?: number; // optional stars out of 5
  image: string;
  style?: CSSProperties;
  imageStyle?: CSSProperties;
  nameStyle?: CSSProperties;
  roleStyle?: CSSProperties;
  testimonialStyle?: CSSProperties;
  ratingStyle?: CSSProperties;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({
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
  ratingStyle,
}) => {
  const [hover, setHover] = useState(false);
  const palette = defaultPalettes[variant] || defaultPalettes.light;

  const baseCardStyle: CSSProperties = {
    width: "300px",
    minHeight: "250px",
    height: "350px",
    borderRadius: "16px",
    padding: "20px",
    background: hover ? palette.cardHoverBg : palette.cardBg,
    backgroundImage: palette.gradientBg,
    boxShadow: hover
      ? palette.shadowHover || "0 12px 24px rgba(0,0,0,0.2)"
      : "0 4px 8px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    gap: "10px",
    cursor: "pointer",
    transition: palette.cardTransition || "all 0.3s ease",
    transform: hover ? palette.cardTransform : "scale(1)",
    ...style,
  };

  const baseImageStyle: CSSProperties = {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    objectFit: "cover",
    border: `2px solid ${palette.buttonBg}`,
    transition: palette.imageTransition,
    transform: hover ? palette.imageTransform : "scale(1)",
    ...imageStyle,
  };

  const baseNameStyle: CSSProperties = {
    fontSize: "16px",
    fontWeight: 600,
    color: palette.titleColor,
    ...nameStyle,
  };

  const baseRoleStyle: CSSProperties = {
    fontSize: "13px",
    fontWeight: 500,
    color: palette.descriptionColor,
    marginBottom: "8px",
    ...roleStyle,
  };

  const baseTestimonialStyle: CSSProperties = {
    fontSize: "14px",
    lineHeight: 1.5,
    color: palette.descriptionColor,
    fontStyle: "italic",
    marginBottom: "8px",
    ...testimonialStyle,
  };

  const baseRatingStyle: CSSProperties = {
    fontSize: "14px",
    color: "#FFD700", // gold stars
    ...ratingStyle,
  };

  return (
    <div
      style={baseCardStyle}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img src={image} alt={name} style={baseImageStyle} />
      <h4 style={baseNameStyle}>{name}</h4>
      {role && <p style={baseRoleStyle}>{role}</p>}
      <p style={baseTestimonialStyle}>"{testimonial}"</p>
      {rating !== undefined && (
        <p style={baseRatingStyle}>
          {"★".repeat(Math.round(rating)) + "☆".repeat(5 - Math.round(rating))}
        </p>
      )}
    </div>
  );
};
