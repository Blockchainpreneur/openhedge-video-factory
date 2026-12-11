// Act registry for BN v1. build(cue, dur) → ordered specs; cue(name) = act-local seconds of a {marker} (marker sits BEFORE its phrase).
import React from "react";
export type Spec = { at: number; el: (t: number) => React.ReactNode; native?: boolean; dx?: number; dy?: number; k?: number; until?: number };
export type Act = { id: string; build: (cue: (n: string) => number, dur: number) => Spec[] };
/** word-time helper: wt(word, after) = act-local time of the first word starting with `word` at/after `after` s. */
export function mkWt(words: [number, string][], id: string) { return (w: string, after: number) => { const x = words.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().replace(/[^a-z0-9$.,-]/g, "").startsWith(w.toLowerCase())); if (!x) throw new Error(`${id}: word ${w} after ${after} missing`); return x[0]; }; }
import { B01 } from "./B01";
import { B02 } from "./B02";
import { B03 } from "./B03";
import { B04 } from "./B04";
import { B05 } from "./B05";
import { B06 } from "./B06";
import { B07 } from "./B07";
import { B08 } from "./B08";
import { B09 } from "./B09";
import { B10 } from "./B10";
import { B11 } from "./B11";
import { B12 } from "./B12";
import { B13 } from "./B13";
export const ACTS: Act[] = [B01, B02, B03, B04, B05, B06, B07, B08, B09, B10, B11, B12, B13];
