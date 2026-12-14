import React from 'react';
import { Composition } from 'remotion';
import { Scene } from './Scene';

// TODO (per-project): fill these in once Phase 4.1 timing is computed — they must match
// work/PLAN.md's "Total length" line (fps is always 30 for this kit).
const FPS = 30;
const TOTAL_FRAMES = 1; // placeholder — update to the real total frame count before use

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Video"
      component={Scene}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
