export type Palette = {
  background: string;
  text: string;
  border: string;
  primary: string;
  primaryContrast: string;
  inputBg: string;
  inputText: string;
  inputBorder: string;
  shadow: string;
  insetShadow?: string;
  glass?: {
    bg: string;
    border: string;
    backdropFilter?: string;
  } | null;
};

export const defaultPalettes: Record<string, Palette> = {
  
  modernLight: {
    background: "#fcfcfc", 
    text: "#334155",      
    border: "#e2e8f0",    
    primary: "#3b82f6",   
    primaryContrast: "#ffffff",
    inputBg: "#ffffff",
    inputText: "#334155",
    inputBorder: "#cbd5e1",
    shadow: "0 4px 10px rgba(0, 0, 0, 0.04)", 
    insetShadow: "inset 0 2px 4px rgba(0, 0, 0, 0.02)",
    glass: null,
  },


  dark: {
    background: "#1e293b", 
    text: "#e2e8f0",       
    border: "rgba(255,255,255,0.1)",
    primary: "#60a5fa",    
    primaryContrast: "#1e293b",
    inputBg: "rgba(255,255,255,0.05)",
    inputText: "#e2e8f0",
    inputBorder: "rgba(255,255,255,0.15)",
    shadow: "0 4px 15px rgba(0, 0, 0, 0.4)",
    insetShadow: "inset 0 3px 6px rgba(0,0,0,0.5)",
    glass: null,
  },


  softEmerald: {
    background: "#f0fdf4", 
    text: "#064e3b",      
    border: "#d1fae5",
    primary: "#10b981",  
    primaryContrast: "#ffffff",
    inputBg: "#ffffff",
    inputText: "#064e3b",
    inputBorder: "#a7f3d0",
    shadow: "0 4px 10px rgba(16, 185, 129, 0.1)",
    insetShadow: "inset 0 2px 4px rgba(0,0,0,0.01)",
    glass: null,
  },
  

  glass: {
    background: "rgba(255,255,255,0.15)",
    text: "#ffffff",
    border: "rgba(255,255,255,0.4)",
    primary: "#90e0ef",  
    primaryContrast: "#0b1220",
    inputBg: "rgba(255,255,255,0.2)",
    inputText: "#ffffff",
    inputBorder: "rgba(255,255,255,0.5)",
    shadow: "0 8px 30px 0 rgba(31, 38, 135, 0.15)", 
    insetShadow: "inset 0 4px 10px rgba(255,255,255,0.2)",
    glass: {
      bg: "rgba(255,255,255,0.1)",
      border: "1px solid rgba(255,255,255,0.3)",
      backdropFilter: "blur(12px)", 
    },
  },

  lofi: {
    background: "#fefdfa", 
    text: "#524b45",      
    border: "#e0d0c0",    
    primary: "#cc9966",   
    primaryContrast: "#ffffff",
    inputBg: "#ffffff",
    inputText: "#524b45",
    inputBorder: "#c6b093",
    shadow: "0 2px 6px rgba(0, 0, 0, 0.05)",
    insetShadow: "inset 0 1px 3px rgba(0,0,0,0.03)",
    glass: null,
  },
  

  sunset: {
    background: "#fcf9ff", 
    text: "#5a3a80",
    border: "#e8dfff",
    primary: "#a855f7",   
    primaryContrast: "#ffffff",
    inputBg: "#ffffff",
    inputText: "#5a3a80",
    inputBorder: "#d8b4fe",
    shadow: "0 4px 10px rgba(168, 85, 247, 0.1)",
    insetShadow: "inset 0 2px 4px rgba(0,0,0,0.02)",
    glass: null,
  },
  
  
};