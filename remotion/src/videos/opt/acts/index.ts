// Act registry for OPT v1. build(cue, dur) → ordered specs; cue(name) = act-local seconds of a {marker} (marker sits BEFORE its phrase).
import React from "react";
export type Spec = { at: number; el: (t: number) => React.ReactNode; native?: boolean; dx?: number; dy?: number; k?: number; until?: number };
export type Act = { id: string; build: (cue: (n: string) => number, dur: number) => Spec[] };
/** word-time helper: wt(word, after) = act-local time of the first word starting with `word` at/after `after` s. */
export function mkWt(words: [number, string][], id: string) { return (w: string, after: number) => { const x = words.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().replace(/[^a-z0-9$.,-]/g, "").startsWith(w.toLowerCase())); if (!x) throw new Error(`${id}: word ${w} after ${after} missing`); return x[0]; }; }
import { O01 } from "./O01";
import { O02 } from "./O02";
import { O03 } from "./O03";
import { O04 } from "./O04";
import { O05 } from "./O05";
import { O06 } from "./O06";
import { O07 } from "./O07";
import { O08 } from "./O08";
import { O09 } from "./O09";
import { O10 } from "./O10";
export const ACTS: Act[] = [O01, O02, O03, O04, O05, O06, O07, O08, O09, O10];
