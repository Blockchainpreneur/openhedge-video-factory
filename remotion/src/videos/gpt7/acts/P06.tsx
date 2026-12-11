import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { DecLens, LowRank, Rescale, Annulus, SlopeDecay, BothYears, Curves, Overfit, Plateau } from "../../gpt2/figs/A06";
import { LogoAt } from "../../gpt2/media";
import { GOLD, TEAL } from "../../gpt2/hooks";
import { Ov, HitBurst } from "../figs/04";
import { Giant190, DataGap7 } from "../figs/05";
import { VaultTie7, Consultant, ComputeGrid, Roulette7, Dunce, Ring16 } from "../figs/06";
// mkWt is resolved lazily (inside build): acts/index imports this file before it defines mkWt.
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["06_results"].words;
// 06_results — cues: open tie dec4 consult consult2 better barely m16 giant worse both inside sixth memo chin five ceo uncle remember but
// Hard hits: tie (spec boundary on the cue, burst), sixth (burst + "6"). Ends on 1.6% → "?".
const ID = "06_results";
export const P06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const sixW = wt("sixth", c("sixth")) - c("sixth"), y24 = wt("twenty-four", c("memo")) - c("sixth");
  const zoom = wt("barely", c("barely")) - 0.4 - c("better");
  return [
    { at: 0, native: true, el: (t) => <VaultTie7 t={t} tie={99} /> },
    { at: c("tie"), native: true, el: (t) => <VaultTie7 t={t + 2} tie={2} /> },
    { at: c("dec4"), native: true, el: (t) => <DecLens t={t} /> },
    { at: c("consult"), native: true, el: (t) => <LowRank t={t} b={[R("rediscover", "consult")]} /> },
    { at: c("consult2"), native: true, el: (t) => <Consultant t={t} b={[R("not", "consult2"), R("consultant", "consult2")]} /> },
    { at: c("better"), native: true, el: (t) => <Rescale t={t * 1.25} b={[zoom * 1.25]} /> },
    { at: c("m16"), native: true, el: (t) => <Annulus t={t + 0.5} /> },
    { at: c("giant"), native: true, el: (t) => <Giant190 t={t} b={R("times", "giant")} /> },
    { at: c("worse"), native: true, el: (t) => <SlopeDecay t={t + 0.8} b={[R("slightly", "worse") + 0.8]} /> },
    { at: c("both"), native: true, el: (t) => <BothYears t={t} /> },
    { at: c("inside"), native: true, el: (t) => <Curves t={t * 1.2} b={[0.2, 0.8]} /> },
    { at: c("sixth"), native: true, el: (t) => <>
      <Overfit t={t} b={[c("memo") - c("sixth")]} />
      <Ov><HitBurst t={t - Math.max(0, sixW - 0.6)} x={1660} y={230} col={GOLD} r={90} />
        <g opacity={Math.min(1, t * 4)}><circle cx={1660} cy={230} r={86} fill="rgba(4,9,13,0.5)" stroke={GOLD} strokeWidth={4} /><text x={1660} y={278} textAnchor="middle" fontFamily="Geist" fontWeight={300} fontSize={140} fill={GOLD}>6</text></g>
        <rect x={228} y={852} width={340} height={56} rx={28} fill="none" stroke={TEAL} strokeWidth={3} opacity={Math.max(0, Math.min(1, (t - y24) * 3))} /></Ov>
    </> },
    { at: c("chin"), native: true, el: (t) => <><DataGap7 t={t} start={0.05} land={R("eighty", "chin") - 0.3} x80={R("eighty", "chin")} /><LogoAt slug="google-deepmind" t={t} at={R("chinchilla", "chin")} x={1560} y={200} h={60} label="Chinchilla" /></> },
    { at: c("five"), native: true, el: (t) => <Plateau t={t} /> },
    { at: c("ceo"), native: true, el: (t) => <ComputeGrid t={t} b={[R("ceo", "ceo"), R("fix", "ceo"), R("more", "ceo")]} /> },
    { at: c("uncle"), native: true, el: (t) => <Roulette7 t={t} land={R("casino", "uncle")} /> },
    { at: c("remember"), native: true, el: (t) => <Dunce t={t} b={[R("giant", "remember"), R("worst", "remember"), R("class", "remember")]} /> },
    { at: c("but"), native: true, el: (t) => <Ring16 t={t} b={[R("one", "but"), R("actually", "but"), R("actually", "but") + 0.15]} /> },
  ];
} };
