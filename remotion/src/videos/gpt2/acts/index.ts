// Act registry. Each act: build(cue, dur) → ordered hook specs. cue(name) = act-local seconds of a {marker} in v5/<id>.txt.
import React from "react";
export type Spec = { at: number; el: (t: number) => React.ReactNode; native?: boolean; dx?: number; dy?: number; k?: number; until?: number };
export type Act = { id: string; build: (cue: (n: string) => number, dur: number) => Spec[] };
import { A01 } from "./A01";
import { A02 } from "./A02";
import { A03 } from "./A03";
import { A04 } from "./A04";
import { A05 } from "./A05";
import { A06 } from "./A06";
import { A07 } from "./A07";
import { A08 } from "./A08";
import { A09 } from "./A09";
import { A10 } from "./A10";
import { A11 } from "./A11";
import { A12 } from "./A12";
import { A13 } from "./A13";
export const ACTS: Act[] = [A01, A02, A03, A04, A05, A06, A07, A08, A09, A10, A11, A12, A13];
