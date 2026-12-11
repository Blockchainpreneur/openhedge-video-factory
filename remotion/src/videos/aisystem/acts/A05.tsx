// 05_rules — learn | freeze | lock | fingerprint | blind test (20 months) | v47 = a diary | $45 per trade | 1 NQ contract · $20/pt | flat at night | the three opponents | place your bet (dur 52.9 s).
// SFX → visual: freeze impact_metal+magnet (the lock slams onto the 2024|2025 boundary: charge → rings + halo + shake, the learn bar ices over)
// · m20 ROLL 1.0 s "20" months (lands + halo, held to v47) · cost cash ("$45" slams next to the one-trade square, coral rings)
// · o1 type_burst (the rule's code line types in, GOLD glitch, slot 1 lights) · o2 coin_single (the coin drops in spinning, LILAC rings, slot 2 lights)
// · bet2 heartbeat (the grid and the coin thump; faint "?" ≤ 1 s on "bet").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Freeze05, Diary05, Cost05, Opp05, Bet05 } from "../figs/05";

const ID = "05_rules";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const fr = [c("learn"), wt("twenty", 0), wt("twenty-four", 0), c("freeze"), wt("froze", c("freeze")), c("lock"), wt("locked", c("lock")), c("sha"), wt("fingerprinted", c("sha")),
    c("test"), wt("trade", c("test")), wt("twenty-five", c("test")), wt("twenty-six", c("test")), c("m20"), wt("months", c("m20")), wt("never", c("m20")), wt("seen", c("m20"))];
  const S2 = c("v47") - 0.15;
  const di = rel(S2, [c("v47"), wt("version", c("v47")), wt("forty-seven", c("v47")), c("v47b"), wt("backtest", c("v47b")), c("v47c"), wt("diary", c("v47c"))]);
  const S3 = c("cost") - 0.2;
  const co = rel(S3, [c("cost"), wt("forty-five", c("cost")), c("comm"), c("slip"), wt("point", c("slip")), wt("each", c("slip")), wt("way", c("slip")), c("nq"), wt("nasdaq", c("nq")),
    wt("contract", c("nq")), c("pt"), wt("point", c("pt")), c("flat"), wt("night", c("flat"))]);
  const S4 = c("opp") - 0.2;
  const op = rel(S4, [c("opp"), wt("opponents", c("opp")), c("o1"), wt("single", c("o1")), wt("line", c("o1")), wt("code", c("o1")), c("o1b"), wt("ten", c("o1b")), wt("first", c("o1b")),
    wt("up", c("o1b")), wt("buy", c("o1b")), c("o1c"), wt("down", c("o1c")), wt("sell", c("o1c")), c("o1d"), wt("hour", c("o1d")), c("o2"), wt("coin", c("o2")), wt("flip", c("o2")),
    c("o2b"), wt("ais", c("o2b")), wt("exact", c("o2b")), wt("times", c("o2b")), c("o3"), wt("doing", c("o3")), wt("nothing", c("o3")), c("zero"), wt("dollars", c("zero"))]);
  const S5 = c("bet") - 0.2;
  const be = rel(S5, [c("bet"), wt("inputs", c("bet")), wt("against", c("bet")), wt("coin", c("bet")), c("bet2"), wt("bet", c("bet2"))]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Freeze05 t={t} b={fr} /> },
    { at: S2, native: true, el: (t) => <Diary05 t={t} b={di} /> },
    { at: S3, native: true, el: (t) => <Cost05 t={t} b={co} /> },
    { at: S4, native: true, el: (t) => <Opp05 t={t} b={op} /> },
    { at: S5, native: true, el: (t) => <Bet05 t={t} b={be} /> },
  ]);
} };
