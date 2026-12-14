// Thin playback wrapper, NOT a live 3D scene. The actual rendering (three.js scene, bean-head
// characters, camera moves, burned-in subtitles) already happens via web/main.js + render.mjs
// (Playwright screenshots) into frames/f0000.jpg, f0001.jpg, .... This component just shows the
// right still for the current Remotion frame and plays the pre-mixed audio underneath it —
// Remotion here is acting as an image-sequence encoder, same job finish.mjs's ffmpeg call does.
// Run the project's own render pipeline first (frames/ + mix_raw.wav) — a Remotion render
// before those exist will show solid black frames because there's nothing to display yet.
import React from 'react';
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame } from 'remotion';

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const padded = String(frame).padStart(4, '0');
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <Img
        src={staticFile(`frames/f${padded}.jpg`)}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <Audio src={staticFile('mix_raw.wav')} />
    </AbsoluteFill>
  );
};
