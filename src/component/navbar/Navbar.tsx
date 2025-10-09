import React, { CSSProperties } from "react";
import { SearchBar } from "./SearchBar";
import { Logo } from "./Logo";
import { Links } from "./Links";
import { Profile } from "./Profile";
import { defaultPalettes } from "./Palettes";

export interface NavBarProps {
  logo?: React.ReactNode;
  variant?: keyof typeof defaultPalettes;
  
  links?: { label: string; href: string }[];
  sticky?: boolean;
  search?: boolean;
  searchPlaceholder?: string;
  searchButton?: boolean;
  onSearch?: (value: string) => void;
  style?: CSSProperties;
  logoStyle?: CSSProperties;
  linksContainerStyle?: CSSProperties;
  IndividuallinksStyle?: CSSProperties;
  searchstyle?: CSSProperties;
  searchInputStyle?: CSSProperties;
  serachButtonStyle?: CSSProperties;
  className?: string;
  logoClassname?: string;
  linksContainerClassname?: string;
  IndividuallinksClassname?: string;
  searchClassname?: string;
     trigger?: "live" | "manual";
         profileIcon?: React.ReactNode;
         profileStyle?: CSSProperties;
         profileOnClick?: () => void;
       children?: React.ReactNode;
}

export const Navbar: React.FC<NavBarProps> = ({
  logo = <span>MyLogo</span>,
  variant = "light",
  links = [],
  sticky = false,
  searchstyle,
  style,
  logoStyle,
  linksContainerStyle,
  IndividuallinksStyle,
     trigger,
     profileIcon,
      profileStyle,
      profileOnClick,
     children,

  onSearch,
  //   className,
  //   linksContainerClassname,
  //   IndividuallinksClassname,
  //   logoClassname,
}) => {
  const palette = defaultPalettes[variant] || defaultPalettes.modernLight;

  const navbarStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: palette.glass ? palette.glass.bg : palette.background,
    border: palette.glass
      ? palette.glass.border
      : `1px solid ${palette.border}`,
    backdropFilter: palette.glass?.backdropFilter,
    padding: "0.75rem 1.5rem",
    borderBottom: `1px solid ${palette.border}`,
    fontFamily: "Arial, sans-serif",
    position: sticky ? "sticky" : "relative",
    top: sticky ? 0 : undefined,
    zIndex: sticky ? 50 : undefined,
  };

  const getFinalNavbarStyle = (style?: CSSProperties): CSSProperties => ({
    ...navbarStyle,
    ...style,
  });
  return (
    <nav style={getFinalNavbarStyle(style)}>
      <Logo logo={logo} logoStyle={logoStyle} Palette={palette} />
      <SearchBar
        search={true}
        searchPlaceholder="Search something..."
        searchButton={true}
        trigger={trigger}
        onSearch={onSearch}
        searchstyle={searchstyle}
        Palette={palette}
      />

      <Links
        links={links}
        linksContainerStyle={linksContainerStyle}
        IndividuallinksStyle={IndividuallinksStyle}
        Palette={palette}
      />
      <Profile profileIcon={profileIcon}  onClick={profileOnClick} profileStyle={profileStyle} Palette={palette} />
      {children}
    </nav>
  );
};
