// Act registry for Carry v3. build(cue, dur) → ordered specs; cue(name) = act-local seconds of a {marker} (marker sits BEFORE its phrase).
import React from "react";
export type Spec = { at: number; el: (t: number) => React.ReactNode; native?: boolean; dx?: number; dy?: number; k?: number; until?: number };
export type Act = { id: string; build: (cue: (n: string) => number, dur: number) => Spec[] };
import { K01 } from "./K01";
import { K02 } from "./K02";
import { K03 } from "./K03";
import { K04 } from "./K04";
import { K05 } from "./K05";
import { K06 } from "./K06";
import { K07 } from "./K07";
import { K08 } from "./K08";
import { K09 } from "./K09";
import { K10 } from "./K10";
export const ACTS: Act[] = [K01, K02, K03, K04, K05, K06, K07, K08, K09, K10];
