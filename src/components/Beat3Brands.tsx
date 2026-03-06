import React from "react";
import {
  AbsoluteFill,
  Img,
  staticFile,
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

const BRANDS = [
  { name: "APL", file: "APL.png" },
  { name: "Eberjey", file: "Eberjey.png" },
  { name: "Hill House Home", file: "Hill House Home.png" },
  { name: "Tracksmith", file: "Tracksmith.png" },
  { name: "Mack Weldon", file: "Mack Weldon.png" },
  { name: "Taylor Stitch", file: "Taylor Stitch.png" },
  { name: "Public Rec", file: "Public Rec.png" },
  { name: "XCEL", file: "XCEL.png" },
  { name: "Margaux", file: "Margaux.png" },
  { name: "Ridge", file: "Ridge.png" },
  { name: "Bala", file: "Bala.png" },
];

export const Beat3Brands: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timing:
  // 0-0.5s: gradient settling
  // 0.5-4s: brands stagger in (0.5s apart)
  // 4-4.5s: all brands visible, hold
  // 4.5-5.5s: brands grid fades out
  // 5-6s: stat text fades in
  // 6-9.7s: stat holds

  const staggerDelay = 0.3 * fps; // 9 frames between each brand

  // Brands grid fade out
  const brandsGridOpacity = interpolate(
    frame,
    [4.5 * fps, 5.5 * fps],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Stats fade in
  const statsOpacity = interpolate(frame, [5 * fps, 6 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  const statsY = interpolate(frame, [5 * fps, 6 * fps], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  // URL fades in with brands grid, fades out with it
  const urlOpacity =
    interpolate(frame, [1.5 * fps, 2.2 * fps], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    }) *
    interpolate(frame, [4.5 * fps, 5.5 * fps], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill>
      <GradientBackground accentColor="108, 196, 223" accentOpacity={0.12} />

      {/* URL watermark */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          opacity: urlOpacity,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 36,
            fontWeight: 300,
            color: "rgba(255, 255, 255, 0.6)",
            letterSpacing: "0.2em",
          }}
        >
          flagshiprtl.com
        </div>
      </div>

      {/* Brand logos grid */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: brandsGridOpacity,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 260px)",
            gap: 24,
          }}
        >
          {BRANDS.map((brand, i) => {
            const brandStart = 0.5 * fps + i * staggerDelay;
            const brandOpacity = interpolate(
              frame,
              [brandStart, brandStart + 0.5 * fps],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.inOut(Easing.quad),
              },
            );
            const brandY = interpolate(
              frame,
              [brandStart, brandStart + 0.5 * fps],
              [12, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.quad),
              },
            );

            // Subtle glow that builds after card appears
            const glowOpacity = interpolate(
              frame,
              [brandStart + 0.5 * fps, brandStart + fps],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            );

            return (
              <div
                key={brand.name}
                style={{
                  opacity: brandOpacity,
                  transform: `translateY(${brandY}px)`,
                }}
              >
                <div
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: 16,
                    padding: "40px 32px",
                    height: 120,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: `0 4px 24px rgba(0, 0, 0, 0.3), 0 0 ${30 * glowOpacity}px rgba(0, 208, 132, ${0.03 * glowOpacity})`,
                  }}
                >
                  <Img
                    src={staticFile(brand.file)}
                    style={{
                      maxHeight: 48,
                      maxWidth: 200,
                      objectFit: "contain",
                    }}
                  />
                </div>
              </div>
            );
          })}
          {(() => {
            const i = BRANDS.length;
            const brandStart = 0.5 * fps + i * staggerDelay;
            const brandOpacity = interpolate(
              frame,
              [brandStart, brandStart + 0.5 * fps],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.inOut(Easing.quad),
              },
            );
            const brandY = interpolate(
              frame,
              [brandStart, brandStart + 0.5 * fps],
              [12, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.quad),
              },
            );
            return (
              <div
                style={{
                  opacity: brandOpacity,
                  transform: `translateY(${brandY}px)`,
                }}
              >
                <div
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: 16,
                    padding: "40px 32px",
                    height: 120,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily,
                      fontSize: 24,
                      fontWeight: 300,
                      color: "rgba(255, 255, 255, 0.5)",
                      letterSpacing: "0.02em",
                    }}
                  >
                    ...and others
                  </span>
                </div>
              </div>
            );
          })()}
        </div>
      </AbsoluteFill>

      {/* Stats */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontFamily,
            textAlign: "center",
            opacity: statsOpacity,
            transform: `translateY(${statsY}px)`,
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 300,
              color: "#ffffff",
              letterSpacing: "0.02em",
            }}
          >
            35+ brands.
          </div>
          <div
            style={{
              fontSize: 72,
              fontWeight: 300,
              color: "#00d084",
              letterSpacing: "0.02em",
              marginTop: 8,
            }}
          >
            $1B+ in inventory decisions.
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
