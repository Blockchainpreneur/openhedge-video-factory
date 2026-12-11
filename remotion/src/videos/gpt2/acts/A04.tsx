import React from "react";
import { Act } from "./index";
import { Roadmap } from "../story";
import { LogoAt } from "../media";
import { Descent, Choose, Sealed, LightCone, RandomInit, Disjoint, Memorize, April9, TwoCones } from "../figs/A03";
import { MerkleFast, WindowsFast } from "../figs/V6_A04";
// 04_rules — cues: step before learn choose lock once closed random notext nodate noword why future paper mask april spike knows mine honest
// Word times: trained 3.04 · headline 23.32 · date 24.10 · word 25.24 · ChatGPT 27.46 · memorized 35.89
export const A04: Act = { id: "04_rules", build: (c) => { const n = (k: string) => ({ native: true as const, at: c(k) }); const d = (a: string, b: string) => c(b) - c(a);
  return [
    { native: true, at: 0, el: (t: number) => <Roadmap t={t} step={3} /> },
    { ...n("before"), el: (t: number) => <MerkleFast t={t} b={1.35} /> },
    { ...n("learn"), el: (t: number) => <Descent t={t} /> },
    { ...n("choose"), el: (t: number) => <Choose t={t} /> },
    { ...n("lock"), el: (t: number) => <Sealed t={t} b={d("lock", "once")} /> },
    { ...n("closed"), el: (t: number) => <LightCone t={t} mode="causal" /> },
    { ...n("random"), el: (t: number) => <RandomInit t={t} /> },
    { ...n("notext"), el: (t: number) => <Disjoint t={t} b={[23.32 - c("notext"), 24.10 - c("notext"), 25.24 - c("notext")]} /> },
    { ...n("why"), el: (t: number) => <><WindowsFast t={t} /><LogoAt slug="openai" t={t} at={27.46 - c("why")} x={560} y={500} h={48} /></> },
    { ...n("future"), el: (t: number) => <LightCone t={t} mode="leak" /> },
    { ...n("paper"), el: (t: number) => <Memorize t={t} b={35.89 - c("paper")} /> },
    { ...n("mask"), el: (t: number) => <Memorize t={t} b={0} mask /> },
    { ...n("april"), el: (t: number) => <><April9 t={t} b={d("april", "spike")} /><LogoAt slug="truth-social" t={t} at={0.3} x={400} y={330} h={50} /></> },
    { ...n("knows"), el: (t: number) => <><TwoCones t={t} b={[d("knows", "mine"), d("knows", "honest")]} /><LogoAt slug="openai" t={t} at={0.1} x={330} y={450} h={56} /></> },
  ]; } };
