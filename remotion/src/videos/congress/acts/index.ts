// Act registry for CONGRESS v1. build(cue, dur) → ordered specs; cue(name) = act-local seconds of a {marker} (marker sits BEFORE its phrase).
import React from "react";
export type Spec = { at: number; el: (t: number) => React.ReactNode; native?: boolean; dx?: number; dy?: number; k?: number; until?: number };
export type Act = { id: string; build: (cue: (n: string) => number, dur: number) => Spec[] };
/** word-time helper: wt(word, after) = act-local time of the first word starting with `word` at/after `after` s. */
export function mkWt(words: [number, string][], id: string) { return (w: string, after: number) => { const x = words.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().replace(/[^a-z0-9$.,-]/g, "").startsWith(w.toLowerCase())); if (!x) throw new Error(`${id}: word ${w} after ${after} missing`); return x[0]; }; }
import { C01 } from "./C01";
import { C02 } from "./C02";
import { C03 } from "./C03";
import { C04 } from "./C04";
import { C05 } from "./C05";
import { C06 } from "./C06";
import { C07 } from "./C07";
import { C08 } from "./C08";
import { C09 } from "./C09";
import { C10 } from "./C10";
import { C11 } from "./C11";
export const ACTS: Act[] = [C01, C02, C03, C04, C05, C06, C07, C08, C09, C10, C11];
