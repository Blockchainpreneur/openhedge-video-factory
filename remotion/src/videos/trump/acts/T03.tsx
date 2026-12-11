// 03_data — the clock test, the ruler, the markets, the control group, the six questions (dur 78.8 s).
// SFX: check whoosh_slow (clock slides in) · stamp clock_ticking (clock snaps, seconds tick to :40) · candle impact_soft (candle + pulse) · drop drop_bass (coral notch + shake)
// · rip riser_1s(end) + pill_up (next candle charges, shoots up "+3%") · inorder laser_zap (gold laser reads the words in order) · right blip_confirm (big check)
// · ruler transition (XMeter arrives) · r1 tick_soft / r3 impact_punch / r10 impact_heavy (needle lands ON each cue) · list pop_bubble_multi (10 slots bubble)
// · rand ROLL 1.40 s (40,000) · excl blip_error (coral rays) · road transition (ladder) · k1…k6 impact_punch (rings) · hook riser_1s(end) (ring 1 charges → "?").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { D3Clock, D3Post, D3Order, D3Five, D3Norm, D3Markets, D3Rand, D3Road, D3Hook } from "../figs/03";

const ID = "03_data";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const T03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const clk = [wt("tested", 0), c("stamp"), wt("tariff", c("stamp")), wt("one", c("stamp")), wt("forty", c("stamp")), c("candle"), wt("triples", c("candle")), c("drop")];
  const why = c("why");
  const post = [R("twenty-five", "why"), c("pause") - why, wt("hundred", c("pause")) - why, wt("later", c("pause")) - why, c("rip") - why, wt("three", c("rip")) - why];
  const ord = [R("read", "order"), c("inorder") - c("order"), wt("order", c("inorder")) - c("order"), c("right") - c("order")];
  const five = [wt("post", c("five")) - c("ruler"), wt("measure", c("five")) - c("ruler"), wt("five", c("five")) - c("ruler")];
  const nm = c("norm"); const norm = [R("exact", "norm"), R("twenty", "norm"), c("r1") - nm, c("r3") - nm, c("r10") - nm, wt("extreme", c("r10")) - nm];
  const mk = c("mk"); const mw = (w: string) => wt(w, c("list")) - mk;
  const mkts = [c("list") - mk, mw("nasdaq"), mw("s"), mw("dow"), mw("russell"), mw("treasury"), mw("oil"), mw("gold"), mw("euro"), mw("yen")];
  const r0 = c("rand") - 0.25; const rw = (w: string, from: string) => wt(w, c(from)) - r0;
  const rand = [c("rand") - r0, rw("forty", "rand"), c("excl") - r0, rw("inflation", "excl"), rw("jobs", "excl"), rw("fed", "excl"), rw("thrown", "excl")];
  const rd = c("road"); const road = [...["k1", "k2", "k3", "k4", "k5", "k6"].map((k) => c(k) - rd), c("hook") - rd];
  const h0 = c("hook") - 0.25; const hook = [0.25, wt("silly", c("hook")) - h0, wt("isn", c("hook")) - h0];
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <D3Clock t={t} b={clk} /> },
    { at: why, native: true, el: (t) => <D3Post t={t} b={post} /> },
    { at: c("order"), native: true, el: (t) => <D3Order t={t} b={ord} /> },
    { at: c("ruler"), native: true, el: (t) => <D3Five t={t} b={five} /> },
    { at: nm, native: true, el: (t) => <D3Norm t={t} b={norm} /> },
    { at: mk, native: true, el: (t) => <D3Markets t={t} b={mkts} /> },
    { at: r0, native: true, el: (t) => <D3Rand t={t} b={rand} /> },
    { at: rd, native: true, el: (t) => <D3Road t={t} b={road} /> },
    { at: h0, native: true, el: (t) => <D3Hook t={t} b={hook} /> },
  ]);
} };
