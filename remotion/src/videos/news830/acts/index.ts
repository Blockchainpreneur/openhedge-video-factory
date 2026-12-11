// Act registry for NEWS830 v1. build(cue, dur) → ordered specs; cue(name) = act-local seconds of a {marker} (marker sits BEFORE its phrase).
import React from "react";
export type Spec = { at: number; el: (t: number) => React.ReactNode; native?: boolean; dx?: number; dy?: number; k?: number; until?: number };
export type Act = { id: string; build: (cue: (n: string) => number, dur: number) => Spec[] };
/** word-time helper: wt(word, after) = act-local time of the first word starting with `word` at/after `after` s. */
export function mkWt(words: [number, string][], id: string) { return (w: string, after: number) => { const x = words.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().replace(/[^a-z0-9$.,-]/g, "").startsWith(w.toLowerCase())); if (!x) throw new Error(`${id}: word ${w} after ${after} missing`); return x[0]; }; }
import { N01 } from "./N01";
import { N02 } from "./N02";
import { N03 } from "./N03";
import { N04 } from "./N04";
import { N05 } from "./N05";
import { N06 } from "./N06";
import { N07 } from "./N07";
import { N08 } from "./N08";
import { N09 } from "./N09";
import { N10 } from "./N10";
import { N11 } from "./N11";
import { N12 } from "./N12";
import { N13 } from "./N13";
import { N14 } from "./N14";
export const ACTS: Act[] = [N01, N02, N03, N04, N05, N06, N07, N08, N09, N10, N11, N12, N13, N14];
