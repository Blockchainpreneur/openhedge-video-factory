import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { QMark, Promises4 } from "../story";
import { FinePrint } from "../../exits1/figs/10";
import { ordered } from "../figs/11";
import { LongDrift, Nothing12, Button12, Zero10, Seat12, Seal12, Unbuckle, Scope2020, BtcWatch, DayNight, PromStrip12 } from "../figs/12";
// 12_finale — cues: answer long dn btn bk gave dd sit | rule stamp wear inv | fine s2020 btcw daym | prom p1 p2 p3 p4.
// SFX hits: answer (boom → the "?" left by 11 becomes "!"), stamp (the seal slams exactly on the cue).
const ID = "12_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const B12: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const P = c("prom");
  const pr = (w: string, after: string) => wt(w, c(after)) - P;
  const G = c("gave");
  const g = (w: string, after: string) => wt(w, c(after)) - G;
  return ordered(ID, [
    // boom on {answer}: the "?" is already there and turns into "!" right away
    { at: 0, native: true, el: (t) => <QMark t={t} at={-0.7} bang={0.1} /> },
    { at: c("long"), native: true, el: (t) => <LongDrift t={t} b={[R("long", "long"), R("four", "long"), R("went", "long")]} /> },
    { at: c("dn"), native: true, el: (t) => <Nothing12 t={t} b={[R("nothing", "dn"), R("same", "dn"), R("thirty-two", "dn"), R("year", "dn")]} /> },
    { at: c("btn"), native: true, el: (t) => <Button12 t={t} b={[R("random", "btn"), R("button", "btn"), R("typical", "btn"), R("twenty-four", "btn")]} /> },
    { at: c("bk"), native: true, el: (t) => <Zero10 t={t} b={[R("luck", "bk"), R("ten", "bk")]} /> },
    { at: G, native: true, el: (t) => <Seat12 t={t} b={[g("gave", "gave"), g("smaller", "gave"), g("twenty-seven", "dd"), g("instead", "dd"), g("forty-two", "dd"), g("sit", "sit"), g("forty", "sit")]} /> },
    // stamp SFX on {stamp}: the seal slams exactly on the cue
    { at: c("rule"), native: true, el: (t) => <Seal12 t={t} b={[c("stamp") - c("rule"), R("same", "rule", "stamp"), R("seatbelt", "rule", "stamp"), R("engine", "rule", "stamp")]} /> },
    { at: c("wear"), native: true, el: (t) => <Unbuckle t={t} b={[R("works", "wear"), R("wear", "wear"), R("man", "wear", "inv"), R("trouble", "wear", "inv")]} /> },
    { at: c("fine"), native: true, el: (t) => <FinePrint t={t} b={[1.0]} /> },
    { at: c("s2020"), native: true, el: (t) => <Scope2020 t={t} b={[R("data", "s2020"), R("twenty", "s2020"), R("no", "s2020"), R("silver", "s2020"), R("earlier", "s2020"), R("arent", "s2020")]} /> },
    { at: c("btcw"), native: true, el: (t) => <BtcWatch t={t} b={[R("exception", "btcw"), R("interesting", "btcw"), R("not", "btcw")]} /> },
    { at: c("daym"), native: true, el: (t) => <DayNight t={t} b={[R("day-trading", "daym"), R("wins", "daym"), R("broker", "daym"), R("fortune", "daym"), R("night", "daym")]} /> },
    { at: P, native: true, el: (t) => { const chk = [pr("rules", "p1"), pr("twin", "p2"), pr("bitcoin", "p3"), pr("plug-and-play", "p4")]; const win: [number, number, number, number] = [c("p1") - P, c("p2") - P, c("p3") - P, c("p4") - P];
      const cur = win.filter((w) => t >= w).length - 1; return <>
      <Promises4 t={t} on={[0.15, 0.35, 0.55, 0.75]} check={chk} focus={cur >= 0 && cur < 3 ? cur : cur === 3 && t < chk[3] + 0.4 ? 3 : undefined} />
      <PromStrip12 t={t} win={win} b={[pr("exact", "p1"), pr("random", "p2"), pr("bitcoin", "p3"), pr("plug-and-play", "p4")]} /></>; } },
  ]);
} };
