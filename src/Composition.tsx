import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Beat1Open } from "./components/Beat1Open";
import { Beat2Headline } from "./components/Beat2Headline";
import { Beat3Quote } from "./components/Beat3Quote";
import { Beat3Brands } from "./components/Beat3Brands";
import { Beat5Close } from "./components/Beat5Close";

const TRANSITION_DURATION = 20; // ~0.67s at 30fps — smooth fades

// Beat durations (frames at 30fps):
// Total: 220+150+210+480+240 - 4*20 = 1220 frames (~40.7s)
export const BEAT_1_DURATION = 220; // ~7.3s - The Open
export const BEAT_2_DURATION = 150; // ~5s - The Headline
export const BEAT_3_DURATION = 210; // ~7s - The Quote
export const BEAT_4_DURATION = 480; // ~16s - The Brands
export const BEAT_5_DURATION = 240; // ~8s - The Close

export const TOTAL_DURATION =
  BEAT_1_DURATION +
  BEAT_2_DURATION +
  BEAT_3_DURATION +
  BEAT_4_DURATION +
  BEAT_5_DURATION -
  4 * TRANSITION_DURATION;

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

      <TransitionSeries.Sequence durationInFrames={BEAT_2_DURATION}>
        <Beat2Headline />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      <TransitionSeries.Sequence durationInFrames={BEAT_3_DURATION}>
        <Beat3Quote />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
      />

      <TransitionSeries.Sequence durationInFrames={BEAT_4_DURATION}>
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
