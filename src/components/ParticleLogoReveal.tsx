import React, { useEffect, useMemo, useState } from "react";
import {
  useCurrentFrame,
  interpolate,
  Easing,
  staticFile,
  Img,
  delayRender,
  continueRender,
} from "remotion";

// Seeded PRNG (mulberry32) for deterministic particle positions
function createRng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Particle = {
  tx: number;
  ty: number;
  sx: number;
  sy: number;
  delay: number;
  size: number;
  maxOpacity: number;
};

const SVG_W = 401;
const SVG_H = 71;
const DISPLAY_H = 160;
const DISPLAY_W = (SVG_W / SVG_H) * DISPLAY_H;
const PARTICLE_COUNT = 400;

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

type Props = {
  assembleStart?: number;
  assembleDuration?: number;
  explodeStart?: number;
  explodeDuration?: number;
  glowIntensity?: number;
};

export const ParticleLogoReveal: React.FC<Props> = ({
  assembleStart,
  assembleDuration = 60,
  explodeStart,
  explodeDuration = 90,
  glowIntensity = 0,
}) => {
  const frame = useCurrentFrame();
  const [handle] = useState(() => delayRender("Sampling SVG pixels"));
  const [targets, setTargets] = useState<{ x: number; y: number }[]>([]);

  const isAssembling = assembleStart !== undefined;
  const isExploding = explodeStart !== undefined;

  // Sample pixel positions from the SVG on mount
  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = SVG_W;
    canvas.height = SVG_H;
    const ctx = canvas.getContext("2d")!;
    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, SVG_W, SVG_H);
      const data = ctx.getImageData(0, 0, SVG_W, SVG_H).data;
      const pts: { x: number; y: number }[] = [];
      for (let y = 0; y < SVG_H; y += 2) {
        for (let x = 0; x < SVG_W; x += 2) {
          if (data[(y * SVG_W + x) * 4 + 3] > 128) {
            pts.push({ x, y });
          }
        }
      }
      setTargets(pts);
      continueRender(handle);
    };
    img.onerror = () => continueRender(handle);
    img.src = staticFile("Flagship.svg");
  }, [handle]);

  // Generate particles with deterministic random positions
  const particles = useMemo<Particle[]>(() => {
    if (!targets.length) return [];
    const rng = createRng(42);
    return Array.from({ length: PARTICLE_COUNT }, () => {
      const t = targets[Math.floor(rng() * targets.length)];
      const angle = rng() * Math.PI * 2;
      const dist = 80 + rng() * 300;
      return {
        tx: (t.x / SVG_W) * DISPLAY_W,
        ty: (t.y / SVG_H) * DISPLAY_H,
        sx: (t.x / SVG_W) * DISPLAY_W + Math.cos(angle) * dist,
        sy: (t.y / SVG_H) * DISPLAY_H + Math.sin(angle) * dist,
        delay: rng() * 0.4,
        size: 0.5 + rng() * 2,
        maxOpacity: 0.3 + rng() * 0.7,
      };
    });
  }, [targets]);

  // Derived timing
  const assembleEnd = isAssembling ? assembleStart + assembleDuration : 0;
  const explodeEnd = isExploding ? explodeStart + explodeDuration : Infinity;

  // SVG opacity: product of assembly reveal and explosion hide
  const assemblyReveal = isAssembling
    ? interpolate(frame, [assembleEnd, assembleEnd + 20], [0, 1], CLAMP)
    : 1;
  const explosionHide = isExploding
    ? interpolate(frame, [explodeStart, explodeStart + 5], [1, 0], CLAMP)
    : 1;
  const svgOpacity = assemblyReveal * explosionHide;

  // Particles container opacity
  const assemblyParticles = isAssembling
    ? interpolate(frame, [assembleEnd, assembleEnd + 20], [1, 0], CLAMP)
    : 0;
  const explosionParticles =
    isExploding && frame >= explodeStart
      ? interpolate(frame, [explodeStart, explodeStart + 5], [0, 1], CLAMP) *
        interpolate(
          frame,
          [explodeEnd - 30, explodeEnd],
          [1, 0],
          CLAMP,
        )
      : 0;
  const particlesOpacity = Math.max(assemblyParticles, explosionParticles);

  // Determine phase for particle positioning
  const inAssemblyPhase = isAssembling && frame < assembleEnd + 20;
  const inExplosionPhase = isExploding && frame >= explodeStart;

  return (
    <div
      style={{
        position: "relative",
        width: DISPLAY_W,
        height: DISPLAY_H,
        filter:
          glowIntensity > 0
            ? `drop-shadow(0 0 ${40 * glowIntensity}px rgba(0, 208, 132, ${0.4 * glowIntensity})) drop-shadow(0 0 ${80 * glowIntensity}px rgba(0, 208, 132, ${0.2 * glowIntensity}))`
            : "none",
      }}
    >
      {/* Animated particles */}
      {particlesOpacity > 0 && (
        <svg
          width={DISPLAY_W}
          height={DISPLAY_H}
          viewBox={`0 0 ${DISPLAY_W} ${DISPLAY_H}`}
          style={{
            position: "absolute",
            overflow: "visible",
            opacity: particlesOpacity,
          }}
        >
          {particles.map((p, i) => {
            let x: number;
            let y: number;
            let alpha: number;
            let size: number;

            if (inAssemblyPhase) {
              // Assembly: scattered -> target
              const pStart = assembleStart! + p.delay * assembleDuration;
              const pEnd = pStart + assembleDuration * (1 - p.delay);
              const progress = interpolate(frame, [pStart, pEnd], [0, 1], {
                ...CLAMP,
                easing: Easing.out(Easing.cubic),
              });
              alpha = interpolate(
                frame,
                [pStart - 5, pStart + 10],
                [0, p.maxOpacity],
                CLAMP,
              );
              x = p.sx + (p.tx - p.sx) * progress;
              y = p.sy + (p.ty - p.sy) * progress;
              size = p.size * (1 - progress * 0.3);
            } else if (inExplosionPhase) {
              // Explosion: target -> scattered
              const pStart = explodeStart! + p.delay * explodeDuration;
              const pEnd = pStart + explodeDuration * (1 - p.delay);
              const progress = interpolate(frame, [pStart, pEnd], [0, 1], {
                ...CLAMP,
                easing: Easing.out(Easing.quad),
              });
              alpha =
                p.maxOpacity *
                interpolate(
                  frame,
                  [explodeEnd - 30, explodeEnd],
                  [1, 0],
                  CLAMP,
                );
              x = p.tx + (p.sx - p.tx) * progress;
              y = p.ty + (p.sy - p.ty) * progress;
              size = p.size * (0.7 + progress * 0.3);
            } else {
              // Between phases: at target, invisible
              x = p.tx;
              y = p.ty;
              alpha = 0;
              size = p.size * 0.7;
            }

            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={size}
                fill={`rgba(255, 255, 255, ${alpha})`}
              />
            );
          })}
        </svg>
      )}
      {/* Crisp SVG logo */}
      <Img
        src={staticFile("Flagship.svg")}
        style={{
          position: "absolute",
          height: DISPLAY_H,
          opacity: svgOpacity,
        }}
      />
    </div>
  );
};
