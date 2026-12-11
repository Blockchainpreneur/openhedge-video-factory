// Act registry for TRUMP v1. build(cue, dur) → ordered specs; cue(name) = act-local seconds of a {marker} (marker sits BEFORE its phrase).
import React from "react";
export type Spec = { at: number; el: (t: number) => React.ReactNode; native?: boolean; dx?: number; dy?: number; k?: number; until?: number };
export type Act = { id: string; build: (cue: (n: string) => number, dur: number) => Spec[] };
/** word-time helper: wt(word, after) = act-local time of the first word starting with `word` at/after `after` s. */
export function mkWt(words: [number, string][], id: string) { return (w: string, after: number) => { const x = words.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().replace(/[^a-z0-9$.,-]/g, "").startsWith(w.toLowerCase())); if (!x) throw new Error(`${id}: word ${w} after ${after} missing`); return x[0]; }; }
import { T01 } from "./T01";
import { T02 } from "./T02";
import { T03 } from "./T03";
import { T04 } from "./T04";
import { T05 } from "./T05";
import { T06 } from "./T06";
import { T07 } from "./T07";
import { T08 } from "./T08";
import { T09 } from "./T09";
import { T10 } from "./T10";
import { T11 } from "./T11";
import { T12 } from "./T12";
import { T13 } from "./T13";
export const ACTS: Act[] = [T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13];
