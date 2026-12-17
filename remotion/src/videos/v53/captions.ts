// Burned-in English captions for VIDEO53 (Jenkins' Ear).
// The text is EXACTLY the VO script (projects/history-60s/jenkins-ear/script/SCRIPT.md, L1-L10).
// Never translate it, never reword it, never paraphrase it.
// Timings are WhisperX-MEASURED from word-level alignment on mix.wav
// (audio/TIMING.md): line span = first word start to last word end.
// No clip-level re-alignment was needed: the L6/L7 boundary is clean
// in the mix-level aligner (L6 'men.' ends 35.17, L7 'Waiting' starts 35.99).
// Style (Lustig v3 / Peshtigo / Wojtek / Pig War / Paraguayan War / Mincemeat /
// War of the Pacific / Ghost Army / Night Witches / Adwa / Anglo-Zanzibar / Defenestration / Pastry War / Soccer War / Cod Wars / Karansebes / 335-Year War / Aroostook War / Battle of Athens / Toledo War):
// karaoke phrases, max 35 chars, min span 31 frames, 1 line 46px, maxWidth 920, marginBottom 430.
// This file is the line-level source of truth; karaoke.ts splits these lines
// into phrases.
export type Caption = { start: number; end: number; text: string };
export const CAPTIONS: Caption[] = [
  { start: 0.09, end: 7.09, text: "In 1739, your country went to war over an ear. Before it ended, 20,000 were dead or wounded. What did they win?" },
  { start: 8.21, end: 12.8, text: "Robert Jenkins was a smuggler. In 1731, Spanish coast guards cut off his ear." },
  { start: 13.66, end: 17.44, text: "Seven years later, Jenkins showed Parliament his ear. War followed." },
  { start: 18.24, end: 22.74, text: "Admiral Edward Vernon boasted he could take the Spanish port of Porto Bello with just six ships." },
  { start: 23.78, end: 28.89, text: "He did it in one day. London went wild: medals, a street, and a song, \"Rule, Britannia!\"" },
  { start: 29.69, end: 35.17, text: "Drunk on victory, Britain sent everything to Cartagena: nearly two hundred ships, almost thirty thousand men." },
  { start: 35.99, end: 41.58, text: "Waiting for them was Blas de Lezo, the Half-Man: one eye, one arm, one leg, and three thousand men." },
  { start: 42.4, end: 48.0, text: "Yellow fever did what Spanish guns could not. More than nine thousand British died. The fleet sailed home defeated." },
  { start: 49.03, end: 53.58, text: "Lezo died weeks later, unrewarded. In 1748, the treaty gave everything back." },
  { start: 54.48, end: 59.95, text: "Britain won nothing, except the name. Vernon's watered rum is still grog. And London still has Portobello Road." },
];
