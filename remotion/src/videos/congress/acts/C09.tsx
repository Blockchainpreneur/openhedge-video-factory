// 09_pelosi — ROUND 6: Pelosi (dur 85.7 s). SFX hits: s6 big_reveal (ladder lights round 6 + portrait), b112 slam (her bar slams up to +11.2%),
// l3 confirm (luck dial 3 %), pub ticking (45-day clock sweeps; white "public" dot on "public"), p78 pill_down (a second bar drops 11.2 → 7.8),
// l16 glitch (dial 16 % shakes), nv impact_metal (portfolio ring slams), p25 drop_bass+pluck_down (bar drops 7.8 → 2.5), l55 glitch (dial 55 %),
// sp shutter (158-dot disc rings in), n148 ROLL 1.0 s off 0.2 ("148" of 158), joke pop ("copy him"), k315 ROLL 1.2 s → ding (mint ray 31.5 %/yr counts),
// nq pop (Nasdaq-100 ray 20.5 + logo), guess tension ("?"), k358 slam (big-tech ray 35.8), etf paper_slide (NANC card slides in), e226 pill_down (teal ray 22.6),
// e456 pill_up (mint ray 45.6), p78c pill_down (78 % call-option ring), both whoosh (± band widens), hook riser ("?" + Capitol).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Round6, Edge09, Delay09, Nvda09, Spouse09, Port09, Etf09, Opt09, Hook09 } from "../figs/09";
const ID = "09_pelosi";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const C09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const b6 = rel("s6", [["nancy", "s6"], ["pelosi", "s6"]]);
  const be = rel("b112", [["eleven", "b112"], ["later", "b112"], "l3", ["three", "l3"], "real", ["genuine", "real"]]);
  const bd = rel("pub", [["public", "pub"], "p78", ["drops", "p78"], "l16", ["sixteen", "l16"], "cost"]);
  const bn = rel("nv", [["nvidia", "nv"], "p25", ["five", "p25"], "l55", "one", ["one", "one"]]);
  const bs = rel("sp", [["husband", "sp"], "n148", ["fifty-eight", "n148"], "joke", ["him", "joke"]]);
  const bp = rel("port", ["k315", "nq", "guess", "mag", ["seven", "mag"], ["equal", "mag"], "k358", "tech", ["market", "tech"], ["big", "tech"]]);
  const bt = rel("etf", [["nicknamed", "etf"], "e226", "e456", "dems", ["democrats", "dems"], ["not", "dems"]]);
  const bo = rel("opt", ["p78c", ["call", "p78c"], "stock", "both", ["louder", "both"], ["ways", "both"]]);
  const bh = rel("hook", [["copy", "hook"], ["not", "hook"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Round6 t={t} b={b6} /> },
    { at: c("b112"), native: true, el: (t) => <Edge09 t={t} b={be} /> },
    { at: c("pub"), native: true, el: (t) => <Delay09 t={t} b={bd} /> },
    { at: c("nv"), native: true, el: (t) => <Nvda09 t={t} b={bn} /> },
    { at: c("sp"), native: true, el: (t) => <Spouse09 t={t} b={bs} /> },
    { at: c("port"), native: true, el: (t) => <Port09 t={t} b={bp} /> },
    { at: c("etf"), native: true, el: (t) => <Etf09 t={t} b={bt} /> },
    { at: c("opt"), native: true, el: (t) => <Opt09 t={t} b={bo} /> },
    { at: c("hook"), native: true, el: (t) => <Hook09 t={t} b={bh} /> },
  ]);
} };
