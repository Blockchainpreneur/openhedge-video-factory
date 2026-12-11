// Act registry for LEGENDS v1. build(cue, dur) → ordered specs; cue(name) = act-local seconds of a {marker} (marker sits BEFORE its phrase).
import React from "react";
export type Spec = { at: number; el: (t: number) => React.ReactNode; native?: boolean; dx?: number; dy?: number; k?: number; until?: number };
export type Act = { id: string; build: (cue: (n: string) => number, dur: number) => Spec[] };
/** word-time helper: wt(word, after) = act-local time of the first word starting with `word` at/after `after` s. */
export function mkWt(words: [number, string][], id: string) { return (w: string, after: number) => { const x = words.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().replace(/[^a-z0-9$.,-]/g, "").startsWith(w.toLowerCase())); if (!x) throw new Error(`${id}: word ${w} after ${after} missing`); return x[0]; }; }
import { L01 } from "./L01";
import { L02 } from "./L02";
import { L03 } from "./L03";
import { L04 } from "./L04";
import { L05 } from "./L05";
import { L06 } from "./L06";
import { L07 } from "./L07";
import { L08 } from "./L08";
import { L09 } from "./L09";
import { L10 } from "./L10";
import { L11 } from "./L11";
import { L12 } from "./L12";
export const ACTS: Act[] = [L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11, L12];
