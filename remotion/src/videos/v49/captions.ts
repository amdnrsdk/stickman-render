// Burned-in English captions for VIDEO49 (335-Year War).
// The text is EXACTLY the VO script (projects/history-60s/335-year-war/script/SCRIPT.md, L1-L10).
// Never translate it, never reword it, never paraphrase it.
// Timings are WhisperX-MEASURED from word-level alignment on mix.wav
// (audio/TIMING.md): line span = first word start to last word end.
// v2 (4 Des 2026): L7 end 42.78 -> 42.40 (re-align word-level, realign_l7.py).
// v3 (4 Des 2026): L3 "Admiral Tromp demanded payment." -> "The Dutch admiral
// demanded payment." (bill's choice; Casper cannot pronounce "Tromp").
// L3 span 15.70-20.46; L4-L10 spans identical to v2.
// Style (Lustig v3 / Peshtigo / Wojtek / Pig War / Paraguayan War / Mincemeat /
// War of the Pacific / Ghost Army / Night Witches / Adwa / Anglo-Zanzibar / Defenestration / Pastry War / Soccer War / Cod Wars / Karansebes):
// karaoke phrases, max 35 chars, 1 line 46px, maxWidth 920, marginBottom 430.
// This file is the line-level source of truth; karaoke.ts splits these lines
// into phrases.
export type Caption = { start: number; end: number; text: string };
export const CAPTIONS: Caption[] = [
  { start: 0.09, end: 9.55, text: "Your country was at war for 335 years, and nobody told you. How did a war from 1651 leave nobody dead before peace came in 1986?" },
  { start: 9.85, end: 15.57, text: "March 1651. In England's civil war, a Dutch admiral sailed to the Isles of Scilly." },
  { start: 15.7, end: 20.46, text: "Royalist ships from the islands seized Dutch merchantmen. The Dutch admiral demanded payment." },
  { start: 20.82, end: 26.0, text: "The answer was no, so one letter says he declared war. Not England. Only the islands." },
  { start: 26.24, end: 31.68, text: "Months later, an English fleet forced the Royalists to surrender. The Dutch sailed home without firing a shot." },
  { start: 31.95, end: 37.19, text: "No battle followed. Nobody died. No peace was signed, so on paper the war kept going." },
  { start: 37.41, end: 42.4, text: "Decades became centuries. Three hundred thirty-five years passed. The war was still on." },
  { start: 42.88, end: 47.68, text: "In 1985, historian Roy Duncan wrote to the Dutch embassy: are we still at war?" },
  { start: 47.88, end: 53.95, text: "April 17, 1986: the Dutch ambassador flew in by helicopter with a scroll and declared peace." },
  { start: 54.13, end: 59.91, text: "Historians still argue whether the war was real. One letter is the only proof. One question ended it." },
];
