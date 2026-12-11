import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { QMark, Promises4 } from "../story";
import { FinePrint } from "../../exits1/figs/10";
import { ordered, STier, EmptySet, PastLine, MAFig, MACDFig, OscFig, Opinions362, Costumes, TopBottom, CrowdChase, PhoneLost, MirrorFee, TwinBack, Tied, Seal, Hold2w,
  RankRepeat, Limits5, Committee, Tries48, SecondLine, PromStrips } from "../figs/11";
// 11_finale — cues: st rel empty why | same ma macd osc opin past costume | answer top bot both crowd pun tik lost mir fee twin tied | rule stamp
//   | fine hold wk mo daily combo committee tries line | prom p1 p2 p3 p4.   SFX hits: empty (boom → ∅), answer (riser → "?" becomes "!"), stamp (the seal slams).
const ID = "11_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const T11: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const P = c("prom");
  const pr = (w: string, after: string) => wt(w, c(after)) - P;
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <STier t={t} b={[R("beats", "st", "rel")]} /> },
    // boom on {empty}: the S row is the empty set; "?" grows on "why"
    { at: c("empty"), native: true, el: (t) => <EmptySet t={t} b={[c("why") - c("empty")]} /> },
    { at: c("same"), native: true, el: (t) => <PastLine t={t} b={[R("same", "same")]} /> },
    { at: c("ma"), native: true, el: (t) => <MAFig t={t} b={[R("average", "ma"), R("past", "ma")]} /> },
    { at: c("macd"), native: true, el: (t) => <MACDFig t={t} b={[R("difference", "macd"), R("two", "macd"), R("past", "macd")]} /> },
    { at: c("osc"), native: true, el: (t) => <OscFig t={t} b={[0.1, R("stochastic", "osc"), R("williams", "osc"), R("cci", "osc"), R("where", "osc"), R("recent", "osc")]} /> },
    // 362 lands on "sixty-two" and holds
    { at: c("opin"), native: true, el: (t) => <Opinions362 t={t} b={[R("sixty-two", "opin"), R("signals", "opin"), R("opinions", "opin"), R("future", "opin")]} /> },
    { at: c("past"), native: true, el: (t) => <Costumes t={t} b={[R("few", "past"), R("past", "past"), c("costume") - c("past"), R("costumes", "past", "costume")]} /> },
    // riser on {answer}: the "?" is already there and turns into "!" right away
    { at: c("answer"), native: true, el: (t) => <QMark t={t} at={-0.7} bang={0.1} /> },
    { at: c("top"), native: true, el: (t) => <TopBottom t={t} b={[R("top", "top"), R("bottom", "top", "bot"), R("same", "top", "both"), R("both", "top", "both")]} /> },
    { at: c("crowd"), native: true, el: (t) => <CrowdChase t={t} b={[R("crowd", "crowd"), R("chasing", "crowd"), R("moved", "crowd"), R("punished", "crowd", "pun")]} /> },
    { at: c("tik"), native: true, el: (t) => <PhoneLost t={t} b={[R("setup", "tik"), c("lost") - c("tik"), R("random", "tik", "lost")]} /> },
    { at: c("mir"), native: true, el: (t) => <MirrorFee t={t} b={[R("beat", "mir"), c("fee") - c("mir"), R("borrow", "mir", "fee"), R("fee", "mir", "fee")]} /> },
    { at: c("twin"), native: true, el: (t) => <TwinBack t={t} b={[R("random", "twin"), R("course", "twin"), R("opinion", "twin")]} /> },
    { at: c("tied"), native: true, el: (t) => <Tied t={t} b={[R("about", "tied"), R("everything", "tied")]} /> },
    // stamp SFX on {stamp}: the seal slams exactly on the cue
    { at: c("rule"), native: true, el: (t) => <Seal t={t} b={[c("stamp") - c("rule"), R("crowd", "rule", "stamp"), R("is", "rule", "stamp")]} /> },
    { at: c("fine"), native: true, el: (t) => <FinePrint t={t} b={[1.0]} /> },
    { at: c("hold"), native: true, el: (t) => <Hold2w t={t} b={[R("every", "hold"), R("two", "hold")]} /> },
    { at: c("wk"), native: true, el: (t) => <RankRepeat t={t} b={[R("weak", "wk"), R("repeat", "wk"), c("mo") - c("wk"), R("gone", "wk", "mo")]} /> },
    { at: c("daily"), native: true, el: (t) => <Limits5 t={t} b={[0.1, R("single", "daily"), R("intraday", "daily"), R("futures", "daily"), R("combinations", "daily", "combo")]} /> },
    { at: c("committee"), native: true, el: (t) => <Committee t={t} b={[R("three", "committee"), R("dont", "committee"), R("diversification", "committee"), R("committee", "committee")]} /> },
    { at: c("tries"), native: true, el: (t) => <Tries48 t={t} b={[R("good", "tries"), R("random", "tries"), R("forty-eight", "tries"), R("tries", "tries")]} /> },
    { at: c("line"), native: true, el: (t) => <SecondLine t={t} b={[R("second", "line"), R("wont", "line")]} /> },
    { at: P, native: true, el: (t) => { const chk = [pr("empty", "p1"), pr("cheater", "p2"), pr("fee", "p3"), pr("plug-and-play", "p4")]; const win: [number, number, number, number] = [c("p1") - P, c("p2") - P, c("p3") - P, c("p4") - P];
      const cur = win.filter((w) => t >= w).length - 1; return <>
      <Promises4 t={t} on={[0.15, 0.35, 0.55, 0.75]} check={chk} focus={cur >= 0 && cur < 3 ? cur : cur === 3 && t < chk[3] + 0.4 ? 3 : undefined} />
      <PromStrips t={t} win={win} b={[chk[0], pr("twenty-one", "p2"), chk[2], chk[3]]} /></>; } },
  ]);
} };
