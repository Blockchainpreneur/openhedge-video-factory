import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Promises4 } from "../story";
import { ordered } from "../../exits1/figs/10";
import { FinePrint4, PromiseStrips12 } from "../figs/12";
// 12_recap — cues: fine his nas sig v12 | prom p1 p2 p3 p4.  Fine print as 4 icons (asterisk on each), then Promises4 with a check on each promise.
const ID = "12_recap";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const Q12: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const P = c("prom");
  const pr = (w: string, after: string) => wt(w, c(after)) - P;
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <FinePrint4 t={t} b={[c("his"), wt("not", c("his")), c("nas"), wt("only", c("nas")), c("sig"), wt("significant", c("sig")), c("v12"), wt("twelve", c("v12"))]} /> },
    { at: P, native: true, el: (t) => { const chk = [pr("tested", "p1"), pr("first", "p2"), pr("exits", "p3"), pr("option", "p4")]; const win: [number, number, number, number] = [c("p1") - P, c("p2") - P, c("p3") - P, c("p4") - P];
      const cur = win.filter((w) => t >= w).length - 1; return <>
      <Promises4 t={t} on={[0.15, 0.35, 0.55, 0.75]} check={chk} focus={cur >= 0 && cur <= 3 ? cur : undefined} />
      <PromiseStrips12 t={t} win={win} b={[pr("coded", "p1"), pr("sees", "p2"), pr("first", "p2"), pr("market", "p3"), pr("exits", "p3"), pr("plug-and-play", "p4")]} /></>; } },
  ]);
} };
