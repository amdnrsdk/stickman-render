#!/usr/bin/env node
// Cross-platform version of finish.sh — no bash required (Windows doesn't have bash by
// default, so the dashboard and this script call this instead of the old finish.sh).
// Encode frames + mix -> mp4, then run QA checks.
// Usage: node finish.mjs "Title Of Short"
import { spawnSync } from 'child_process';
import fs from 'fs';

const title = process.argv[2] || 'short';
const F = `out/${title.replace(/ /g, '-')}.mp4`;
fs.mkdirSync('out', { recursive: true });

function run(cmd, args) {
  console.log('$ ' + cmd + ' ' + args.join(' '));
  const r = spawnSync(cmd, args, { encoding: 'utf8' });
  if (r.error) {
    console.error(`[finish] "${cmd}" tidak ditemukan — pastikan ffmpeg/ffprobe sudah terinstall dan ada di PATH.`);
    process.exit(1);
  }
  if (r.stdout) process.stdout.write(r.stdout);
  if (r.stderr) process.stderr.write(r.stderr);
  if (r.status !== 0) {
    console.error(`[finish] "${cmd}" keluar dengan kode ${r.status}`);
    process.exit(r.status || 1);
  }
  return r;
}
function capture(cmd, args) {
  const r = spawnSync(cmd, args, { encoding: 'utf8' });
  if (r.error) {
    console.error(`[finish] "${cmd}" tidak ditemukan — pastikan ffmpeg/ffprobe sudah terinstall dan ada di PATH.`);
    process.exit(1);
  }
  return (r.stdout || '') + (r.stderr || '');
}

// 1. loudness-normalize the voice+music+sfx mix
run('ffmpeg', ['-v', 'error', '-y', '-i', 'mix_raw.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=7', '-ar', '48000', '-ac', '2', 'mix.wav']);

// 2. encode frames + mix into the final mp4
run('ffmpeg', [
  '-v', 'error', '-y', '-framerate', '30', '-i', 'frames/f%04d.jpg', '-i', 'mix.wav',
  '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'libx264', '-preset', 'slow', '-crf', '17',
  '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', F,
]);

console.log(capture('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-show_entries', 'stream=width,height,r_frame_rate', '-of', 'compact', F]));

// 3. QA: freeze/black-frame check
console.log('--- QA (empty = no black/frozen spans)');
const qaOut = capture('ffmpeg', ['-i', F, '-vf', 'freezedetect=n=0.0005:d=0.4,blackdetect=d=0.05', '-an', '-f', 'null', '-']);
qaOut.split(/\r?\n/).filter((l) => /freeze_start|black_start/.test(l)).forEach((l) => console.log(l));

// 4. QA: loudness summary (last "I:" integrated-loudness line)
const loud = capture('ffmpeg', ['-i', F, '-af', 'ebur128', '-f', 'null', '-']);
const loudLines = loud.split(/\r?\n/).filter((l) => /^\s*I:/.test(l));
if (loudLines.length) console.log(loudLines[loudLines.length - 1]);

// 5. contact-sheet QA image
run('ffmpeg', ['-v', 'error', '-y', '-i', F, '-vf', 'fps=2,scale=180:-1,tile=10x4', '-frames:v', '1', 'out/qa_sheet.jpg']);

console.log(F);
