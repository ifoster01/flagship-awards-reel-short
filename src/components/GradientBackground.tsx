import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";

type GradientBackgroundProps = {
  accentColor?: string;
  accentOpacity?: number;
};

export const GradientBackground: React.FC<GradientBackgroundProps> = ({
  accentColor = "108, 196, 223",
  accentOpacity = 0.15,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const gradientX = interpolate(frame, [0, durationInFrames], [30, 70], {
    extrapolateRight: "clamp",
  });

  const gradientY = interpolate(frame, [0, durationInFrames], [40, 60], {
    extrapolateRight: "clamp",
  });

  const accent2X = interpolate(frame, [0, durationInFrames], [70, 30], {
    extrapolateRight: "clamp",
  });

  return (
    <>
      <AbsoluteFill
        style={{
          background: `
            radial-gradient(ellipse at ${gradientX}% ${gradientY}%, rgba(${accentColor}, ${accentOpacity}) 0%, transparent 50%),
            radial-gradient(ellipse at ${accent2X}% 60%, rgba(15, 25, 50, 0.3) 0%, transparent 50%),
            #09090b
          `,
        }}
      />
      {/* Vignette overlay */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(0, 0, 0, 0.4) 100%)",
        }}
      />
    </>
  );
};
