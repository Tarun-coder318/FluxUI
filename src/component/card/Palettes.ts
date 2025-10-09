export type Palette = {
  cardBg?: string; // normal background
  cardHoverBg?: string; // background on hover
  titleColor?: string; // title text color
  descriptionColor?: string; // description text color
  buttonBg?: string; // button background
  buttonHoverBg?: string; // button background on hover
  buttonTextColor?: string; // button text color
  gradientBg?: string; // optional gradient background
  cardTransform?: string; // e.g., "scale(1.05) rotate(2deg)"
  cardTransition?: string; // e.g., "all 0.3s ease-in-out"
  shadowHover?: string; // e.g., "0 12px 24px rgba(0,0,0,0.2)"
  imageTransform?: string; // e.g., "scale(1.1)"
  imageTransition?: string; // e.g., "all 0.3s ease"
  buttonTransform?: string; // e.g., "translateY(-2px)"
  buttonTransition?: string;
};


export const defaultPalettes: Record<string, Palette> = {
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
    buttonTransition: "all 0.2s ease",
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
    buttonTransition: "all 0.25s ease",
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
    buttonTransition: "all 0.2s ease",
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
    buttonTransition: "all 0.2s ease",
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
    buttonTransition: "all 0.25s ease",
  },
};
