// Act registry for cash-and-carry v2. build(cue, dur) → ordered specs; cue(name) = act-local seconds of a {marker} (marker sits BEFORE its phrase).
import React from "react";
export type Spec = { at: number; el: (t: number) => React.ReactNode; native?: boolean; dx?: number; dy?: number; k?: number; until?: number };
export type Act = { id: string; build: (cue: (n: string) => number, dur: number) => Spec[] };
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
import { D13 } from "./D13";
export const ACTS: Act[] = [D01, D02, D03, D04, D05, D06, D07, D08, D09, D10, D11, D12, D13];
