// Burned-in English captions for VIDEO25 (Battle of Adwa).
// The text is EXACTLY the VO script (projects/history-60s/adwa/SCRIPT.md, L1-L10).
// Never translate it, never reword it, never paraphrase it.
// Timings are WhisperX-MEASURED from per-line alignment (audio/wx-lines/,
// model tiny, CPU, int8, mapped to mix via build_mix.py VO+SPANS):
// line span = first word start to last word end.
// Style (Lustig v3 / Peshtigo / Wojtek / Pig War / Paraguayan War / Mincemeat /
// War of the Pacific / Ghost Army / Night Witches): karaoke phrases, max 35 chars,
// 1 line 46px, maxWidth 920, marginBottom 430. This file is the line-level source
// of truth; karaoke.ts splits these lines into phrases.
export type Caption = { start: number; end: number; text: string };
export const CAPTIONS: Caption[] = [
  { start: 0.07, end: 5.57, text: "In 1896, Europe believed Africa was already theirs. One battle proved them wrong." },
  { start: 6.21, end: 11.1, text: "Italy claimed Ethiopia as its colony, all because of one word in a treaty that was translated wrong." },
  { start: 11.75, end: 17.71, text: "Emperor Menelik the Second refused to accept it. He called his people to arms, and one hundred thousand Ethiopians answered." },
  { start: 18.46, end: 24.79, text: "On the night of February the 29th, the Italian general marched fourteen thousand men toward Adwa in three columns." },
  { start: 25.4, end: 31.11, text: "But the columns lost their way in the dark and split apart. By morning, the Ethiopians were already waiting." },
  { start: 31.68, end: 37.47, text: "By early afternoon, it was over. Six thousand Italians lay dead, and nearly four thousand were taken prisoner." },
  { start: 38.32, end: 43.69, text: "Seventy percent of the Italian army was gone. Ethiopia had lost five thousand of its own sons." },
  { start: 44.36, end: 49.03, text: "In October, Italy signed a new treaty, recognizing Ethiopia as free and independent." },
  { start: 49.65, end: 53.85, text: "Across Africa, nation after nation fell to Europe. Ethiopia never did." },
  { start: 54.54, end: 59.46, text: "One mistranslated word started a war. One battle ended an empire's dream." },
];
