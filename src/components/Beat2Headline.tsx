import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";
import { GradientBackground } from "./GradientBackground";
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont("normal", {
  weights: ["300"],
  subsets: ["latin"],
});

export const Beat2Headline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headlineOpacity = interpolate(
    frame,
    [0.8 * fps, 2.5 * fps],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    },
  );
  const headlineY = interpolate(
    frame,
    [0.8 * fps, 2.5 * fps],
    [20, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    },
  );

  return (
    <AbsoluteFill>
      <GradientBackground accentOpacity={0.1} />
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            padding: "0 80px",
            textAlign: "center",
            opacity: headlineOpacity,
            transform: `translateY(${headlineY}px)`,
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 64,
              fontWeight: 300,
              color: "#ffffff",
              letterSpacing: "0.01em",
              lineHeight: 1.3,
            }}
          >
            Inventory decisions shouldn't keep you up at night.
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
