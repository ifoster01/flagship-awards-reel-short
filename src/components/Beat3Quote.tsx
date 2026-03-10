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
  weights: ["300", "400"],
  subsets: ["latin"],
});

export const Beat3Quote: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Quote fades in 0.8-2.8s
  const quoteOpacity = interpolate(
    frame,
    [0.8 * fps, 2.8 * fps],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    },
  );
  const quoteY = interpolate(
    frame,
    [0.8 * fps, 2.8 * fps],
    [20, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    },
  );

  // Attribution fades in 3.5-4.5s
  const attributionOpacity = interpolate(
    frame,
    [3.5 * fps, 4.5 * fps],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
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
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            maxWidth: 1400,
            padding: "0 80px",
            textAlign: "center",
            gap: 48,
          }}
        >
          {/* Quote */}
          <div
            style={{
              fontFamily,
              fontSize: 40,
              fontWeight: 300,
              fontStyle: "italic",
              color: "rgba(255, 255, 255, 0.8)",
              letterSpacing: "0.01em",
              lineHeight: 1.5,
              opacity: quoteOpacity,
              transform: `translateY(${quoteY}px)`,
            }}
          >
            "What sets Flagship apart is that it doesn't just tell us what to
            stock — it shows us where we're placing our bets."
          </div>

          {/* Attribution */}
          <div
            style={{
              fontFamily,
              fontSize: 28,
              fontWeight: 400,
              color: "#00d084",
              letterSpacing: "0.05em",
              opacity: attributionOpacity,
              lineHeight: 1.5,
            }}
          >
            — Adam & Ryan Goldston, Co-Founders, Athletic Propulsion Labs (APL)
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
