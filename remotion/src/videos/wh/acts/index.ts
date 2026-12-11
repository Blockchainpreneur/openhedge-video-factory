// Act registry for WH v1. build(cue, dur) → ordered specs; cue(name) = act-local seconds of a {marker} (marker sits BEFORE its phrase).
import React from "react";
export type Spec = { at: number; el: (t: number) => React.ReactNode; native?: boolean; dx?: number; dy?: number; k?: number; until?: number };
export type Act = { id: string; build: (cue: (n: string) => number, dur: number) => Spec[] };
/** word-time helper: wt(word, after) = act-local time of the first word starting with `word` at/after `after` s. */
export function mkWt(words: [number, string][], id: string) { return (w: string, after: number) => { const x = words.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().replace(/[^a-z0-9$.,-]/g, "").startsWith(w.toLowerCase())); if (!x) throw new Error(`${id}: word ${w} after ${after} missing`); return x[0]; }; }
import { W01 } from "./W01";
import { W02 } from "./W02";
import { W03 } from "./W03";
import { W04 } from "./W04";
import { W05 } from "./W05";
import { W06 } from "./W06";
import { W07 } from "./W07";
import { W08 } from "./W08";
import { W09 } from "./W09";
import { W10 } from "./W10";
import { W11 } from "./W11";
export const ACTS: Act[] = [W01, W02, W03, W04, W05, W06, W07, W08, W09, W10, W11];
