import React from "react";
import "./index.css";
import { Composition } from "remotion";
import { AwardsReel, TOTAL_DURATION } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="AwardsReel"
      component={AwardsReel}
      durationInFrames={TOTAL_DURATION}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
