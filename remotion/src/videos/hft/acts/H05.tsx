import React from "react";
import type { Act, Spec } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder, ROUND_COL } from "../story";
import { ChipT, Listen05, TwoH05, Dial05, Burst05, Late05, Wrong05, Tokyo05, Light05, Fra05, Scenic05, Phys05, P500, Fees05 } from "../figs/05";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["05_laptop"].words;
// 05_laptop — Test 3: how fast am I? (dur 77.5 s). SFX: f92 (ping), h500 (crash).
const ID = "05_laptop";
export const H05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: string) => wt(w, c(after ?? from)) - c(from);
  const PG = "prog";
  const ls = { listens: R("listens", PG), four: R("four", PG), live: R("live", PG), laptop: R("laptop", PG, "home"), home: R("home", PG, "home"), late: R("late", PG, "late"), every: R("every", PG, "late") };
  const TW = "two";
  const tw = { two: R("two", TW), hours: R("hours", TW), cnt: R("three", TW, "n356"), land: R("thousand", TW, "n356"), trades: R("trades", TW, "n356") };
  const F = "f92";
  const dl = { fastest: R("fastest", F), binance: R("binance", F), reached: R("reached", F), n92: R("ninety-two", F), typical: R("typical", F, "t133"), n133: R("thirty-three", F, "t133") };
  const WO = "worse";
  const bu = { moment: R("moment", WO), jumps: R("jumps", WO, "burst"), sends: R("sends", WO, "burst"), thousands: R("thousands", WO, "burst"), queue: R("queue", WO, "queue") };
  const H = "h500";
  const lt = { caught: R("caught", H), half: R("half", H), late: R("late", H) };
  const WR = "wrong";
  const wr = { slow: R("slow", WR), country: c("country") - c(WR), wrong: R("wrong", WR, "country"), countryW: R("country", WR, "country") };
  const TK = "tokyo";
  const tk = { engine: R("engine", TK), amazon: R("amazons", TK), data: R("data", TK), tokyo: R("tokyo", TK), everyone: R("everyone", TK, "least"), ends: R("ends", TK, "least") };
  const lg = { fiber: R("glass", "light"), thirds: R("two", "light"), vacuum: R("vacuum", "light") };
  const FR = "fra";
  const fr = { straight: R("straight", FR), frank: R("frankfurt", FR), tokyo: R("tokyo", FR), m46: R("forty-six", FR, "m46"), one: R("one", FR, "m46") };
  const sc = { cables: R("cables", "scenic"), home: R("home", "scenic"), scenic: R("scenic", "scenic") };
  const PH = "phys";
  const ph = { beats: R("beats", PH), physics: R("physics", PH), rent: R("rent", PH, "rent"), next: R("next", PH, "rent") };
  const p5 = { half: R("half", "p500"), same: R("same", "p500"), two: R("two", "p500") };
  const fe = { fee: R("fee", "fees") };
  const specs: Spec[] = [
    // r · Ladder, test 3 lit
    { at: 0, native: true, el: (t) => <Ladder t={t} step={3} /> },
    // prog/home/late · 4 venue nodes light on "four"; arcs on "listens"; packets on "live"; laptop on "laptop"; arcs wiggle on "home"; lateness clock on "late"
    { at: c(PG), native: true, el: (t) => <Listen05 t={t} b={ls} /> },
    // two/n356 · 2-h ring sweeps, "2 h" on "hours"; 356,763 counts from "three", lands on "thousand"; "trades" pill
    { at: c(TW), native: true, el: (t) => <TwoH05 t={t} b={tw} /> },
    // f92/t133 · PING: dial on the cue; GOLD Binance trade on "Binance"; 92 ms on "ninety-two"; 133 ms on "thirty-three" (typical)
    { at: c(F), native: true, el: (t) => <Dial05 t={t} b={dl} /> },
    // worse/burst/queue · GOLD price jumps on "jumps"; message ticks spray on "sends/thousands"; stack into a queue on "queue"
    { at: c(WO), native: true, el: (t) => <Burst05 t={t} b={bu} /> },
    // h500 · CRASH: coral queue shakes, dial swings, "≈ 500 ms" on "half"
    { at: c(H), native: true, el: (t) => <Late05 t={t} b={lt} /> },
    // wrong/country · laptop + "slow" struck on "slow"; globe on the country cue, GOLD dot on "wrong", dashed route on "country"
    { at: c(WR), native: true, el: (t) => <Wrong05 t={t} b={wr} /> },
    // tokyo/least · Binance logo, GOLD engine, Amazon logo, data-centre outline, "Tokyo"; probes converge from "everyone" to "ends"
    { at: c(TK), native: true, el: (t) => <Tokyo05 t={t} b={tk} /> },
    // light · wavefronts c vs 2/3 c; fibre on "glass"; "2/3 c" on "two thirds"; "c · vacuum" on "vacuum"
    { at: c("light"), native: true, el: (t) => <Light05 t={t} b={lg} /> },
    // fra/m46 · LagArc Frankfurt → Tokyo "9,333 km"; "46 ms" on "forty-six"; "one way" on "one"
    { at: c(FR), native: true, el: (t) => <Fra05 t={t} b={fr} /> },
    // scenic · real cables meander on "cables"; home route on "home"; slow packet on "scenic"
    { at: c("scenic"), native: true, el: (t) => <Scenic05 t={t} b={sc} /> },
    // phys/rent · light cone; too-fast line struck on "beats"; forbidden hatch + "physics"; building + "rent", me moves in; rings on "next"
    { at: c(PH), native: true, el: (t) => <Phys05 t={t} b={ph} /> },
    // p500 · DecayCurve callback; cursor to 500 ms on "half"; 0.22 lands on "two"
    { at: c("p500"), native: true, el: (t) => <P500 t={t} b={p5} /> },
    // fees · "?" + coral "fees paid: 0" on "fee"
    { at: c("fees"), native: true, el: (t) => <Fees05 t={t} b={fe} /> },
  ];
  // persistent dimmed "TEST 3" chip + mini window on every beat after the ladder (t + at = act time)
  return specs.map((s, i) => (i === 0 ? s : { ...s, el: (t: number) => <>{s.el(t)}<ChipT t={t + s.at} n={3} c={ROUND_COL[2]} /></> }));
} };
