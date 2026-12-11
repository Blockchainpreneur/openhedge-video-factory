// Act registry for EXITS v1. build(cue, dur) → ordered specs; cue(name) = act-local seconds of a {marker} (marker sits BEFORE its phrase).
import React from "react";
export type Spec = { at: number; el: (t: number) => React.ReactNode; native?: boolean; dx?: number; dy?: number; k?: number; until?: number };
export type Act = { id: string; build: (cue: (n: string) => number, dur: number) => Spec[] };
/** word-time helper: wt(word, after) = act-local time of the first word starting with `word` at/after `after` s. */
export function mkWt(words: [number, string][], id: string) { return (w: string, after: number) => { const x = words.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().replace(/[^a-z0-9$.,-]/g, "").startsWith(w.toLowerCase())); if (!x) throw new Error(`${id}: word ${w} after ${after} missing`); return x[0]; }; }
import { E01 } from "./E01";
import { E02 } from "./E02";
import { E03 } from "./E03";
import { E04 } from "./E04";
import { E05 } from "./E05";
import { E06 } from "./E06";
import { E07 } from "./E07";
import { E08 } from "./E08";
import { E09 } from "./E09";
import { E10 } from "./E10";
import { E11 } from "./E11";
export const ACTS: Act[] = [E01, E02, E03, E04, E05, E06, E07, E08, E09, E10, E11];
