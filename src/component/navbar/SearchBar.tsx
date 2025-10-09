import React, { useState, CSSProperties } from "react";
import { defaultPalettes, Palette } from "./Palettes";
import { FaSearch } from "react-icons/fa";

export interface SearchBarProps {
  search?: boolean;
  searchPlaceholder?: string;
  searchButton?: boolean;
  onSearch?: (value: string) => void;
  searchstyle?: CSSProperties;
  searchInputStyle?: CSSProperties;
  serachButtonStyle?: CSSProperties;
  searchClassname?: string;
  Palette?: Palette;
   trigger?: "live" | "manual";
}

export const SearchBar: React.FC<SearchBarProps> = ({
  search = false,
  searchPlaceholder,
  searchButton = false,
  onSearch,
  searchstyle,
  searchInputStyle,
  serachButtonStyle,
  Palette,
  trigger = "manual",
}) => {
  const currentPalette: Palette = Palette || defaultPalettes.modernLight;

  const [searchValue, setSearchValue] = useState("");
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  
  const handelSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    if (trigger==="live" &&onSearch) {
      onSearch(value);
    }
  };

  const BaseSearch = {
    container: {
      display: "flex",
      maxWidth: "450px",
      borderRadius: "30px",
      border: `1px solid ${currentPalette.inputBorder}`,
      overflow: "hidden",
      boxShadow: `
          inset 0 6px 15px rgba(0, 0, 0, 0.15), 
          inset 0 -3px 6px rgba(0, 0, 0, 0.08), 
          0 2px 5px rgba(0, 0, 0, 0.1)         
        `,
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      backgroundColor: currentPalette.inputBg,
    },
    containerHover: {
      transform: "scale(1.02)",
      boxShadow: `inset 0 6px 20px ${currentPalette.primary}33, 0 4px 12px ${currentPalette.primary}33`,
    },
    input: {
      flexGrow: 1,
      padding: "1px 30px",
      border: "none",
      outline: "none",
      fontSize: "16px",
      backgroundColor: currentPalette.inputBg,
      color: currentPalette.inputText,
      boxShadow: "inset 0 2px 5px rgba(0,0,0,0.08)",
      transition: "all 0.3s ease",
    },
    inputFocusEffect: {
      backgroundColor: currentPalette.inputBg,
      border: "none",
      outline: "none",
      boxShadow: `inset 0 0 5px ${currentPalette.primary}88, inset 0 0 10px ${currentPalette.primary}55`,
    },
    button: {
      background: currentPalette.primary,
      color: currentPalette.primaryContrast,
      border: "none",
      padding: "10px 18px",
      minWidth: "80px",
      cursor: "pointer",
      fontSize: "16px",
    //   transition: "all 0.3s ease",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderTopRightRadius: "30px",
      borderBottomRightRadius: "30px",
        boxShadow: `
          inset 0 6px 15px rgba(0, 0, 0, 0.15), 
          inset 0 -3px 6px rgba(0, 0, 0, 0.08), 
          0 2px 5px rgba(0, 0, 0, 0.1)         
        `,
    },
    buttonHover: {
      background: `linear-gradient(135deg, ${currentPalette.primary}aa, ${currentPalette.primary}ff)`,
      transform: "translateY(-2px)",
       boxShadow: `inset 0 0 5px ${currentPalette.primary}88, inset 0 0 10px ${currentPalette.primary}55`,
    },

    buttonActive: {
      transform: "scale(1.2)",
    },
    icon: {
      marginLeft: "6px",
      fontSize: "18px",
      transition: "transform 0.3s ease",
    },
    iconHover: {
      transform: "rotate(20deg) scale(1.2)",
    },
  };

  const getFinalSearch = (
    Searchstyle?: CSSProperties,
    hover?: boolean
  ): CSSProperties => ({
    ...BaseSearch.container,
    ...(hover ? BaseSearch.containerHover : {}),
    ...Searchstyle,
  });

  const getFinalSearchInput = (
    searchInputStyle?: CSSProperties,
    focus?: boolean
  ): CSSProperties => ({
    ...BaseSearch.input,
    ...(focus ? BaseSearch.inputFocusEffect : {}),
    ...searchInputStyle,
  });

  const getFinalSearchButton = (
    searchButtonStyle?: CSSProperties,
    hover?: boolean
  ): CSSProperties => ({
    ...BaseSearch.button,
    ...(hover ? BaseSearch.buttonHover : {}),
    ...searchButtonStyle,
  });

  return (
    <>
      {search && (
        <div
          style={{
            ...getFinalSearch(searchstyle, hover),
            position: "relative",
          }}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <FaSearch
            style={{
              position: "absolute",
              left: "4px",
              fontSize: "20px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "#9ca3af",
              pointerEvents: "none",
            }}
          />
          <input
            type="text"
            placeholder={searchPlaceholder || "Search..."}
            value={searchValue}
            onChange={handelSearch}
            onKeyDown={(e) => e.key === "Enter" && onSearch?.(searchValue)}
            style={getFinalSearchInput(searchInputStyle, focus)}
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
          />
          {searchButton && (
            <button
              onClick={() => onSearch?.(searchValue)}
              style={getFinalSearchButton(serachButtonStyle)}
            >
              Search
            </button>
          )}
        </div>
      )}
    </>
  );
};
