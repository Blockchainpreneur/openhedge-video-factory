// 06_crash — ROUND 4: the crashes (dur 65.3 s). SFX: s4 big_reveal (ladder lights round 4 + crash rings 2020 · 2025), covid drone (COVID card + week cells),
// t589 ROLL 1.2 s ("589 trades" + packets), sold crash (coral rings + shake, sold bar drops to −27 %), sp24 drop_bass (gold S&P bar −24 % + shake),
// cash impact_metal (empty cash ring slams), lib transition (Liberation Day card), t508 ROLL 1.0 s off 0.6 ("508 trades"), beat pill_up (mint +3.2 % bar),
// mtg riser→shutter (white flash + MTG PhotoRing lands), p28 ding+pluck_up ("3 months later" pulse, +28 % vs +20.7 %), why tension (struck "why" ring),
// hook riser ("?" + noise field), yes swell (signal dots align into a mint ring → AMOUNT cell → "the amounts").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Round4, Covid06, Drop06, Cash06, Lib06, Beat06, Mtg06, Why06, App06, Hook06 } from "../figs/06";
const ID = "06_crash";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const C06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const b0 = rel("s4", [["crashes", "s4"]]);
  const bc = rel("covid", [["first", "covid"], ["four", "wk4"], ["weeks", "wk4"], ["crash", "wk4"], "m44", "t589", ["trades", "t589"]]);
  const bd = rel("sold", [["sold", "sold"], ["twenty-seven", "sold"], ["next", "sold"], "sp24", ["twenty-four", "sp24"], ["bought", "bought"], ["about", "bought"], ["market", "bought"]]);
  const bk = rel("cash", [["moved", "cash"], ["cash", "cash"], "nobody"]);
  const bl = rel("lib", [["liberation", "lib"], ["april", "lib"], "t508", ["week", "t508"], ["trades", "t508"]]);
  const bb = rel("beat", [["sold", "beat"], ["beat", "beat"], ["two", "beat"], ["over", "beat"], ["months", "beat"], "rebound", ["like", "rebound"], ["people", "rebound"]]);
  const bm = rel("exc", [["exception", "exc"], "mtg", ["bought", "mtg"], ["forty", "mtg"], ["week", "mtg"], "p28", ["up", "p28"], ["twenty-eight", "p28"], ["seven", "ahead"]]);
  const bw = rel("why", [["cant", "why"], ["tell", "why"], ["traded", "why"], "dates", ["dates", "dates"], ["prices", "dates"]]);
  const ba = rel("app", [["congress", "app"], ["traded", "app"], ["everyone", "app"], ["else", "app"], ["app", "app"]]);
  const bh = rel("hook", [["signal", "hook"], "yes", ["hiding", "yes"], ["amounts", "yes"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Round4 t={t} b={b0} /> },
    { at: c("covid"), native: true, el: (t) => <Covid06 t={t} b={bc} /> },
    { at: c("sold"), native: true, el: (t) => <Drop06 t={t} b={bd} /> },
    { at: c("cash"), native: true, el: (t) => <Cash06 t={t} b={bk} /> },
    { at: c("lib"), native: true, el: (t) => <Lib06 t={t} b={bl} /> },
    { at: c("beat"), native: true, el: (t) => <Beat06 t={t} b={bb} /> },
    { at: c("exc"), native: true, el: (t) => <Mtg06 t={t} b={bm} /> },
    { at: c("why"), native: true, el: (t) => <Why06 t={t} b={bw} /> },
    { at: c("app"), native: true, el: (t) => <App06 t={t} b={ba} /> },
    { at: c("hook"), native: true, el: (t) => <Hook06 t={t} b={bh} /> },
  ]);
} };
