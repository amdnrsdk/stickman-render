// Burned-in English captions for VIDEO50 (Aroostook War).
// The text is EXACTLY the VO script (projects/history-60s/aroostook-war/script/SCRIPT.md, L1-L10).
// Never translate it, never reword it, never paraphrase it.
// Timings are WhisperX-MEASURED from word-level alignment on mix.wav
// (audio/TIMING.md): line span = first word start to last word end.
// L9 end / L10 start fixed by clip-level word re-alignment
// (realign_l9_l10.py): L9 end 50.11 -> 49.60, L10 start 50.21 -> 50.01.
// L8 'men'/'dollars.' timings from the small model (tiny dropped them).
// Style (Lustig v3 / Peshtigo / Wojtek / Pig War / Paraguayan War / Mincemeat /
// War of the Pacific / Ghost Army / Night Witches / Adwa / Anglo-Zanzibar / Defenestration / Pastry War / Soccer War / Cod Wars / Karansebes / 335-Year War):
// karaoke phrases, max 35 chars, 1 line 46px, maxWidth 920, marginBottom 430.
// This file is the line-level source of truth; karaoke.ts splits these lines
// into phrases.
export type Caption = { start: number; end: number; text: string };
export const CAPTIONS: Caption[] = [
  { start: 0.03, end: 8.06, text: "Your country almost went to war over trees in 1839, and nobody told you. How did 10,000 soldiers never fight before the treaty of 1842?" },
  { start: 8.78, end: 13.12, text: "In 1783, the treaty drew the border with one vague word: highlands." },
  { start: 13.71, end: 17.69, text: "Nobody knew which hills it meant, so both sides claimed the same pine forest." },
  { start: 18.17, end: 21.55, text: "White pine made warship masts. Both sides cut the same trees." },
  { start: 22.27, end: 27.46, text: "December 1838: armed lumbermen faced off over stolen timber. A bear attacked." },
  { start: 27.88, end: 32.84, text: "The British side shot the bear. The Americans thought they were under fire, and fired back. They missed." },
  { start: 33.3, end: 37.56, text: "Maine's land agent was dragged off in chains. Maine sent 10,000 soldiers north." },
  { start: 38.2, end: 44.37, text: "Congress authorized 50,000 men and ten million dollars. Britain marched in from Quebec. War looked certain." },
  { start: 44.78, end: 49.6, text: "General Winfield Scott talked Sir John Harvey, a wartime acquaintance, into a truce." },
  { start: 50.01, end: 59.88, text: "In 1842, a treaty split the forest. The only casualty of the shooting was a bear. The Pork and Beans War was named in 1947, for beans the lumbermen barely ate." },
];
