// Burned-in English captions for VIDEO52 (Toledo War).
// The text is EXACTLY the VO script (projects/history-60s/toledo-war/script/SCRIPT.md, L1-L10).
// Never translate it, never reword it, never paraphrase it.
// Timings are WhisperX-MEASURED from word-level alignment on mix.wav
// (audio/TIMING.md): line span = first word start to last word end.
// L6 end / L7 start fixed by clip-level word re-alignment
// (realign_l6_l7.py): L6 end 35.49 -> 34.93, L7 start 35.49 -> 35.69.
// Style (Lustig v3 / Peshtigo / Wojtek / Pig War / Paraguayan War / Mincemeat /
// War of the Pacific / Ghost Army / Night Witches / Adwa / Anglo-Zanzibar / Defenestration / Pastry War / Soccer War / Cod Wars / Karansebes / 335-Year War / Aroostook War / Battle of Athens):
// karaoke phrases, max 35 chars, min span 31 frames, 1 line 46px, maxWidth 920, marginBottom 430.
// This file is the line-level source of truth; karaoke.ts splits these lines
// into phrases.
export type Caption = { start: number; end: number; text: string };
export const CAPTIONS: Caption[] = [
  { start: 0.05, end: 7.11, text: "In 1835, your neighbors spent $615,000 on a war over 468 square miles. How did nobody die before it was over?" },
  { start: 7.85, end: 13.6, text: "A bad map started it. In 1787, Congress drew Ohio's border at Lake Michigan's southern tip." },
  { start: 14.29, end: 18.36, text: "The lake lay miles farther south. Harris drew Ohio's line, Fulton Michigan's." },
  { start: 19.12, end: 23.46, text: "Between them lay the Toledo Strip: 468 square miles, and Toledo's port." },
  { start: 24.55, end: 29.77, text: "Ohio's Governor Robert Lucas, fifty-four, faced Michigan's Stevens T. Mason, twenty-three, the Boy Governor." },
  { start: 30.53, end: 34.93, text: "Ohio spent three hundred thousand dollars. Michigan answered with three hundred fifteen thousand." },
  { start: 35.69, end: 39.29, text: "Six hundred militiamen faced one thousand from Michigan across the Maumee." },
  { start: 39.98, end: 47.5, text: "At Phillips Corners, Michigan fired into the air and arrested nine surveyors. Two Stickney then stabbed deputy Joseph Wood with a penknife. Wood survived." },
  { start: 48.41, end: 53.32, text: "Jackson fired Mason, but Ohio's judges held a secret midnight court in Toledo. Nobody had died." },
  { start: 53.86, end: 59.89, text: "In December 1836, Michigan traded the Strip for statehood and the Upper Peninsula. Then copper and iron made it the real prize." },
];
