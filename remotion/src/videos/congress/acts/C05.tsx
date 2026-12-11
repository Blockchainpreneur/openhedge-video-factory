// 05_board — ROUND 3: the leaderboard (dur 63.7 s). SFX: s3 big_reveal (ladder round 3, teal rings + dashed slots) · top whoosh (gold line + "the top")
// · tm/db/gg/kc shutter+pluck_up (portrait lands with rings, mint bar grows to +19/+18/+18/+17 on the value word) · np shutter (Pelosi ring + "#7", +11 bar)
// · mtg shutter (MTG portrait + "top 10" bracket) · n473 ROLL 1.0 s off 0.3 ("473" + 473 dots) · bot drop_bass (coral flash line, board flips to the bottom)
// · mn/ad/as shutter+pluck_down (monogram rings, coral bars −25/−21/−20) · pick tension ("?" over each portrait) · p7 pill_up (+7 % bar) · m3 pill_down (−3 % bar)
// · luck glitch (glitch-in, lilac 13–18 % band) · joke pop ("not even in Congress") · hook riser (dashed crash glyph + "?").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Round05, Rule05, Top05, Mtg05, Bot05, Pick05, Past05, Stay05, Luck05, Fund05, Joke05, Hook05 } from "../figs/05";

const ID = "05_board";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const C05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const b0 = rel("s3", [["leaderboard", "s3"]]);
  const br = rel("rule", [["twenty-five", "rule"], ["purchases", "rule"], "rank", ["beat", "rank"], ["year", "rank"]]);
  const bt = rel("top", ["tm", ["nineteen", "tm"], "db", ["eighteen", "db"], "gg", ["eighteen", "gg"], "kc", ["seventeen", "kc"], "np", ["seventh", "np"], ["eleven", "np"]]);
  const bm = rel("mtg", [["makes", "mtg"], ["top", "mtg"], ["ten", "mtg"], "n473", ["four", "n473"], ["purchases", "n473"]]);
  const bb = rel("bot", [["bottom", "bot"], "mn", ["twenty-five", "mn"], "ad", ["twenty-one", "ad"], "as", ["twenty", "as"]]);
  const bp = rel("pick", [["could", "pick"], ["picked", "pick"], ["winners", "pick"], ["advance", "pick"]]);
  const bq = rel("past", [["ranked", "past"], ["twenty", "past"], ["twenty-two", "past"], "test", ["watched", "test"], ["twenty-three", "test"], ["on", "test"]]);
  const bs = rel("stay", [["top", "stay"], ["ahead", "stay"], "p7", "m3", ["minus", "m3"], ["three", "m3"], ["everyone", "m3"]]);
  const bl = rel("luck", [["thirteen", "luck"], ["eighteen", "luck"], ["random", "luck"], ["shuffles", "luck"], ["gap", "luck"], ["big", "luck"]]);
  const bf = rel("fund", [["buying", "fund"], ["last", "fund"], ["best", "fund"], ["fund", "fund"]]);
  const bj = rel("joke", [["performance", "joke"], ["promise", "joke"], ["not", "joke"], ["congress", "joke"]]);
  const bh = rel("hook", [["did", "hook"], ["see", "hook"], ["crashes", "hook"], ["coming", "hook"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Round05 t={t} b={b0} /> },
    { at: c("rule"), native: true, el: (t) => <Rule05 t={t} b={br} /> },
    { at: c("top"), native: true, el: (t) => <Top05 t={t} b={bt} /> },
    { at: c("mtg"), native: true, el: (t) => <Mtg05 t={t} b={bm} /> },
    { at: c("bot"), native: true, el: (t) => <Bot05 t={t} b={bb} /> },
    { at: c("pick"), native: true, el: (t) => <Pick05 t={t} b={bp} /> },
    { at: c("past"), native: true, el: (t) => <Past05 t={t} b={bq} /> },
    { at: c("stay"), native: true, el: (t) => <Stay05 t={t} b={bs} /> },
    { at: c("luck"), native: true, el: (t) => <Luck05 t={t} b={bl} /> },
    { at: c("fund"), native: true, el: (t) => <Fund05 t={t} b={bf} /> },
    { at: c("joke"), native: true, el: (t) => <Joke05 t={t} b={bj} /> },
    { at: c("hook"), native: true, el: (t) => <Hook05 t={t} b={bh} /> },
  ]);
} };
