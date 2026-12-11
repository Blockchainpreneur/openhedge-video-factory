// Word-time helper: wt(word, after) = act-local time of the first spoken word starting with `word` at or after `after` (s). Throws if missing.
import CUES from "../cues.json";
type W = Record<string, { words: [number, string][] }>;
export const mkWt = (id: string) => { const WORDS = (CUES as unknown as W)[id].words;
  return (w: string, after: number) => { const x = WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().replace(/^[^a-z0-9$]+/, "").startsWith(w)); if (!x) throw new Error(`${id}: word ${w} after ${after} missing`); return x[0]; }; };
