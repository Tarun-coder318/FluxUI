import React, { CSSProperties } from "react";
import { defaultPalettes, Palette } from "./Palettes";

export interface LogoPrpos {
  logo?: React.ReactNode;

  logoStyle?: CSSProperties;
  Palette?: Palette;
}

export const Logo: React.FC<LogoPrpos> = ({
  logo = <span>MyLogo</span>,
  logoStyle,
  Palette,
}) => {
  const currentPalette: Palette = Palette || defaultPalettes.modernLight;

  const baselogoStyle: CSSProperties = {
    fontWeight: "bold",
    fontSize: "1.25rem",
    color: currentPalette.text,
  };
  const getFinalLogoStyle = (logoStyle?: CSSProperties): CSSProperties => ({
    ...baselogoStyle,
    ...logoStyle,
  });

  return <div style={getFinalLogoStyle(logoStyle)}>{logo}</div>;
};
