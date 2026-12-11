// 08_senses — Upgrade 6: new senses 1–3 (dur 76.3 s). SFX: r transition, c impact, kmpv paper, s12 pill_up, rec drop_bass, cont stamp, pit seal, hook riser.
// Study numbers only on cards (EXT.carry, EXT.cot, EXT.ghr, EXT.vrp). Counter-evidence (recessions, rejected/contested, quarterly/in-sample) gets its own hero beats.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder08, Blind08, Carry08, Kmpv08, Rec08, Cot08, Gor08, Vol08, Qq08, Pit08, Joke08, Hook08 } from "../figs/08";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["08_senses"].words;
const ID = "08_senses";
export const V08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const bl = { cnt: [R("hundred", "blind"), R("thirty-six", "blind")] as [number, number], price: R("price", "blind"), time: R("time", "blind") };
  const ca = { carry: R("carry", "c"), front: R("front", "c"), next: R("next", "c"), pays: R("pays", "c"), hold: R("hold", "c") };
  const K = "kmpv";
  const km = { b08: [R("around", K), R("eight", K, c("s08"))] as [number, number], cls: R("asset", K), b12: [c("s12") - c(K), R("two", K, c("s12"))] as [number, number] };
  const rc = { worst: R("worst", "rec"), coin: R("coincide", "rec"), rec: R("recessions", "rec") };
  const P = "p";
  const ct = { pos: R("positioning", P), cot: c("cot") - c(P), holds: R("holds", P), week: R("every", P), jan: R("fifteenth", P), y86: R("eighty-six", P), data: c("tue") - c(P), tue: R("tuesday", P), fri: R("friday", P) };
  const G = "gor";
  const go = { b31: [0.3, R("thirty-one", G)] as [number, number], rej: c("rej") - c(G), hedg: R("rejected", G), x: R("drive", G), cont: c("cont") - c(G) };
  const V = "v";
  const vo = { vol: R("volatility", V), card: c("vrp") - c(V), gap: R("gap", V), imp: R("implied", V), real: R("realized", V), b15: [R("more", V, c("vrp")), R("fifteen", V, c("vrp"))] as [number, number],
    qtr: R("quarterly", V), yrs: [c("yrs") - c(V), R("five", V, c("yrs"))] as [number, number] };
  const pt = { every: R("every", "pit"), stamp: R("stamped", "pit"), pub: R("public", "pit") };
  const J = "joke";
  const jk = { fri: R("friday", J), tue: R("tuesday", J), smart: R("smart", J), trav: c("joke2") - c(J), time: R("traveler", J) };
  const hk = { min: R("minute", "hook"), q: R("moves", "hook") };
  return [
    // r · TRANSITION: Ladder8 upgrade 6 lit
    { at: 0, native: true, el: (t) => <Ladder08 t={t} /> },
    // blind · v1's 136-tick ring, 136 lands on "thirty-six"; "price" / "time" halves; six empty sense slots
    { at: c("blind"), native: true, el: (t) => <Blind08 t={t} bCnt={bl.cnt} bPrice={bl.price} bTime={bl.time} /> },
    // c/curve/pay · IMPACT: sense 1 carry lit; front / next contract dots; GOLD "carry" gap on "pays"; roll on "hold"
    { at: c("c"), native: true, el: (t) => <Carry08 t={t} bCarry={ca.carry} bFront={ca.front} bNext={ca.next} bPays={ca.pays} bHold={ca.hold} /> },
    // kmpv/s08/s12 · PAPER: Koijen · Moskowitz · Pedersen · Vrugt card; ≈ 0.8 per asset class on "eight"; PILL_UP: 1.2 diversified on "two"
    { at: c(K), native: true, el: (t) => <Kmpv08 t={t} b08={km.b08} b12={km.b12} bClass={km.cls} /> },
    // rec · DROP: coral recession bands drop onto a timeline (no dates); "worst stretches"; "global recessions"
    { at: c("rec"), native: true, el: (t) => <Rec08 t={t} bWorst={rc.worst} bCoin={rc.coin} bRec={rc.rec} /> },
    // p/cot/tue · sense 2 positioning; CFTC COT card 1986 on "eighty-six"; week ring; Tue data → Fri released
    { at: c(P), native: true, el: (t) => <Cot08 t={t} bPos={ct.pos} bCot={ct.cot} bHolds={ct.holds} bWeek={ct.week} bJan={ct.jan} b86={ct.y86} bData={ct.data} bTue={ct.tue} bFri={ct.fri} /> },
    // gor/rej/cont · Gorton · Hayashi · Rouwenhorst card (coral), 31 on "thirty-one"; hedgers → premium ✕ "rejected"; STAMP "contested"
    { at: c(G), native: true, el: (t) => <Gor08 t={t} b31={go.b31} bRej={go.rej} bHedg={go.hedg} bX={go.x} bCont={go.cont} /> },
    // v/vrp/yrs · sense 3 volatility; implied vs realized gap; Bollerslev · Zhou card "> 15%" on "fifteen"; 1990 → 2005 axis
    { at: c(V), native: true, el: (t) => <Vol08 t={t} bVol={vo.vol} bCard={vo.card} bGap={vo.gap} bImp={vo.imp} bReal={vo.real} b15={vo.b15} bQtr={vo.qtr} bYrs={vo.yrs} /> },
    // q/q2 · coral "quarterly" (slow clock vs v1's fast one) and "in-sample" (empty out-of-sample slot)
    { at: c("q"), native: true, el: (t) => <Qq08 t={t} bQ2={c("q2") - c("q")} /> },
    // pit · SEAL: every sense's values stamped at release (point-in-time)
    { at: c("pit"), native: true, el: (t) => <Pit08 t={t} bEvery={pt.every} bStamp={pt.stamp} bPublic={pt.pub} /> },
    // joke/joke2 · Friday report read on Tuesday: backward arrow, ✕ "isn't smart", backward clock "time traveler"
    { at: c(J), native: true, el: (t) => <Joke08 t={t} bFri={jk.fri} bTue={jk.tue} bSmart={jk.smart} bTrav={jk.trav} bTime={jk.time} /> },
    // hook · RISER: order-book ladder flickers, minute clock, "?"
    { at: c("hook"), native: true, el: (t) => <Hook08 t={t} bMin={hk.min} bQ={hk.q} /> },
  ];
} };
