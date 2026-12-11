// 03_late — ROUND 1: the deadline (dur 41.8 s). SFX: s1 big_reveal (ladder lights round 1, coral rings) · rule ticking (Clock45 sweeps to 45 while "45" counts)
// · n152 ROLL 1.3 s ("152" lands, 152 of 237 dots coral) · two3 punch ("2 of 3" pill slams + rays) · p14 pill_down ("14%" drops into the share ring)
// · n872 ROLL 1.2 s ("872" with the 45-day spiral winding past a year) · rec glitch (year ruler jitters in, record bar) · f200 coin+stamp ($200 coin flips + slam)
// · k5 pop ("$5,000" pan) · m5 slam ("$5,000,000" pan + shake, beam stays level) · joke record_scratch (shake, "fine" struck → "a subscription") · hook riser ("?" vault).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Round03, Rule03, N152, P14, N872, Fine03, Keep03 } from "../figs/03";

const ID = "03_late";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const C03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const b0 = rel("s1", [["deadline", "s1"]]);
  const br = rel("rule", [["law", "rule"], ["forty-five", "rule"], ["days", "rule"], ["report", "rule"]]);
  const bn = rel("n152", [["two", "n152"], ["members", "n152"], ["filed", "late"], ["late", "late"], "two3", ["three", "two3"]]);
  const bp = rel("p14", [["all", "p14"], ["trades", "p14"], ["after", "p14"], ["deadline", "p14"], "corr", ["corrected", "corr"]]);
  const b8 = rel("n872", [["trades", "n872"], ["year", "n872"], ["late", "n872"], "rec", ["almost", "rec"], ["five", "rec"], ["years", "rec"]]);
  const bf = rel("fine", ["f200", ["dollars", "f200"], "flat", "k5", ["five", "k5"], "m5", ["million", "m5"], "joke", ["fine", "joke"], ["subscription", "joke"]]);
  const bk = rel("keep", [["late", "keep"], ["mind", "keep"], "hook", ["back", "hook"], ["very", "hook"], ["number", "hook"], ["expect", "hook"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Round03 t={t} b={b0} /> },
    { at: c("rule"), native: true, el: (t) => <Rule03 t={t} b={br} /> },
    { at: c("n152"), native: true, el: (t) => <N152 t={t} b={bn} /> },
    { at: c("p14"), native: true, el: (t) => <P14 t={t} b={bp} /> },
    { at: c("n872"), native: true, el: (t) => <N872 t={t} b={b8} /> },
    { at: c("fine"), native: true, el: (t) => <Fine03 t={t} b={bf} /> },
    { at: c("keep"), native: true, el: (t) => <Keep03 t={t} b={bk} /> },
  ]);
} };
