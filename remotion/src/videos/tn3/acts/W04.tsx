// 04_table — Block two: the table (63.1 s). Blocks4 step 2; 100 rows x 4 columns; row 42 = a market state (context sliders); HOLD/BUY/SELL/CLOSE;
// state-42 Q values land on words (0.12 / 0.05 / 0.08, BUY 0.82 on "two", SELL flips to −0.18 on "eight"); update loop (▲ / ▼, no values); noise → map; demo ≠ real; trap + "?".
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Chip04, Grid04, Cols04, Row42, Update04, Map04, Demo04, Trap04 } from "../figs/04";

const ID = "04_table";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  /** spec-relative word times: every value = word time − spec start */
  const rel = (at: number, o: Record<string, number>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v - at]));
  const A = c("a"), C2 = c("c"), H = c("h"), N = c("n"), P = c("p"), Q = c("q"), S = c("s");
  const ga = rel(A, { hundred: wt("hundred", A), four: wt("four", A), b: c("b"), market: wt("market", c("b")), not: wt("not", c("b")), candle: wt("candle", c("b")), context: wt("context", c("b")),
    trend: wt("trend", c("b")), vol: wt("volatility", c("b")), mom: wt("momentum", c("b")) });
  const co = rel(C2, { action: wt("action", C2), hold: wt("hold", C2), buy: wt("buy", C2), sell: wt("sell", C2), close: wt("close", C2) });
  const rw = rel(H, { number: wt("number", H), q: wt("q", H), value: wt("value", H), scores: wt("scores", H), worked: wt("worked", c("i")), example: wt("example", c("j")), state: wt("state", c("j")),
    fortytwo: wt("forty-two", c("j")), buyk: c("k"), workedk: wt("worked", c("k")), again1: wt("again", c("k")), again2: wt("again", wt("again", c("k")) + 0.1), reads: wt("reads", c("k")), two: wt("two", c("k")),
    disaster: wt("disaster", c("l")), drops: wt("drops", c("l")), eight: wt("eight", c("l")), trade: wt("trade", c("m")), updates: wt("updates", c("m")) });
  const up = rel(N, { up: wt("up", N), failed: wt("failed", N), down: wt("down", N), also: wt("also", c("o")), later: wt("later", c("o")) });
  const mp = rel(P, { noise: wt("noise", P), becomes: wt("becomes", P), map: wt("map", P) });
  const dm = rel(Q, { learn: wt("learn", Q), demo: wt("demo", Q), care: wt("care", Q), money: wt("money", Q), first: wt("first", c("r2")), says: wt("says", c("r2")), proves: wt("proves", c("r2")), nothing: wt("nothing", c("r2")) });
  const tp = rel(S, { trap: wt("trap", S) });
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Chip04 t={t} /> },
    // a-b · 100 rows (counter on "hundred"), 4 columns (on "four"); row 42 = market state; not a candle; context sliders
    { at: A, native: true, el: (t) => <Grid04 t={t} b={ga} /> },
    // c-g · column headers light on hold / buy / sell / close
    { at: C2, native: true, el: (t) => <Cols04 t={t} b={co} /> },
    // h-m · row 42 zoom: Q values land on words; BUY 0.82 on "two"; SELL → −0.18 on "eight" (held through m)
    { at: H, native: true, el: (t) => <Row42 t={t} b={rw} /> },
    // n-o · worked ▲ / failed ▼; next state's row feeds back ("win later")
    { at: N, native: true, el: (t) => <Update04 t={t} b={up} /> },
    // p · noise → lattice ("a map of experience")
    { at: P, native: true, el: (t) => <Map04 t={t} b={mp} /> },
    // q-r2 · demo account; demo ≠ real money
    { at: Q, native: true, el: (t) => <Demo04 t={t} b={dm} /> },
    // s · the trap + "?"
    { at: S, native: true, el: (t) => <Trap04 t={t} b={tp} /> },
  ]);
} };
