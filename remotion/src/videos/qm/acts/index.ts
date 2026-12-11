// Act registry for QM v1. build(cue, dur) → ordered specs; cue(name) = act-local seconds of a {marker} (marker sits BEFORE its phrase).
import React from "react";
export type Spec = { at: number; el: (t: number) => React.ReactNode; native?: boolean; dx?: number; dy?: number; k?: number; until?: number };
export type Act = { id: string; build: (cue: (n: string) => number, dur: number) => Spec[] };
/** word-time helper: wt(word, after) = act-local time of the first word starting with `word` at/after `after` s. */
export function mkWt(words: [number, string][], id: string) { return (w: string, after: number) => { const x = words.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().replace(/[^a-z0-9$.,-]/g, "").startsWith(w.toLowerCase())); if (!x) throw new Error(`${id}: word ${w} after ${after} missing`); return x[0]; }; }
import { Q01 } from "./Q01";
import { Q02 } from "./Q02";
import { Q03 } from "./Q03";
import { Q04 } from "./Q04";
import { Q05 } from "./Q05";
import { Q06 } from "./Q06";
import { Q07 } from "./Q07";
import { Q08 } from "./Q08";
import { Q09 } from "./Q09";
import { Q10 } from "./Q10";
import { Q11 } from "./Q11";
import { Q12 } from "./Q12";
import { Q13 } from "./Q13";
export const ACTS: Act[] = [Q01, Q02, Q03, Q04, Q05, Q06, Q07, Q08, Q09, Q10, Q11, Q12, Q13];
