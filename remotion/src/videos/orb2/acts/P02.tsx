import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap } from "../story";
import { PaperQ, Betteridge, Andrew, QQQ, PaperCurve, Bench, Lever3, PctBars, Footnote } from "../../orb/figs/03";
import { RoadOverlay } from "../../orb/figs/02";
import { YesBold, CarloHero, OneDay, KillIt, BetChip } from "../figs/02";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["02_paper"].words;
const wt = (w: string, after: number) => { const x = WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)); if (!x) throw new Error(`02_paper: word ${w} after ${after} missing`); return x[0]; };
// 02_paper — cues paper betteridge bold carlo andrew qqq result bench tqqq foot big kill road s1..s5 bet.
export const P02: Act = { id: "02_paper", build: (c) => {
  const r = (w: string, base: string | number) => { const b = typeof base === "number" ? base : c(base); return wt(w, b) - b; };
  const qqqW = wt("qqq", c("qqq")), plus = wt("plus", c("tqqq"));
  const beats = ["s1", "s2", "s3", "s4", "s5"].map((s) => c(s) - c("road"));
  const money = r("money", "bet") + c("bet") - c("road"), land = r("attack", "bet") + c("bet") - c("road");
  return [
    { at: 0, native: true, el: (t) => <PaperQ t={t} bCan={r("can", 0)} bQ={r("profitable", 0)} /> },
    { at: c("betteridge"), native: true, el: (t) => <Betteridge t={t} bQm={r("question", "betteridge")} bNo={r("no", "betteridge")} /> },
    { at: c("bold"), native: true, el: (t) => <YesBold t={t} bYes={r("yes", "bold")} bBold={r("bold", "bold")} /> },
    { at: c("carlo"), native: true, el: (t) => <CarloHero t={t} /> },
    { at: c("andrew"), native: true, el: (t) => <Andrew t={t} bBear={r("bear", "andrew")} /> },
    { at: c("qqq"), native: true, el: (t) => <OneDay t={t} b={r("day", "qqq")} /> },
    // Invesco is never named in v2 → its beat never fires
    { at: qqqW, native: true, el: (t) => <QQQ t={t} bFund={99} bNdx={r("nasdaq", qqqW)} /> },
    { at: c("result"), native: true, el: (t) => <PaperCurve t={t} bBecame={r("became", "result")} bEnd={r("ninety-two", "result")} /> },
    { at: c("bench"), native: true, el: (t) => <Bench t={t} bHold={r("hold", "bench")} bEnd={r("sixty-seven", "bench")} /> },
    { at: c("tqqq"), native: true, el: (t) => <Lever3 t={t} bT={r("tqqq", "tqqq")} b3={r("three-times", "tqqq")} /> },
    { at: plus, native: true, el: (t) => <PctBars t={t} bPlus={0.1} /> },
    { at: c("foot"), native: true, el: (t) => <Footnote t={t} bFoot={r("footnote", "foot")} bTight={r("tighter", "foot")} /> },
    { at: c("big"), native: true, el: (t) => <PctBars t={t} bPlus={0} tight /> },
    { at: c("kill"), native: true, el: (t) => <KillIt t={t} bNum={r("number", "kill")} bTried={r("tried", "kill")} bKill={r("kill", "kill")} /> },
    // roadmap intro with beats s1..s5; the bet chip lands on node 2 inside the same spec (no crossfade of an identical roadmap)
    { at: c("road"), native: true, el: (t) => { const step = Math.max(1, beats.filter((b) => t >= b).length); return <><Roadmap t={t} step={step} beats={beats} /><RoadOverlay t={t} beats={beats} /><BetChip t={t} bMoney={money} bLand={land} /></>; } },
  ];
} };
