// Act registry for ORB v2. build(cue, dur) → ordered specs; cue(name) = act-local seconds of a {marker} (marker sits BEFORE its phrase).
import React from "react";
export type Spec = { at: number; el: (t: number) => React.ReactNode; native?: boolean; dx?: number; dy?: number; k?: number; until?: number };
export type Act = { id: string; build: (cue: (n: string) => number, dur: number) => Spec[] };
import { P01 } from "./P01";
import { P02 } from "./P02";
import { P03 } from "./P03";
import { P04 } from "./P04";
import { P05 } from "./P05";
import { P06 } from "./P06";
import { P07 } from "./P07";
import { P08 } from "./P08";
import { P09 } from "./P09";
import { P10 } from "./P10";
export const ACTS: Act[] = [P01, P02, P03, P04, P05, P06, P07, P08, P09, P10];
