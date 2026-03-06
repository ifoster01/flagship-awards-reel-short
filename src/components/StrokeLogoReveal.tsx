import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  useCurrentFrame,
  interpolate,
  Easing,
  delayRender,
  continueRender,
} from "remotion";

// Each letter path extracted from Flagship.svg, grouped for staggered animation
const LETTER_PATHS = [
  {
    // F
    d: "M17.142 17.4843V31.659H35.1089V37.2118H17.142V57.6601H11.1674V11.9316H39.0862V17.4843H17.142Z",
  },
  {
    // L
    d: "M77.8638 52.1073V57.6601H49.8245V11.9316H55.8379V52.1073H77.8638Z",
  },
  {
    // A (compound path with hole)
    d: "M115.541 44.6575H96.9085L92.3857 57.6601H85.8612L102.226 11.9316H110.211L126.584 57.6601H120.068L115.541 44.6575ZM113.608 39.1048L106.225 17.8764L98.8416 39.1048H113.608Z",
  },
  {
    // G
    d: "M151.423 34.273H171.379V57.6601H166.929L166.199 51.7152C164.804 53.8329 162.892 55.5751 160.638 56.7841C158.383 57.993 155.856 58.6303 153.287 58.6382C140.711 58.6382 132.322 48.0557 132.322 34.7959C132.322 21.4686 140.711 10.9619 153.287 10.9619C166.929 10.9619 171.722 23.5682 171.722 23.5682L166.396 26.3762C166.396 26.3762 163.338 16.8392 153.287 16.8392C145.169 16.8392 138.645 25.2715 138.645 34.8044C138.645 44.3369 145.169 52.7693 153.287 52.7693C161.405 52.7693 166.263 46.6264 166.263 39.8342H151.423V34.273Z",
  },
  {
    // S
    d: "M197.755 58.9209C197.36 58.9209 196.961 58.9209 196.557 58.8871C190.144 58.4949 183.384 55.3665 180.343 48.2204C180.265 48.0432 185.763 45.3785 185.763 45.3785C187.447 49.2616 191.802 52.7357 196.982 52.7357C200.07 52.7357 202.704 52.1161 204.525 50.4337C205.886 49.1688 206.806 47.8239 206.806 45.876C206.806 40.9178 202.386 38.4177 195.78 34.9521C190.239 32.0428 183.753 29.0493 183.753 22.1096C183.753 15.7053 189.766 10.979 196.446 10.979C202.888 10.979 206.964 14.0146 209.116 17.864L203.726 20.2588L203.752 20.3051C203.679 20.166 201.935 16.8647 196.364 16.8647C193.048 16.8647 190.351 18.9222 190.351 22.1096C190.351 24.9218 193.233 26.8486 198.64 29.6987C204.903 32.9873 213.029 37.0813 213.029 45.8889C213.029 49.4514 211.35 52.5839 208.786 54.9493C206.024 57.5001 202.051 58.9209 197.755 58.9209Z",
  },
  {
    // H
    d: "M258.227 11.9316V57.6601H252.24V37.2118H228.934V57.6601H222.959V11.9316H228.934V31.659H252.227V11.9316H258.227Z",
  },
  {
    // I
    d: "M278.926 11.9316V57.6601H272.87V11.9316H278.926Z",
  },
  {
    // P
    d: "M324.846 28.2483C324.854 31.4518 323.898 34.5864 322.096 37.259C320.297 39.9319 317.735 42.0245 314.73 43.2746H299.555V57.6475H293.568V11.9317H308.207C310.39 11.9267 312.558 12.3452 314.576 13.1632C316.595 13.9812 318.432 15.1826 319.979 16.6985C321.522 18.2144 322.75 20.015 323.585 21.9969C324.42 23.9789 324.848 26.1033 324.846 28.2483ZM318.523 28.1849C318.523 22.8937 314.928 17.4717 308.872 17.4717H299.555V37.7093H312.665C315.461 36.2967 318.523 33.4215 318.523 28.1975V28.1849Z",
  },
];

// RTL mark paths (flag + letters, treated as a single group)
const RTL_PATHS = [
  {
    // Flag icon
    d: "M389.077 30.1373L380.225 21.0811L387.858 14.4238L388.415 13.9516C388.456 13.9166 388.489 13.8711 388.509 13.8199C388.528 13.7686 388.533 13.7134 388.522 13.6598C388.511 13.6062 388.487 13.5562 388.451 13.5148C388.415 13.4735 388.369 13.4423 388.316 13.4245C388.028 13.3234 387.701 13.2137 387.564 13.1758L385.064 12.4801C384.554 12.3368 372.337 9.02709 359.337 12.4801C347.631 15.5832 337.862 12.5434 337.774 12.5138L335.884 11.9025L335.159 11.6622C335.132 11.6529 335.101 11.6501 335.074 11.6541C335.044 11.6581 335.016 11.6688 334.992 11.6852C334.97 11.7017 334.95 11.7234 334.937 11.7487C334.923 11.7741 334.915 11.8022 334.915 11.8308C334.915 12.0838 334.915 12.4464 334.915 12.594V29.3449C334.915 29.3801 334.926 29.4145 334.945 29.4432C334.967 29.4718 334.997 29.4934 335.03 29.5049L336.401 29.9265C336.692 30.0194 341.416 31.5202 348.362 31.5202C352.443 31.5237 356.508 30.9992 360.45 29.9604C372.144 26.8614 383.76 29.9224 383.875 29.9604L388.355 31.1999L389.462 31.5161C389.528 31.5338 389.596 31.5314 389.657 31.509C389.72 31.4866 389.775 31.4454 389.813 31.3913C389.849 31.3372 389.868 31.2731 389.868 31.2075C389.865 31.1422 389.843 31.0792 389.802 31.027L389.077 30.1373ZM378.14 24.7238C371.859 23.859 365.462 24.2476 359.337 25.8664C352.8 27.5753 345.939 27.72 339.334 26.288V17.2612C346.338 18.6353 353.569 18.4044 360.466 16.5866C368.06 14.5713 375.602 15.1658 379.772 15.7814L373.608 20.5878L378.14 24.7238Z",
  },
  {
    // R
    d: "M349.381 44.7459C349.381 40.3231 346.527 37.7344 341.756 37.7344H334.931V57.6346H339.32V51.5297H342.124L345.382 57.6346H350.26L346.371 50.4081C347.285 49.7596 348.035 48.9098 348.557 47.9267C349.082 46.9439 349.362 45.8546 349.381 44.7459ZM344.863 44.8218C344.863 46.2637 344.003 47.1618 343.281 47.3516H339.32V41.9127H341.968C343.858 41.9127 344.863 42.8865 344.863 44.8218Z",
  },
  {
    // T
    d: "M353.627 41.9127H359.293V57.6346H363.682V41.9127H369.348V37.7344H353.627V41.9127Z",
  },
  {
    // L (small)
    d: "M378.967 37.7344H374.581V57.6346H388.234V53.4565H378.967V37.7344Z",
  },
];

const ALL_GROUPS = [...LETTER_PATHS, ...RTL_PATHS];

const SVG_W = 401;
const SVG_H = 71;
const DISPLAY_H = 160;
const DISPLAY_W = (SVG_W / SVG_H) * DISPLAY_H;

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

type Props = {
  drawStart?: number;
  drawDuration?: number;
  eraseStart?: number;
  eraseDuration?: number;
  glowIntensity?: number;
};

export const StrokeLogoReveal: React.FC<Props> = ({
  drawStart,
  drawDuration = 50,
  eraseStart,
  eraseDuration = 40,
  glowIntensity = 0,
}) => {
  const frame = useCurrentFrame();
  const svgRef = useRef<SVGSVGElement>(null);
  const [handle] = useState(() => delayRender("Measuring path lengths"));
  const [pathLengths, setPathLengths] = useState<number[]>([]);

  const isDrawing = drawStart !== undefined;
  const isErasing = eraseStart !== undefined;

  // Measure all path lengths on mount
  useEffect(() => {
    if (!svgRef.current) return;
    const paths = svgRef.current.querySelectorAll<SVGPathElement>("path");
    const lengths = Array.from(paths).map((p) => p.getTotalLength());
    setPathLengths(lengths);
    continueRender(handle);
  }, [handle]);

  // Per-group stagger offsets (0..1 normalized)
  const groupCount = ALL_GROUPS.length;
  const staggerOffsets = useMemo(
    () => ALL_GROUPS.map((_, i) => (i / groupCount) * 0.6),
    [groupCount],
  );

  // Compute draw/erase progress per group, plus fill opacity
  const groupStates = useMemo(() => {
    if (!pathLengths.length) {
      return ALL_GROUPS.map(() => ({
        dashOffset: 99999,
        fillOpacity: 0,
        strokeOpacity: 0,
        pathLength: 1000,
        drawProgress: 0,
        showGlow: false,
      }));
    }

    return ALL_GROUPS.map((_, i) => {
      const len = pathLengths[i] || 1000;
      const stagger = staggerOffsets[i];

      // --- DRAW IN ---
      let drawProgress = 0;
      let fillProgress = 0;
      if (isDrawing) {
        const groupDrawStart = drawStart + stagger * drawDuration;
        const groupDrawEnd = groupDrawStart + drawDuration * 0.55;
        drawProgress = interpolate(
          frame,
          [groupDrawStart, groupDrawEnd],
          [0, 1],
          { ...CLAMP, easing: Easing.inOut(Easing.cubic) },
        );
        // Fill fades in after stroke is ~70% done
        const fillStart = groupDrawStart + (groupDrawEnd - groupDrawStart) * 0.7;
        const fillEnd = fillStart + 12;
        fillProgress = interpolate(frame, [fillStart, fillEnd], [0, 1], CLAMP);
      } else {
        // If not drawing in, assume already fully drawn
        drawProgress = 1;
        fillProgress = 1;
      }

      // --- ERASE OUT ---
      let eraseProgress = 0;
      let fillEraseProgress = 0;
      if (isErasing) {
        // Reverse stagger: last group erases first for variety
        const reverseStagger = staggerOffsets[groupCount - 1 - i];
        // Fill fades out first
        const fillEraseStart = eraseStart + reverseStagger * eraseDuration * 0.4;
        const fillEraseEnd = fillEraseStart + 8;
        fillEraseProgress = interpolate(
          frame,
          [fillEraseStart, fillEraseEnd],
          [0, 1],
          CLAMP,
        );
        // Then stroke erases
        const groupEraseStart = fillEraseEnd;
        const groupEraseEnd = groupEraseStart + eraseDuration * 0.5;
        eraseProgress = interpolate(
          frame,
          [groupEraseStart, groupEraseEnd],
          [0, 1],
          { ...CLAMP, easing: Easing.inOut(Easing.cubic) },
        );
      }

      // Combine draw and erase
      const netStrokeProgress = Math.min(drawProgress, 1 - eraseProgress);
      const netFillOpacity = Math.min(fillProgress, 1 - fillEraseProgress);
      const dashOffset = len * (1 - netStrokeProgress);
      const strokeOpacity = netStrokeProgress > 0 && netStrokeProgress < 1 ? 1 : netStrokeProgress >= 1 ? Math.max(0, 1 - fillProgress * 0.5) : 0;

      // Glow cursor position - get point on path at the drawing front
      const showGlow =
        (isDrawing && drawProgress > 0 && drawProgress < 1) ||
        (isErasing && eraseProgress > 0 && eraseProgress < 1);

      return {
        dashOffset,
        fillOpacity: netFillOpacity,
        strokeOpacity: Math.max(strokeOpacity, netFillOpacity > 0 ? 0 : 0),
        pathLength: len,
        drawProgress: netStrokeProgress,
        showGlow,
      };
    });
  }, [
    frame,
    pathLengths,
    staggerOffsets,
    isDrawing,
    drawStart,
    drawDuration,
    isErasing,
    eraseStart,
    eraseDuration,
    groupCount,
  ]);

  // Overall container opacity for smooth edges
  const containerOpacity = isErasing
    ? interpolate(
        frame,
        [eraseStart + eraseDuration * 0.8, eraseStart + eraseDuration],
        [1, 0],
        CLAMP,
      )
    : 1;

  return (
    <div
      style={{
        position: "relative",
        width: DISPLAY_W,
        height: DISPLAY_H,
        opacity: containerOpacity,
        filter:
          glowIntensity > 0
            ? `drop-shadow(0 0 ${40 * glowIntensity}px rgba(0, 208, 132, ${0.4 * glowIntensity})) drop-shadow(0 0 ${80 * glowIntensity}px rgba(0, 208, 132, ${0.2 * glowIntensity}))`
            : "none",
      }}
    >
      <svg
        ref={svgRef}
        width={DISPLAY_W}
        height={DISPLAY_H}
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        style={{ position: "absolute" }}
      >
        <defs>
          {/* Glow filter for the drawing cursor */}
          <filter id="cursorGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Shimmer gradient that sweeps across the fill */}
          <linearGradient
            id="shimmer"
            x1="0"
            y1="0"
            x2="1"
            y2="0"
            gradientUnits="objectBoundingBox"
          >
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="40%" stopColor="white" stopOpacity="1" />
            <stop
              offset={`${interpolate(frame, [0, 200], [45, 55], CLAMP)}%`}
              stopColor="rgba(200, 255, 230, 1)"
              stopOpacity="1"
            />
            <stop offset="60%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="1" />
          </linearGradient>
        </defs>

        {ALL_GROUPS.map((group, i) => {
          const state = groupStates[i];
          const len = state.pathLength || 1000;

          return (
            <g key={i}>
              {/* Filled letter (fades in after stroke draws) */}
              <path
                d={group.d}
                fill="url(#shimmer)"
                fillRule="evenodd"
                opacity={state.fillOpacity}
              />
              {/* Stroke outline (draws on, then fades as fill appears) */}
              <path
                d={group.d}
                fill="none"
                stroke="rgba(0, 208, 132, 0.9)"
                strokeWidth={0.8}
                strokeDasharray={len}
                strokeDashoffset={state.dashOffset}
                opacity={state.drawProgress > 0 ? 1 : 0}
                filter={state.showGlow ? "url(#cursorGlow)" : undefined}
              />
              {/* Secondary bright stroke for the "drawing front" effect */}
              {state.showGlow && (
                <path
                  d={group.d}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.8)"
                  strokeWidth={0.4}
                  strokeDasharray={`2 ${len - 2}`}
                  strokeDashoffset={state.dashOffset}
                  filter="url(#cursorGlow)"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
