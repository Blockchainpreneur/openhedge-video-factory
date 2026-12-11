import React from "react";
import { Composition } from "remotion";
import { ReelSplit, ReelProps } from "./ReelSplit";

const demo: ReelProps = { dur: 3, split: 0.5, scenes: [{ id: "s1", type: "hook", t0: 0, t1: 3 }], words: [[0.3, "demo"]], emphasis: [], top: [], bottom: [], placeholder: true };

export const ReelsRoot: React.FC = () => (
  <Composition id="ReelSplit" component={ReelSplit} width={720} height={1280} fps={30} durationInFrames={90} defaultProps={demo}
    calculateMetadata={({ props }) => ({ durationInFrames: Math.ceil((props as ReelProps).dur * 30) })} />
);
