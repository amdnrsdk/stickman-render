// Remotion wrapper config. This project's video is NOT computed by React/Remotion — it's
// a three.js + Playwright pipeline (web/main.js + render.mjs) that already produced
// frames/f####.jpg (burned-in subtitles included) + mix_raw.wav. This file just tells
// Remotion where to find those already-rendered files so src/PyramidMystery.tsx can play
// them back as a plain image+audio sequence. Run the project's own render pipeline first
// (start-dashboard.bat, or `node render.mjs frames "0-3833"` + `node audio.py`) — a Remotion
// render before that exists will show solid black frames because there's nothing to display.
import { Config } from '@remotion/cli/config';

Config.setPublicDir('.'); // project root, so staticFile('frames/f0000.jpg') and staticFile('mix_raw.wav') both resolve
