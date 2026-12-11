import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../figs/12";
import { Ladder10, Consensus10, Bars219, List10, Ndq10, Minds10, Qqq10, Space10, Hook10 } from "../figs/10";
// 10_crowd — cues: r top10 eq guess y219 spx huge | list names tech ndq since y140 y148 | minds qqq space seven hook.
// SFX hits: r (ladder), guess (heartbeat: "?" + badge pulse), y219 (big_reveal: 21.9% exact on "nine"), list/names (pop ×6: each name lands in a slot),
// ndq (slam: Nasdaq logo slams, its bar lands on "seven"), space (SpaceX slot #9), seven (7 / 25), hook (QMark).
const ID = "10_crowd";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const L10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const T1 = c("top10"), G = c("guess"), LI = c("list"), N = c("ndq"), M = c("minds"), Q = c("qqq"), S = c("space"), H = c("hook");
  return ordered(ID, [
    // r · Ladder step 5 (0 → 2.39 s)
    { at: 0, native: true, el: (t) => <Ladder10 t={t} /> },
    // top10 + eq · ten 3.81 stocks 4.04 owned 4.56 legends 5.61 | equal 6.43 bought 7.40 forty-six 7.70 after 8.75
    { at: T1, native: true, el: (t) => <Consensus10 t={t} T0={T1} b={[R("ten", "top10"), R("stocks", "top10"), R("owned", "top10"), R("legends", "top10"),
      R("equal", "top10", "eq"), R("bought", "top10", "eq"), R("forty-six", "top10", "eq"), R("after", "top10", "eq")]} /> },
    // guess · y219 (nine 12.19) · spx (seven 14.65) · huge 16.30
    { at: G, native: true, el: (t) => <Bars219 t={t} b={[R("nine", "guess", "y219"), R("seven", "guess", "spx"), R("huge", "guess", "huge")]} /> },
    // list 18.13 · names Alphabet 18.84 Amazon 19.70 Microsoft 20.90 Meta 21.91 Nvidia 22.32 TSMC 23.22 · tech: big 24.97
    { at: LI, native: true, el: (t) => <List10 t={t} T0={LI} b={[R("list", "list"), R("alphabet", "list", "names"), R("amazon", "list", "names"), R("microsoft", "list", "names"),
      R("meta", "list", "names"), R("nvidia", "list", "names"), R("tsmc", "list", "names"), R("big", "list", "tech")]} /> },
    // ndq: nasdaq 25.98 seven 28.08 · since 29.75 august 30.17 · y140 fourteen 32.94 · y148 nasdaq 34.24 eight 36.38
    { at: N, native: true, el: (t) => <Ndq10 t={t} b={[R("nasdaq", "ndq"), R("seven", "ndq"), c("since") - N, R("august", "ndq", "since"), R("fourteen", "ndq", "y140"),
      c("y148") - N, R("eight", "ndq", "y148")]} /> },
    // minds: twenty-five 37.01 sharpest 38.13 billions 40.38 fees 41.05
    { at: M, native: true, el: (t) => <Minds10 t={t} T0={M} b={[R("twenty-five", "minds"), R("sharpest", "minds"), R("billions", "minds"), R("fees", "minds")]} /> },
    // qqq: consensus 42.24 nasdaq 43.55 slower 45.23 delivery 45.98
    { at: Q, native: true, el: (t) => <Qqq10 t={t} b={[R("consensus", "qqq"), R("nasdaq", "qqq"), R("slower", "qqq"), R("delivery", "qqq")]} /> },
    // space: fun 46.51 nine 47.85 spacex 49.27 · seven 50.32 twenty-five 51.03 own 52.19
    { at: S, native: true, el: (t) => <Space10 t={t} T0={S} b={[R("fun", "space"), R("nine", "space"), R("spacex", "space"), R("seven", "space", "seven"),
      R("twenty-five", "space", "seven"), R("own", "space", "seven")]} /> },
    // hook: copy 54.02
    { at: H, native: true, el: (t) => <Hook10 t={t} T0={H} b={[R("copy", "hook")]} /> },
  ]);
} };
