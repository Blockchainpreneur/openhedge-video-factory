// 11_mirror (dur 36.8 s) — the S&P mirror: correlation −0.44, +0.49% on S&P-down days vs −0.19% on S&P-up days (mirrored bars TO SCALE), three reasons (cash ring,
// discount gap, calendar pin), backtest vs motive, the fund's secret + "?". Spec boundaries sit 0.12–0.15 s BEFORE hard cues so every hit lands in a faded-in scene.
// SFX → visual: k044 ROLL 0.8 s (needle sweeps 0 → −0.44, counter rolls, lands = impact_soft rings) · k049 pill_up (mint bar grows, +0.49% lands)
// · k019 pill_down (coral bar drops, −0.19% lands) · joke2 impact_soft (three reasons fly into the mint "motive" ring, rays) · end riser→hit (vault rings slam in).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { M1Pulse, M2Corr, M3Bars, M4Mirror, M5Reasons, M6Motive, M7Secret } from "../figs/11";

const ID = "11_mirror";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A11: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const S2 = c("corr") - 0.15, S3 = c("down") - 0.15, S4 = c("mirror") - 0.15, S5 = c("why") - 0.15, S6 = c("joke") - 0.15, S7 = c("end") - 0.12;
  const b1 = [wt("dead", 0), c("q2"), wt("days", c("q2")), wt("money", c("q2"))];
  const b2 = rel(S2, [wt("correlation", c("corr")), wt("sp", c("corr")), c("k044")]);
  const b3 = rel(S3, [wt("fell", c("down")), c("k049"), wt("strategy", c("k049")), wt("percent", c("k049")), c("up"), wt("rose", c("up")), c("k019")]);
  const b4 = rel(S4, [wt("mirror", c("mirror")), c("mirror2"), wt("earns", c("mirror2")), wt("hurts", c("mirror2"))]);
  const b5 = rel(S5, [wt("reason", c("why")), c("r1"), wt("cash", c("r1")), c("r2"), wt("discount", c("r2")), c("r3"), wt("day", c("r3")), wt("market", c("r3"))]);
  const b6 = rel(S6, [wt("backtest", c("joke")), c("joke2"), wt("motive", c("joke2"))]);
  const b7 = rel(S7, [wt("fund", c("end")), wt("secret", c("end")), c("end2"), wt("simpler", c("end2"))]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <M1Pulse t={t} b={b1} /> },
    { at: S2, native: true, el: (t) => <M2Corr t={t} b={b2} /> },
    { at: S3, native: true, el: (t) => <M3Bars t={t} b={b3} /> },
    { at: S4, native: true, el: (t) => <M4Mirror t={t} b={b4} /> },
    { at: S5, native: true, el: (t) => <M5Reasons t={t} b={b5} /> },
    { at: S6, native: true, el: (t) => <M6Motive t={t} b={b6} /> },
    { at: S7, native: true, el: (t) => <M7Secret t={t} b={b7} /> },
  ]);
} };
