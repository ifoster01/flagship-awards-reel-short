import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Beat1Open } from "./components/Beat1Open";
import { Beat3Brands } from "./components/Beat3Brands";
import { Beat5Close } from "./components/Beat5Close";

const TRANSITION_DURATION = 15; // 0.5s at 30fps

// Beat durations (frames at 30fps):
// Total: 140+290+200 - 2*15 = 600 frames = 20s
export const BEAT_1_DURATION = 140; // ~4.7s - The Open
export const BEAT_3_DURATION = 290; // ~9.7s - The Brands
export const BEAT_5_DURATION = 200; // ~6.7s - The Close

export const TOTAL_DURATION =
  BEAT_1_DURATION +
  BEAT_3_DURATION +
  BEAT_5_DURATION -
  2 * TRANSITION_DURATION;

export const AwardsReel: React.FC = () => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={BEAT_1_DURATION}>
        <Beat1Open />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      <TransitionSeries.Sequence durationInFrames={BEAT_3_DURATION}>
        <Beat3Brands />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      <TransitionSeries.Sequence durationInFrames={BEAT_5_DURATION}>
        <Beat5Close />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
