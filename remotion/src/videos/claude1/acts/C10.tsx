import React from "react";
import type { Act } from "./index";
import { Riddle, Offer } from "../story";
import { mkWt } from "./wt";
import { VaultMind, Forget, CantTell, TwoBaselines, NotEdge, SixLimits, SqrtDays, SqrtScale, VaultReuse, LopezDSR, BarRises, Museum, Tomorrow, ThreeChecks, LuckMini, MemMini } from "../figs/10";
// 10_finale — cues: answer forget cant what not list sqrt me lopez bar rule tomorrow bang d1 d2 d3 d4 (hits: answer, bang, d1)
export const C10: Act = { id: "10_finale", build: (c) => {
  const wt = mkWt("10_finale");
  const R = (w: string, cue: string, from = cue) => wt(w, c(cue)) - c(from);
  const thisR = wt("this", c("cant")), which = wt("which", c("sqrt"));
  const L = c("list"); const o1 = wt("one", L), o2 = wt("one", o1 + 0.3), o3 = wt("one", o2 + 0.3), o4 = wt("one", o3 + 0.3), o5 = wt("no", o4 + 0.3), o6 = wt("flat", o5);
  const d1 = c("d1"), lock = wt("the", d1 + 1.5), th1 = wt("three", d1), th2 = wt("three", c("d2")), just = wt("just", c("d3"));
  const ON = [d1, d1 + 0.15, d1 + 0.3, d1 + 0.45];
  const CHECK = [wt("lock", d1), wt("luck", c("d2")), wt("memory", c("d3")), wt("plug", c("d4"))];
  const offer = (at: number, focus?: number) => ({ at, native: true, el: (t: number) => <Offer t={t + at} on={ON} check={CHECK} focus={focus} /> });
  return [
    // strong hit on {answer}: the vault slams in; the coral memory trace runs through its rings into the model
    { at: 0, native: true, el: (t) => <VaultMind t={t} b={[R("locked", "answer"), R("never", "answer")]} /> },
    { at: c("forget"), native: true, el: (t) => <Forget t={t} b={[R("hide", "forget"), R("mind", "forget")]} /> },
    { at: c("cant"), native: true, el: (t) => <Riddle t={t} /> },
    { at: thisR, native: true, el: (t) => <CantTell t={t} b={wt("tell", thisR) - thisR} /> },
    { at: c("what"), native: true, el: (t) => <TwoBaselines t={t} b={[R("two", "what"), R("beat", "what"), R("once", "what"), R("conditions", "what")]} /> },
    { at: c("not"), native: true, el: (t) => <NotEdge t={t} b={R("not", "not")} /> },
    { at: L, native: true, el: (t) => <SixLimits t={t} b={[o1, o2, o3, o4, o5, o6].map((x) => x - L)} /> },
    { at: c("sqrt"), native: true, el: (t) => <SqrtDays t={t} b={[R("fifty", "sqrt"), R("never", "sqrt")]} /> },
    { at: which, native: true, el: (t) => <SqrtScale t={t} b={[wt("point", which) - which, wt("same", which) - which, wt("ranking", which) - which]} /> },
    { at: c("me"), native: true, el: (t) => <VaultReuse t={t} b={[R("reused", "me"), R("same", "me"), R("head", "me"), R("softer", "me")]} /> },
    { at: c("lopez"), native: true, el: (t) => <LopezDSR t={t} b={[R("bailey", "lopez"), R("statistic", "lopez"), R("deflated", "lopez")]} /> },
    { at: c("bar"), native: true, el: (t) => <BarRises t={t} b={[R("higher", "bar"), R("clear", "bar")]} /> },
    { at: c("rule"), native: true, el: (t) => <Museum t={t} b={[R("vault", "rule"), R("read", "rule"), R("isn", "rule"), R("museum", "rule")]} /> },
    { at: c("tomorrow"), native: true, el: (t) => <Tomorrow t={t} b={[R("one", "tomorrow"), R("no", "tomorrow"), R("tomorrow", "tomorrow")]} /> },
    // strong hit on {bang}: "?" → gold "!"
    { at: c("bang"), native: true, el: (t) => <Riddle t={t + 0.6} bang={0.65} /> },
    // strong hit on {d1}: the four promises land, then each gets its check
    offer(d1),
    offer(lock, 0),
    { at: th1, native: true, el: (t) => <ThreeChecks t={t} b={wt("static", th1) - th1} /> },
    offer(c("d2"), 1),
    { at: th2, native: true, el: (t) => <LuckMini t={t} b={[wt("claude", th2) - th2, wt("seventy", th2) - th2]} /> },
    offer(c("d3"), 2),
    { at: just, native: true, el: (t) => <MemMini t={t} b={wt("real", just) - just} /> },
    offer(c("d4"), 3),
  ];
} };
