import React,{CSSProperties, useState} from "react";
import { defaultPalettes, Palette } from "./Palettes";


export interface LinksProps{
    links?: { label: string; href: string }[];
     linksContainerStyle?: CSSProperties;
  IndividuallinksStyle?: CSSProperties;
  Palette?: Palette;
}

export const Links: React.FC<LinksProps>=({
  links = [],
    linksContainerStyle,
    IndividuallinksStyle,
      Palette,
})=>{
  const currentPalette: Palette = Palette || defaultPalettes.modernLight;
 const [hover,setHover] = useState(false);
  
    const linksContainer: CSSProperties = {
      display: "flex",
      gap: "1rem ",
    };
    const Individuallinks: CSSProperties = {
      textDecoration: "none",
      color:currentPalette.text,
      fontSize: "0.95rem",
      transition: "color 0.2s",
    };

    const getFinalLinksStyle = (
        linksContainerStyle?: CSSProperties
      ): CSSProperties => ({
        ...linksContainer,
        ...linksContainerStyle,
      });
    
      const getFinalLinkStyle = (
        IndividuallinksStyle?: CSSProperties
      ): CSSProperties => ({
        ...Individuallinks,
        ...IndividuallinksStyle,
      });



      return(
         <div style={getFinalLinksStyle(linksContainerStyle)}>
        {links.map((link, i) => (
          <a
            key={i}
            href={link.href}
            style={{...getFinalLinkStyle(IndividuallinksStyle), color: hover? currentPalette.primary : currentPalette.text,}}
               onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          >
            {link.label}
          </a>
        ))}
      </div>
      );


}