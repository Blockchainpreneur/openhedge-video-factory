// Act registry for BOTS v2. build(cue, dur) → ordered specs; cue(name) = act-local seconds of a {marker} (marker sits BEFORE its phrase).
import React from "react";
export type Spec = { at: number; el: (t: number) => React.ReactNode; native?: boolean; dx?: number; dy?: number; k?: number; until?: number };
export type Act = { id: string; build: (cue: (n: string) => number, dur: number) => Spec[] };
/** word-time helper: wt(word, after) = act-local time of the first word starting with `word` at/after `after` s. */
export function mkWt(words: [number, string][], id: string) { return (w: string, after: number) => { const x = words.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().replace(/[^a-z0-9$.,-]/g, "").startsWith(w.toLowerCase())); if (!x) throw new Error(`${id}: word ${w} after ${after} missing`); return x[0]; }; }
import { V01 } from "./V01";
import { V02 } from "./V02";
import { V03 } from "./V03";
import { V04 } from "./V04";
import { V05 } from "./V05";
import { V06 } from "./V06";
import { V07 } from "./V07";
import { V08 } from "./V08";
import { V09 } from "./V09";
import { V10 } from "./V10";
import { V11 } from "./V11";
import { V12 } from "./V12";
import { V13 } from "./V13";
export const ACTS: Act[] = [V01, V02, V03, V04, V05, V06, V07, V08, V09, V10, V11, V12, V13];
