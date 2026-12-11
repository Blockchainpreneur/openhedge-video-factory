// Act registry for DAYTRADE v1. build(cue, dur) → ordered specs; cue(name) = act-local seconds of a {marker} (marker sits BEFORE its phrase).
import React from "react";
export type Spec = { at: number; el: (t: number) => React.ReactNode; native?: boolean; dx?: number; dy?: number; k?: number; until?: number };
export type Act = { id: string; build: (cue: (n: string) => number, dur: number) => Spec[] };
/** word-time helper: wt(word, after) = act-local time of the first word starting with `word` at/after `after` s. */
export function mkWt(words: [number, string][], id: string) { return (w: string, after: number) => { const x = words.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().replace(/[^a-z0-9$.,-]/g, "").startsWith(w.toLowerCase())); if (!x) throw new Error(`${id}: word ${w} after ${after} missing`); return x[0]; }; }
import { D01 } from "./D01";
import { D02 } from "./D02";
import { D03 } from "./D03";
import { D04 } from "./D04";
import { D05 } from "./D05";
import { D06 } from "./D06";
import { D07 } from "./D07";
import { D08 } from "./D08";
import { D09 } from "./D09";
import { D10 } from "./D10";
import { D11 } from "./D11";
import { D12 } from "./D12";
export const ACTS: Act[] = [D01, D02, D03, D04, D05, D06, D07, D08, D09, D10, D11, D12];
