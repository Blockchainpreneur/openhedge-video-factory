// 06_markets — Q3 "Which markets listen?" (dur 47.4 s). Cues s3 grid tar gold why eur fx oil bonds one joke hook pred.
// SFX hits: s3 big_reveal (ladder rings burst) · grid pop_bubble_multi (32 heatmap cells spring in) · gold cash (gold halo on Gold·Tariffs)
// · eur zap_link (white zap China/Fed header → euro cells) · oil pill_up ("war · oil" pill rises) · one tapestop+impact_metal (grid slows/dims, white rings + flatline)
// · pred riser_2s (podium steps charge 2 s, flash + "?" on the cue).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { M0Ladder, M1Heat, M2List, M3Pod, B } from "../figs/06";

const ID = "06_markets";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const T06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (o: Record<string, number>, from: number): B => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v - from]));
  const b0 = { mk: wt("markets", 0), ls: wt("listen", 0) };
  const G = c("grid");
  const z1 = wt("zero", c("one"));
  const b1 = rel({
    ten: wt("ten", G), four: wt("four", G), tar: c("tar"), stock: wt("stock", c("tar")), ind: wt("indices", c("tar")),
    gold: c("gold"), g21: wt("twenty-one", c("gold")), why: c("why"), growth: wt("growth", c("why")), hides: wt("hides", c("why")),
    eur: c("eur"), fed: wt("fed", c("eur")), euro: wt("euro", c("eur")), f15: wt("fifteen", c("eur")), f17: wt("seventeen", c("eur")),
    fx: c("fx"), read: wt("read", c("fx")), quiet: wt("quietly", c("fx")), three: wt("three", c("fx")), time: wt("time", c("fx")), zones: wt("zones", c("fx")),
    oil: c("oil"), oilw: wt("oil", c("oil")), crude: wt("crude", c("oil")), e18: wt("eighteen", c("oil")),
    bonds: c("bonds"), treas: wt("treasury", c("bonds")), yen: wt("yen", c("bonds")),
    one: c("one"), o1: wt("one", c("one")), pt: wt("point", c("one")), z1, z2: wt("zero", z1 + 0.1), every: wt("every", c("one")),
  }, G);
  const J = c("joke");
  const b2 = rel({ bond: wt("bond", J), wars: wt("wars", J), crash: wt("crashes", J), zero: wt("zero", J), post: wt("post", J), doesn: wt("doesn", J), list: wt("list", J) }, J);
  const H = c("hook");
  const b3 = rel({ single: wt("single", H), moved: wt("moved", H), most: wt("most", H), pred: c("pred"), loud: wt("loudest", c("pred")) }, H);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <M0Ladder t={t} b={b0} /> },
    { at: G, native: true, el: (t) => <M1Heat t={t} b={b1} /> },
    { at: J, native: true, el: (t) => <M2List t={t} b={b2} /> },
    { at: H, native: true, el: (t) => <M3Pod t={t} b={b3} /> },
  ]);
} };
