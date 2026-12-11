import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered, Answer11, Faster11, Book11, Bets11, When11, Second11, CopyRow11, Seal11, Fine11, Prom11 } from "../figs/11";
// 11_finale — cues: answer notk faster price bets when | call sec point copy cant | rule stamp stamp2 | fine bc wal acc ex | prom p1 p2 p3 p4.
// SFX hits: answer (riser → the "?" on screen becomes "!" on "answer"), stamp (seal slams on the cue: "trades: free"), stamp2 (second slam, coral "timestamp: not").
const ID = "11_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const P11: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const P = c("prom");
  const pr = (w: string, after: string) => wt(w, c(after)) - P;
  return ordered(ID, [
    // "?" already on screen, "!" on "answer"; then the World Cup equality (struck on "more", "=" on "you")
    { at: 0, native: true, el: (t) => <Answer11 t={t} b={[wt("answer", 0), wt("swiss", c("notk")), wt("more", c("notk")), wt("you", wt("than", c("notk")))]} /> },
    { at: c("faster"), native: true, el: (t) => <Faster11 t={t} b={[R("faster", "faster"), R("you", "faster")]} /> },
    { at: c("price"), native: true, el: (t) => <Book11 t={t} b={[R("price", "price"), R("other", "price"), R("come", "price")]} /> },
    { at: c("bets"), native: true, el: (t) => <Bets11 t={t} b={[R("bets", "bets"), R("never", "bets"), R("edge", "bets")]} /> },
    { at: c("when"), native: true, el: (t) => <When11 t={t} b={[R("when", "when"), R("price", "when")]} /> },
    // callback of 02's "public, to the second"; "the whole point" pulses one timestamp
    { at: c("call"), native: true, el: (t) => <Second11 t={t} b={[R("polymarket", "call"), R("public", "call"), R("second", "call", "sec"), R("point", "call", "point")]} /> },
    { at: c("copy"), native: true, el: (t) => <CopyRow11 t={t} b={[R("copy", "copy"), R("every", "copy"), R("cant", "copy", "cant"), R("second", "copy", "cant")]} /> },
    // stamp SFX on {stamp}: the seal slams exactly on the cue; second (coral) strike on {stamp2}
    { at: c("rule"), native: true, el: (t) => <Seal11 t={t} b={[c("stamp") - c("rule"), R("blockchain", "rule", "stamp"), R("free", "rule", "stamp"), c("stamp2") - c("rule"), R("isnt", "rule", "stamp2")]} /> },
    { at: c("fine"), native: true, el: (t) => <Fine11 t={t} k={0} b={[]} /> },
    { at: c("bc"), native: true, el: (t) => <Fine11 t={t} k={1} b={[R("best", "bc"), R("no", "bc"), R("impact", "bc")]} /> },
    { at: c("wal"), native: true, el: (t) => <Fine11 t={t} k={2} b={[R("person", "wal"), R("several", "wal"), R("wallets", "wal")]} /> },
    { at: c("acc"), native: true, el: (t) => <Fine11 t={t} k={3} b={[R("nobody", "acc"), R("accused", "acc"), R("insider", "acc")]} /> },
    { at: c("ex"), native: true, el: (t) => <Fine11 t={t} k={4} b={[R("half", "ex"), R("volume", "ex"), R("left", "ex"), R("data", "ex"), R("polymarkets", "ex")]} /> },
    { at: P, native: true, el: (t) => <Prom11 t={t} win={[c("p1") - P, c("p2") - P, c("p3") - P, c("p4") - P]}
      chk={[pr("ninety-two", "p1") + 0.4, pr("strangers", "p2"), pr("oil", "p3"), pr("plug-and-play", "p4") + 0.3]}
      b={[pr("two", "p1"), pr("ninety-two", "p1"), pr("winners", "p2"), pr("random", "p2"), pr("coin", "p3"), pr("oil", "p3"), pr("plug-and-play", "p4")]} /> },
  ]);
} };
