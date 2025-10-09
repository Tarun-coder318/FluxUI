import React,{CSSProperties} from "react";




export interface LoaderProps{
type?:  "spinner" | "dots" | "bars" | "pulse" | "ring";
size?: number;
color?: string;
fullscreen?:boolean;
}


export const  Loader:React.FC<LoaderProps>=({
type = "spinner",
  size = 40,
  color = "#007bff",
 fullscreen= false,
})=>{


    const wapperStyle: CSSProperties= fullscreen?{
 position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(255,255,255,0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,

    }:{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
    }


     const renderLoader = () => {
    switch (type) {
      case "dots":
        return (
          <div style={{ display: "flex", gap: 6 }}>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: size / 5,
                  height: size / 5,
                  borderRadius: "50%",
                  background: color,
                  animation: `dotsBounce 1s infinite ease-in-out ${i * 0.2}s`,
                }}
              />
            ))}
          </div>
        );

      case "bars":
          const barCount = 5;
        const loaderStyle: CSSProperties = {
          display: "flex",
          gap: 6,
          alignItems: "flex-end",
        };
        const shapeStyle = (index: number): CSSProperties => ({
          width: size / 6,
          height: size,
          borderRadius: 4,
          background: `linear-gradient(135deg, ${color} 0%, #764ba2 100%)`,
          animation: `grow 1s ease-in-out ${index * 0.2}s infinite`,
        });
        return (
          <div style={loaderStyle}>
            {[...Array(barCount)].map((_, i) => (
              <div key={i} style={shapeStyle(i)} />
            ))}
          </div>
        );

      case "pulse":
        return (
          <div
            style={{
              width: size,
              height: size,
              borderRadius: "50%",
              background: color,
              opacity: 0.6,
              animation: "pulse 1.5s infinite",
            }}
          />
        );

      case "ring":
        return (
          <div
            style={{
              width: size,
              height: size,
              border: `${size / 10}px solid rgba(0,0,0,0.1)`,
              borderTop: `${size / 10}px solid ${color}`,
              borderRadius: "50%",
              animation: "spin 1s linear infinite",
            }}
          />
        );

      case "spinner":
      default:
        return (
          <div
            style={{
              width: size,
              height: size,
              border: `${size / 8}px solid rgba(0,0,0,0.1)`,
              borderTop: `${size / 8}px solid ${color}`,
              borderRadius: "50%",
              animation: "spin 1s linear infinite",
            }}
          />
        );
    }
  };


   return (
    <div style={wapperStyle}>
      {renderLoader()}

      <style>
        {`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes dotsBounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1); }
        }
   @keyframes grow {
          0%, 100% { height: ${size / 4}px; }
          50% { height: ${size / 2}px; }
        }

        @keyframes pulse {
          0% { transform: scale(0.9); opacity: 0.7; }
          50% { transform: scale(1.1); opacity: 1; }
          100% { transform: scale(0.9); opacity: 0.7; }
        }
      `}
      </style>
    </div>
  );



}