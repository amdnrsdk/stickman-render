// Burned-in English captions for VIDEO56 (Nika Riot).
// The text is EXACTLY the VO script (projects/history-60s/nika-riot/script/SCRIPT.md, L1-L10).
// Never translate it, never reword it, never paraphrase it.
// Timings are WhisperX-MEASURED from word-level alignment on mix.wav
// (audio/TIMING.md): line span = first word start to last word end.
// Alignment primer = model small (tiny 160/164, 4 tiny-only mismatches).
// No clip-level re-alignment was needed: line boundaries are clean
// in the mix-level aligner (L4 'Win!' ends 26.03, L5 'The' starts 27.58;
// L9 'cheered.' ends 52.65, L10 'Justinian' starts 54.40).
// Style (Lustig v3 / Peshtigo / Wojtek / Pig War / Paraguayan War / Mincemeat /
// War of the Pacific / Ghost Army / Night Witches / Adwa / Anglo-Zanzibar / Defenestration / Pastry War / Soccer War / Cod Wars / Karansebes / 335-Year War / Aroostook War / Battle of Athens / Toledo War / Jenkins' Ear / Stray Dog / War of the Bucket):
// karaoke phrases, max 35 chars, min span 31 frames, 1 line 46px, maxWidth 920, marginBottom 430.
// This file is the line-level source of truth; karaoke.ts splits these lines
// into phrases.
export type Caption = { start: number; end: number; text: string };
export const CAPTIONS: Caption[] = [
  { start: 0.07, end: 6.33, text: "Your team shouted \"Nika\" in 532, and your emperor almost fled. Before it ended, 30,000 were dead. But why?" },
  { start: 7.58, end: 12.64, text: "Constantinople loved chariot racing, and two rival gangs ran the stands: the Blues and the Greens." },
  { start: 13.66, end: 19.3, text: "On 10 January, two men survived the hangman's rope, one Blue, one Green, and the emperor would not pardon them." },
  { start: 20.2, end: 26.03, text: "Three days later, at race twenty-two, the rivals did the unthinkable: they chanted together, \"Nika,\" which means \"Win!\"" },
  { start: 27.58, end: 31.74, text: "The city burned. Nearly half of Constantinople went up in flames, including Hagia Sophia." },
  { start: 32.68, end: 38.16, text: "Justinian sacked his three most hated ministers. It was not enough. The crowd crowned a new emperor, Hypatius." },
  { start: 39.15, end: 42.35, text: "Justinian readied his ships to flee. His wife Theodora refused." },
  { start: 43.59, end: 48.41, text: "So his generals laid a trap. A bag of gold split the Blues away, and soldiers sealed the Hippodrome." },
  { start: 49.35, end: 52.65, text: "About 30,000 people were killed inside the arena where they had cheered." },
  { start: 54.4, end: 59.89, text: "Justinian ruled thirty-three more years, and rebuilt Hagia Sophia greater than before. The church they burned still stands." },
];
