// Act registry for PROP v1. build(cue, dur) → ordered specs; cue(name) = act-local seconds of a {marker} (marker sits BEFORE its phrase).
import React from "react";
export type Spec = { at: number; el: (t: number) => React.ReactNode; native?: boolean; dx?: number; dy?: number; k?: number; until?: number };
export type Act = { id: string; build: (cue: (n: string) => number, dur: number) => Spec[] };
/** word-time helper: wt(word, after) = act-local time of the first word starting with `word` at/after `after` s. */
export function mkWt(words: [number, string][], id: string) { return (w: string, after: number) => { const x = words.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().replace(/[^a-z0-9$.,-]/g, "").startsWith(w.toLowerCase())); if (!x) throw new Error(`${id}: word ${w} after ${after} missing`); return x[0]; }; }
import { P01 } from "./P01";
import { P02 } from "./P02";
import { P03 } from "./P03";
import { P04 } from "./P04";
import { P05 } from "./P05";
import { P06 } from "./P06";
import { P07 } from "./P07";
import { P08 } from "./P08";
import { P09 } from "./P09";
import { P10 } from "./P10";
import { P11 } from "./P11";
import { P12 } from "./P12";
export const ACTS: Act[] = [P01, P02, P03, P04, P05, P06, P07, P08, P09, P10, P11, P12];
