import React from "react";
import { Img, staticFile } from "remotion";

type FlagshipLogoProps = {
  opacity?: number;
  scale?: number;
  glowIntensity?: number;
};

export const FlagshipLogo: React.FC<FlagshipLogoProps> = ({
  opacity = 1,
  scale = 1,
  glowIntensity = 0,
}) => {
  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale})`,
        filter:
          glowIntensity > 0
            ? `drop-shadow(0 0 ${40 * glowIntensity}px rgba(0, 208, 132, ${0.4 * glowIntensity})) drop-shadow(0 0 ${80 * glowIntensity}px rgba(0, 208, 132, ${0.2 * glowIntensity}))`
            : "none",
      }}
    >
      <Img
        src={staticFile("Flagship.svg")}
        style={{ height: 80 }}
      />
    </div>
  );
};
