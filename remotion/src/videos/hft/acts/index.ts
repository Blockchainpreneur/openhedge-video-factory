// Act registry for HFT v1. build(cue, dur) → ordered specs; cue(name) = act-local seconds of a {marker} (marker sits BEFORE its phrase).
import React from "react";
export type Spec = { at: number; el: (t: number) => React.ReactNode; native?: boolean; dx?: number; dy?: number; k?: number; until?: number };
export type Act = { id: string; build: (cue: (n: string) => number, dur: number) => Spec[] };
/** word-time helper: wt(word, after) = act-local time of the first word starting with `word` at/after `after` s. */
export function mkWt(words: [number, string][], id: string) { return (w: string, after: number) => { const x = words.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().replace(/[^a-z0-9$.,-]/g, "").startsWith(w.toLowerCase())); if (!x) throw new Error(`${id}: word ${w} after ${after} missing`); return x[0]; }; }
import { H01 } from "./H01";
import { H02 } from "./H02";
import { H03 } from "./H03";
import { H04 } from "./H04";
import { H05 } from "./H05";
import { H06 } from "./H06";
import { H07 } from "./H07";
import { H08 } from "./H08";
import { H09 } from "./H09";
import { H10 } from "./H10";
import { H11 } from "./H11";
export const ACTS: Act[] = [H01, H02, H03, H04, H05, H06, H07, H08, H09, H10, H11];
