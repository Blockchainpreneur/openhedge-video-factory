// Act registry for the ORB video. build(cue, dur) → ordered specs; cue(name) = act-local seconds of a {marker} (marker sits BEFORE its phrase).
import React from "react";
export type Spec = { at: number; el: (t: number) => React.ReactNode; native?: boolean; dx?: number; dy?: number; k?: number; until?: number };
export type Act = { id: string; build: (cue: (n: string) => number, dur: number) => Spec[] };
import { O01 } from "./O01";
import { O02 } from "./O02";
import { O03 } from "./O03";
import { O04 } from "./O04";
import { O05 } from "./O05";
import { O06 } from "./O06";
import { O07 } from "./O07";
import { O08 } from "./O08";
import { O09 } from "./O09";
import { O10 } from "./O10";
import { O11 } from "./O11";
import { O12 } from "./O12";
export const ACTS: Act[] = [O01, O02, O03, O04, O05, O06, O07, O08, O09, O10, O11, O12];
