// Burned-in English captions for VIDEO24 (Night Witches).
// The text is EXACTLY the VO script (projects/history-60s/night-witches/SCRIPT.md, L1-L10).
// Never translate it, never reword it, never paraphrase it.
// Timings are WhisperX-MEASURED from per-line alignment (audio/wx-lines/,
// model tiny, CPU, int8, mapped to mix v1 via build_mix.py VO+SPANS):
// line span = first word start to last word end.
// Style (Lustig v3 / Peshtigo / Wojtek / Pig War / Paraguayan War / Mincemeat /
// War of the Pacific / Ghost Army): karaoke phrases, max 35 chars, 1 line 46px,
// maxWidth 920, marginBottom 430. This file is the line-level source of truth;
// karaoke.ts splits these lines into phrases.
export type Caption = { start: number; end: number; text: string };
export const CAPTIONS: Caption[] = [
  { start: 0.06, end: 4.21, text: "German soldiers feared a sound in the dark. It was the whoosh of a witch's broom." },
  { start: 5.58, end: 10.07, text: "The sound came from the Night Witches: an all-women Soviet bomber regiment, flying since 1942." },
  { start: 12.0, end: 17.93, text: "Their planes were wooden crop-dusters from the 1920s. Two bombs. No parachutes. Slower than a car." },
  { start: 19.39, end: 24.34, text: "Every night, they cut their engines and glided in silence, so the Germans could not hear them coming." },
  { start: 25.46, end: 30.5, text: "The only warning was a whoosh, like a broom sweeping the sky. Then the bombs fell." },
  { start: 31.66, end: 35.87, text: "They flew eight to eighteen missions a night, and kept the Germans awake, night after night." },
  { start: 37.25, end: 43.31, text: "In three years, they flew more than 23,000 missions. Twenty-three of them became Heroes of the Soviet Union." },
  { start: 44.47, end: 49.14, text: "The Germans feared them so much, any pilot who shot one down was promised an Iron Cross." },
  { start: 50.84, end: 55.23, text: "Thirty-two of the women never came home. But the regiment never stopped flying." },
  { start: 56.39, end: 59.68, text: "They were called witches. They were the most honored women's unit of the war." },
];
