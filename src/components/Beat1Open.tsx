import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";
import { GradientBackground } from "./GradientBackground";
import { ParticleLogoReveal } from "./ParticleLogoReveal";

export const Beat1Open: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Glow builds after particles assemble (~1s onward)
  const glowIntensity = interpolate(frame, [1 * fps, 2.5 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  // Gold line draws from center outward (1.5s - 3.5s)
  const lineWidth = interpolate(frame, [1.5 * fps, 3.5 * fps], [0, 200], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  const lineOpacity = interpolate(frame, [1.5 * fps, 2.5 * fps], [0, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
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
          <ParticleLogoReveal
            assembleStart={8}
            assembleDuration={30}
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
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
