import React, { CSSProperties } from "react";
import { defaultPalettes, Palette } from "./Palettes";

export interface ProfileProps {
  profileIcon?: React.ReactNode;           // flexible: img, icon, string, null, etc.
  profileStyle?: CSSProperties;            // user style applied to container + icon
  onClick?: () => void;                     // click handler (navigation etc.)
  Palette?: Palette;                        // optional color palette
}

export const Profile: React.FC<ProfileProps> = ({
  profileIcon = (
    <img
      src="https://via.placeholder.com/40"
      alt="profile"
      style={{ width: "40px", height: "40px", borderRadius: "50%" }}
    />
  ),
  profileStyle,
  onClick,
  Palette,
}) => {
  const currentPalette: Palette = Palette || defaultPalettes.modernLight;

  // Base circular container style
  const baseProfileStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    overflow: "hidden",
    cursor: "pointer",
    border: `2px solid ${currentPalette.primary}`, 
    boxShadow: " inset 0 2px 6px rgba(0,0,0,0.2)",     
    transition: "transform 0.2s, box-shadow 0.2s",
    backgroundColor: currentPalette.background,
    ...profileStyle,
  };

  // Merge icon style if it's a valid React element
  let iconElement: React.ReactNode = profileIcon;

  if (React.isValidElement(profileIcon)) {
    const element = profileIcon as React.ReactElement<{ style?: CSSProperties }>;
    iconElement = React.cloneElement(element, {
      style: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        ...(element.props.style || {}),
      },
    });
  }

  return (
    <div
      style={baseProfileStyle}
      onClick={onClick}
      onMouseEnter={e =>
        Object.assign((e.currentTarget as HTMLDivElement).style, {
          transform: "scale(1.1)",
          boxShadow: "inset 0 4px 12px rgba(0,0,0,0.3)",
        })
      }
      onMouseLeave={e =>
        Object.assign((e.currentTarget as HTMLDivElement).style, baseProfileStyle)
      }
    >
      {iconElement}
    </div>
  );
};
