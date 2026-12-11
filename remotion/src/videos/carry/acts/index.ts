// Act registry for the cash-and-carry video. build(cue, dur) → ordered specs; cue(name) = act-local seconds of a {marker}.
import React from "react";
export type Spec = { at: number; el: (t: number) => React.ReactNode; native?: boolean; dx?: number; dy?: number; k?: number; until?: number };
export type Act = { id: string; build: (cue: (n: string) => number, dur: number) => Spec[] };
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
import { C12 } from "./C12";
import { C13 } from "./C13";
export const ACTS: Act[] = [C01, C02, C03, C04, C05, C06, C07, C08, C09, C10, C11, C12, C13];
