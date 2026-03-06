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
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont("normal", {
  weights: ["300"],
  subsets: ["latin"],
});

export const Beat5Close: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo fade in (0-0.8s)
  const logoOpacity = interpolate(frame, [0, 0.8 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  // Breathing scale, dampened before explosion
  const breathe = Math.sin((frame / fps) * 1.2) * 0.008;
  const breatheDampen = interpolate(frame, [3.2 * fps, 4 * fps], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const logoScale = 1 + breathe * breatheDampen;

  // Glow: builds then fades before explosion
  const glowIntensity =
    interpolate(frame, [0.3 * fps, 1.2 * fps], [0, 0.8], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [3.2 * fps, 4 * fps], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // Line: draws in then fades out
  const lineWidth = interpolate(frame, [0.6 * fps, 1.5 * fps], [0, 160], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const lineOpacity =
    interpolate(frame, [0.6 * fps, 1 * fps], [0, 0.5], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [2.8 * fps, 3.8 * fps], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // URL: fades in quickly, stays visible, fades out before explosion
  const urlOpacity =
    interpolate(frame, [0.5 * fps, 1 * fps], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    }) *
    interpolate(frame, [3.5 * fps, 4.2 * fps], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    });

  return (
    <AbsoluteFill>
      <GradientBackground accentColor="108, 196, 223" accentOpacity={0.15} />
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
          <div
            style={{
              opacity: logoOpacity,
              transform: `scale(${logoScale})`,
            }}
          >
            <ParticleLogoReveal
              explodeStart={Math.round(4.2 * fps)}
              explodeDuration={55}
              glowIntensity={glowIntensity}
            />
          </div>
          {/* Gold accent line */}
          <div
            style={{
              width: lineWidth,
              height: 1,
              backgroundColor: "rgba(0, 208, 132, 0.5)",
              opacity: lineOpacity,
            }}
          />
          {/* URL */}
          <div
            style={{
              fontFamily,
              fontSize: 24,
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
