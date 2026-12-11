import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder, QMark } from "../story";
import { Svg, Pill, Lb, W, rp, GOLD, NEG, Pulse } from "../motifs";
import { Board02, Rules02, Lever02, Chain02, Lap02, Funnel02, Theo02 } from "../figs/02";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["02_setup"].words;
// 02_setup — cues ice akey lbs iran harv now who follow | how yes one zero none chain pub lap | dl m250 n45 b75 f459 n276 theo off bank | plan l1..l5 sq (dur 104.3 s).
// CONTEXT COMPILATION (ice → follow, ONE spec): five thin-line evidence cards (outlet pill + date + one big number), each lands as a hero card (paper_slide on ice/iran/harv),
// then flies into the dock; the dock is chained by Links; "now" (transition) = Wall Street → Polymarket; "who" = all five orbit a "?" ("winners?", "follow them?" before the riser end).
// SFX: yes pill_up (YES/NO tokens), none glass_crack (lever struck), pub data_scan (orbit rings), dl whoosh, n45 / f459 tick rolls (counters), b75 cash ($75.3B lands), l1 punch (ladder).
const ID = "02_setup";
export const P02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const A = ["ice", "akey", "lbs", "iran", "harv"].map(c);
  const Wd = [
    [R("the", "ice"), R("exchange", "ice"), R("up", "ice"), R("two", "ice"), R("billion", "ice"), R("polymarket", "ice")], // 1.44 3.31 4.71 4.93 5.23 6.71
    [R("year", "akey"), R("study", "akey"), R("akey", "akey"), R("three", "akey"), R("sixty-eight", "akey"), R("percent", "akey"), R("lost", "akey")], // .73 1.04 1.72 2.50 3.39 4.71 6.13
    [R("london", "lbs"), R("yale", "lbs"), R("three", "lbs"), R("percent", "lbs"), R("skilled", "lbs")], // 1.05 2.30 3.22 3.59 5.28
    [R("block", "iran"), R("reports", "iran"), R("fresh", "iran"), R("about", "iran"), R("million", "iran"), R("hours", "iran"), R("strikes", "iran")], // 1.21 1.72 2.16 3.47 3.71 4.66 6.01
    [R("harvard", "harv"), R("paper", "harv"), R("flags", "harv"), R("hundred", "harv"), R("million", "harv"), R("anomalous", "harv")], // 1.13 2.85 3.44 3.95 5.28 6.21
  ];
  const fin = [c("now"), wt("bought", c("now")), c("who"), wt("winners", c("who")), wt("follow", c("follow"))]; // 34.47 35.64 36.20 37.81 39.29
  const how = c("how");
  const rules = [wt("question", how) - how, c("yes") - how, wt("no", c("yes")) - how, c("one") - how, wt("one", c("one")) - how, c("zero") - how, wt("nothing", c("zero")) - how]; // 1.42 1.12 3.29 4.26 6.06 6.95 8.23
  const lev = [R("leverage", "none")]; // 1.04
  const ch = c("chain");
  const chain = [wt("blockchain", ch) - ch, c("pub") - ch, wt("wallet", c("pub")) - ch, wt("trade", c("pub")) - ch, wt("price", c("pub")) - ch, wt("public", c("pub")) - ch, wt("second", c("pub")) - ch]; // 1.07 2.02 2.49 3.46 4.58 5.74 6.86
  const lap = [R("street", "lap"), R("subpoena", "lap"), R("here", "lap"), R("laptop", "lap"), R("social", "lap")]; // .35 1.40 2.30 3.01 4.32
  const dl = c("dl"); const D = (w: string, from: string) => wt(w, c(from)) - dl; const K = (k: string) => c(k) - dl;
  const fun = [D("pulled", "dl"), D("decided", "m250"), D("least", "m250"), D("thousand", "m250"), K("n45"), D("eighty-three", "n45"), K("b75"), D("billion", "b75"),
    K("f459"), D("million", "f459"), K("n276"), D("two", "n276"), D("million", "n276")];
  const th = c("theo"); const T = (w: string, from: string) => wt(w, c(from)) - th;
  const theo = [T("leaderboard", "theo"), c("off") - th, T("my", "off"), T("zero", "off"), T("percent", "off"), c("bank") - th, T("worse", "bank"), T("bank", "bank")]; // 1.58 2.39 2.40 4.12 5.46 5.98 6.32 8.04
  const plan = c("plan"); const beats = ["l1", "l2", "l3", "l4", "l5"].map((k) => c(k) - plan); const sq = c("sq") - plan;
  const fif = wt("fifteen", c("l5")) - plan; const sup = wt("supposedly", c("sq")) - plan;
  return [
    // ice → follow · the evidence board (ONE spec): ICE $2B → Akey 68.8% → LBS·Yale ≈3% → The Block ≈$1M → Harvard Law $143M; Wall Street → Polymarket; orbit "?"
    { at: 0, native: true, el: (t) => <Board02 t={t} A={A} Wd={Wd} fin={fin} /> },
    // how / yes / one / zero · PILL_UP: question → YES / NO shares; YES → $1 ("right"), NO → $0 ("wrong")
    { at: how, native: true, el: (t) => <Rules02 t={t} b={rules} /> },
    // none · GLASS CRACK: the lever struck, "no leverage"
    { at: c("none"), native: true, el: (t) => <Lever02 t={t} b={lev} /> },
    // chain / pub · DATA SCAN: blocks chain; wallet / trade / price orbit rings; "public"; the second clock + "to the second"
    { at: ch, native: true, el: (t) => <Chain02 t={t} b={chain} /> },
    // lap · Wall Street → subpoena (seal); here → laptop; "social life" struck
    { at: c("lap"), native: true, el: (t) => <Lap02 t={t} b={lap} /> },
    // dl → n276 · WHOOSH: funnel + filter ≥ $250K; 45,283 · $75.3B (CASH) · 459,461,522 · 2,764,117 land on their words and fly into the lattice
    { at: dl, native: true, el: (t) => <Funnel02 t={t} b={fun} /> },
    // theo / off / bank · Theo4 #1: $22,053,934 vs $22,029,972 (to scale), dial → 0.1% on "percent"; bank glyph wobbles on "worse"
    { at: th, native: true, el: (t) => <Theo02 t={t} b={theo} /> },
    // plan / l1..l5 · PUNCH: "5 tests" + ladder intro; "$15.4M" by Swiss Tony on "fifteen"; sq → test 1 lit, "?" on "supposedly"
    { at: plan, native: true, el: (t) => t < sq
      ? <Ladder t={t} beats={beats}>
          <g opacity={rp(t, 0, 0.3)}><Pill x={960} y={110} s="5 tests" size={36} /></g>
          {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={1080 + k * 40} cy={170} r={6} fill={t >= beats[k] ? "#fff" : W(0.3)} opacity={rp(t, k * 0.1, 0.3)} />)}
          <g opacity={rp(t, fif, 0.3)}><Lb x={1500} y={730} s="$15.4M" size={44} c={GOLD} a="start" /></g>
          <Pulse x={600} y={500} t={t} at={beats[0]} c={W(0.7)} R={420} n={2} />
        </Ladder>
      : <Ladder t={t - sq + 2} step={1}>
          {t >= sup && <QMark t={t} at={sup} x={1500} y={238} size={110} fs={false} />}
          {t >= sup && <Pulse x={600} y={500} t={t} at={sup} c={NEG} R={200} n={2} />}
        </Ladder> },
  ];
} };
void Svg;
