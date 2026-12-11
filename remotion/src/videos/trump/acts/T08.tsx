// 08_before — "Does the market move before the post?" (dur 32.1 s). Cues before b117 b099 boring vol attract who spread q hook.
// SFX hits: before heartbeat (post dot beats twice) · b117 pill_up ("30 min before" rises) · b099 pill_down (random-minute meter drops in)
// · attract laser_zap (beam busy wave → post, rings) · who glitch_short (data card glitches in) · q stamp ("A QUESTION" stamp slams)
// · hook riser_2s (gold arcs charge 2 s round the stamp → gold flash + MinuteRing on the cue). Neutral: "a question, not an answer".
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Q0, Q1, Q2, Q3, Q4, Q5, B } from "../figs/08";

const ID = "08_before";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const T08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (o: Record<string, number>, from: number): B => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v - from]));
  const b0 = { move: wt("move", 0), before: wt("before", 0), post: wt("post", 0) };
  const n9 = wt("nine", c("b099"));
  const b1 = rel({ tariff: wt("tariff", c("b117")), nasdaq: wt("nasdaq", c("b117")), s17: wt("seventeen", c("b117")), pct: wt("percent", c("b117")),
    b099: c("b099"), zero: wt("zero", c("b099")), n99: wt("nine", n9 + 0.1) }, c("b117"));
  const b2 = rel({ boring: wt("boring", c("boring")), posts: wt("posts", c("vol")), already: wt("already", c("vol")), news: wt("news", c("vol")), attract: c("attract") }, c("boring"));
  const b3 = rel({ whoW: wt("who", c("who")), sheet: wt("spreadsheet", c("spread")), not: wt("not", c("spread")), subp: wt("subpoena", c("spread")) }, c("who"));
  const b4 = rel({ not: wt("not", c("q")), hook: c("hook") }, c("q"));
  const b5 = rel({ matters: wt("matters", c("hook")), acct: wt("account", c("hook")) }, c("hook"));
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Q0 t={t} b={b0} /> },
    { at: c("b117"), native: true, el: (t) => <Q1 t={t} b={b1} /> },
    { at: c("boring"), native: true, el: (t) => <Q2 t={t} b={b2} /> },
    { at: c("who"), native: true, el: (t) => <Q3 t={t} b={b3} /> },
    { at: c("q"), native: true, el: (t) => <Q4 t={t} b={b4} /> },
    { at: c("hook"), native: true, el: (t) => <Q5 t={t} b={b5} /> },
  ]);
} };
