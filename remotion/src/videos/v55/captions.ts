// Burned-in English captions for VIDEO55 (War of the Bucket).
// The text is EXACTLY the VO script (projects/history-60s/war-of-the-bucket/script/SCRIPT.md, L1-L10).
// Never translate it, never reword it, never paraphrase it.
// Timings are WhisperX-MEASURED from word-level alignment on mix.wav
// (audio/TIMING.md): line span = first word start to last word end.
// Alignment primer = model small (tiny's aligner dropped the L2+L3 words).
// No clip-level re-alignment was needed: line boundaries are clean
// in the mix-level aligner (L9 'bucket.' ends 51.42, L10 'Seven' starts 53.06).
// Style (Lustig v3 / Peshtigo / Wojtek / Pig War / Paraguayan War / Mincemeat /
// War of the Pacific / Ghost Army / Night Witches / Adwa / Anglo-Zanzibar / Defenestration / Pastry War / Soccer War / Cod Wars / Karansebes / 335-Year War / Aroostook War / Battle of Athens / Toledo War / Jenkins' Ear / Stray Dog):
// karaoke phrases, max 35 chars, min span 31 frames, 1 line 46px, maxWidth 920, marginBottom 430.
// This file is the line-level source of truth; karaoke.ts splits these lines
// into phrases.
export type Caption = { start: number; end: number; text: string };
export const CAPTIONS: Caption[] = [
  { start: 0.05, end: 7.18, text: "Your neighbour stole your bucket in 1325, so you sent 32,000 men to war. Before it ended, 2,000 were dead. But why?" },
  { start: 8.24, end: 12.55, text: "Bologna and Modena were neighbours, rivals: Bologna backed the Pope, Modena the Emperor." },
  { start: 13.31, end: 17.53, text: "Legend says Modena stole a bucket from a Bologna well, and Bologna demanded it back." },
  { start: 18.53, end: 24.27, text: "But the real spark was a castle: in September 1325, Modena seized Monteveglio, Bologna's fortress." },
  { start: 25.07, end: 29.24, text: "Bologna raised 32,000 men to take it back. Modena fielded only 7,000." },
  { start: 30.08, end: 35.82, text: "On 15 November 1325, they met at Zappolino. In two hours, the smaller army smashed the bigger one." },
  { start: 36.58, end: 40.41, text: "About 2,000 men were killed, and Modena chased the survivors to Bologna's gates." },
  { start: 41.49, end: 45.59, text: "At a well outside Porta San Felice, the winners grabbed a wooden bucket and took it home." },
  { start: 46.43, end: 51.42, text: "In January 1326, peace returned Monteveglio to Bologna. But not the bucket." },
  { start: 53.06, end: 59.89, text: "Seven hundred years later, the bucket is still in Modena. Bologna never got it back. The war was real, but the bucket was the trophy, not the cause." },
];
