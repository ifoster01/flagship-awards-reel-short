import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";
import { GradientBackground } from "./GradientBackground";
import { StrokeLogoReveal } from "./StrokeLogoReveal";
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont("normal", {
  weights: ["300"],
  subsets: ["latin"],
});

export const Beat1Open: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Glow builds as strokes draw (~1.2s onward, gentle)
  const glowIntensity = interpolate(frame, [1.2 * fps, 3.5 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  // Gold line draws from center outward (2.5s - 4.5s)
  const lineWidth = interpolate(frame, [2.5 * fps, 4.5 * fps], [0, 200], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  const lineOpacity = interpolate(frame, [2.5 * fps, 3.5 * fps], [0, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // URL fades in after logo draws
  const urlOpacity = interpolate(frame, [3.5 * fps, 4.5 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  return (
    <AbsoluteFill>
      <GradientBackground accentOpacity={0.12} />
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <StrokeLogoReveal
            drawStart={8}
            drawDuration={85}
            glowIntensity={glowIntensity}
          />
          {/* Gold accent line */}
          <div
            style={{
              width: lineWidth,
              height: 1,
              backgroundColor: "rgba(0, 208, 132, 0.6)",
              opacity: lineOpacity,
            }}
          />
          {/* URL */}
          <div
            style={{
              fontFamily,
              fontSize: 36,
              fontWeight: 300,
              color: "rgba(255, 255, 255, 0.6)",
              letterSpacing: "0.2em",
              opacity: urlOpacity,
              marginTop: 16,
            }}
          >
            flagshiprtl.com
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
