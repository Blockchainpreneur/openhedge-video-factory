import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Roadmap5 } from "../story";
import { PieCut, SignAbs, CorrCloud, OneZero, Markets8, NumLine } from "../../gpt2/figs/A08";
import { ZeroHit, MirrorZero, TariffPodium, OnePctQ } from "../figs/07";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["07_direction"].words;
// 07_direction — cues: q3 two which far pays corr one zero eight range plus thatzero noidea you tariff so notq. Hard hit: thatzero.
export const P07: Act = { id: "07_direction", build: (c) => {
  const wt = mkWt(WORDS, "07_direction");
  const e = c("eight"); const mk = [wt("nasdaq", e), wt("s", e + 0.3), wt("dow", e), wt("russell", e), wt("oil", e), wt("gold", e), wt("euro", e), wt("yen", e)];
  const mk8 = mk.map((x) => x - e);
  const w = c("which"), sp = 1.15;
  return [
    { at: 0, native: true, el: (t) => <Roadmap5 t={t} step={3} /> },
    { at: c("two"), native: true, el: (t) => <PieCut t={t} /> },
    { at: w, native: true, el: (t) => <SignAbs t={t} beats={[0.1, c("far") - w, wt("pays", c("pays")) - w]} /> },
    // r sweeps 0 → +0.8 → −0.6; ×1.45 so the cut lands on the −0.6 rest value
    { at: c("corr"), native: true, el: (t) => <CorrCloud t={t * 1.45} /> },
    // "0" lands ~0.5 s after "Zero" and holds > 1 s
    { at: c("one"), native: true, el: (t) => <OneZero t={t} beats={[c("zero") - c("one") - 0.35]} /> },
    { at: e, native: true, el: (t) => <Markets8 t={t} beats={mk8} /> },
    { at: c("range"), native: true, el: (t) => <NumLine t={t * sp} beats={[(c("plus") - c("range")) * sp]} /> },
    { at: c("thatzero"), native: true, el: (t) => <ZeroHit t={t} bFlip={c("noidea") - c("thatzero")} /> },
    { at: c("you"), native: true, el: (t) => <MirrorZero t={t} /> },
    { at: c("tariff"), native: true, el: (t) => <TariffPodium t={t} b={[0.45, 0.8, wt("announcement", c("tariff")) - c("tariff")]} /> },
    { at: c("so"), native: true, el: (t) => <OnePctQ t={t} b={[wt("noise", c("so")) - c("so"), c("notq") - c("so")]} /> },
  ];
} };
