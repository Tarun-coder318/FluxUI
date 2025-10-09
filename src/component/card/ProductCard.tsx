import React, { CSSProperties, useState } from "react";
import { defaultPalettes } from "./Palettes";

export interface ProductCardProps {
  variant?: keyof typeof defaultPalettes;
  title: string;
  description?: string;
  price: number | string;
  rating?: number; // out of 5
  image: string;
  onAddToCart?: () => void;
  onBuyNow?: () => void;
  style?: CSSProperties;
  imageStyle?: CSSProperties;
  titleStyle?: CSSProperties;
  descriptionStyle?: CSSProperties;
  priceStyle?: CSSProperties;
  ratingStyle?: CSSProperties;
  buttonStyle?: CSSProperties;
    addToCartIcon?: React.ReactNode;
    buyNowIcon?: React.ReactNode;
}

export const ProductCard: React.FC<ProductCardProps> = ({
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
    buyNowIcon,
}) => {
  const [hover, setHover] = useState(false);
  const palette = defaultPalettes[variant] || defaultPalettes.light;

  const baseCardStyle: CSSProperties = {
    width: "280px",
    minHeight: "400px",
    height: "450px",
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
    justifyContent: "flex-start",
    textAlign: "center",
    gap: "8px",
    cursor: "pointer",
    transition: palette.cardTransition || "all 0.3s ease",
    transform: hover ? palette.cardTransform : "scale(1)",
    ...style,
  };

  const baseImageStyle: CSSProperties = {
    width: "100%",
    height: "180px",
    borderRadius: "10px",
    objectFit: "cover",
    marginBottom: "10px",
    transition: palette.imageTransition,
    transform: hover ? palette.imageTransform : "scale(1)",
    ...imageStyle,
  };

  const baseTitleStyle: CSSProperties = {
    fontSize: "18px",
    fontWeight: 600,
    color: palette.titleColor,
    marginBottom: "4px",
    ...titleStyle,
  };

  const baseDescriptionStyle: CSSProperties = {
    fontSize: "13px",
    lineHeight: "1.4",
    color: palette.descriptionColor,
    marginBottom: "6px",
    ...descriptionStyle,
  };

  const basePriceStyle: CSSProperties = {
    fontSize: "16px",
    fontWeight: 700,
    color: palette.buttonBg,
    marginBottom: "6px",
    ...priceStyle,
  };

  const baseRatingStyle: CSSProperties = {
    fontSize: "14px",
    color: "#FFD700", // gold stars
    marginBottom: "12px",
    ...ratingStyle,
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
      <img src={image} alt={title} style={baseImageStyle} />
      <h3 style={baseTitleStyle}>{title}</h3>
      {description && <p style={baseDescriptionStyle}>{description}</p>}
      <p style={basePriceStyle}>${price}</p>
      {rating !== undefined && (
        <p style={baseRatingStyle}>
          {"★".repeat(Math.round(rating)) + "☆".repeat(5 - Math.round(rating))}
        </p>
      )}
      <div style={{ display: "flex", gap: "10px" }}>
        <button style={baseButtonStyle} onClick={onAddToCart}>
          Add to Cart {addToCartIcon}
        </button>
        <button style={baseButtonStyle} onClick={onBuyNow}>
          Buy Now {buyNowIcon}
        </button>
      </div>
    </div>
  );
};
