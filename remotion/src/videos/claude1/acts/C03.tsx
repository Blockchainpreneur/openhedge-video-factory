import React from "react";
import type { Act } from "./index";
import { mkWt } from "./wt";
import { Roadmap } from "../story";
import { DaysLattice, IntoVault, ThreeRings, NoPeek, Lattice9, Toll, Bite, Guard, Proof2, Scanner, Belts, OnePlace } from "../figs/03";
// 03_lock — Q1 "Can it cheat?". Cues step data days split vault checks look nine cost bite guard static belt but. Hard hits on vault and nine.
export const C03: Act = { id: "03_lock", build: (c) => {
  const wt = mkWt("03_lock");
  const data = c("data"), every = wt("every", data), candle = wt("candle", data), a17 = wt("seventeen", data), a26 = wt("twenty-six", a17);
  const days = c("days"), n91 = wt("ninety-one", days), split = c("split"), seven = wt("seven", split);
  const vault = c("vault"), s730 = wt("seven", vault), vw = wt("vault", s730);
  const checks = c("checks"), single = wt("single", checks), three = wt("three", checks), pass = wt("pass", checks);
  const look = c("look"), noW = wt("no", look), fut = wt("future", look), proven = wt("proven", look), fam = wt("three", proven), stamp = wt("three", fam + 0.1), each = wt("each", stamp);
  const nine = c("nine");
  const cost = c("cost"), evT = wt("every", cost), ten = wt("ten", cost);
  const bite = c("bite"), off = wt("off", bite), sharpe = wt("sharpe", bite), from = wt("from", bite), one2 = wt("to", from), bt = wt("bite", one2);
  const guard = c("guard"), gw = wt("guard", guard), touch = wt("touch", guard), throws = wt("throws", touch), err = wt("error", throws);
  const stat = c("static"), second = wt("second", stat), sw = wt("static", second), before = wt("before", sw), book = wt("notebook", before), scan = wt("scanner", book),
    refuse = wt("refuses", scan), raw = wt("raw", refuse), any = wt("anywhere", raw);
  const belt = c("belt"), susp = wt("suspenders", belt), sec2 = wt("second", susp);
  const but = c("but"), none = wt("none", but), place = wt("place", none), model = wt("model", place), single2 = wt("single", model);
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={1} /> },
    { at: data, native: true, el: (t) => <DaysLattice t={t} bEvery={every - data} bCandle={candle - data} b17={a17 - data} b26={a26 - data} bDays={days - data} bNum={n91 - data} bSplit={split - data} bSeven={seven - data} /> },
    { at: vault, native: true, el: (t) => <IntoVault t={t} b730={s730 - vault} bLock={vw - vault} /> },
    { at: checks, native: true, el: (t) => <ThreeRings t={t} bSingle={single - checks} bThree={three - checks} bPass={pass - checks} /> },
    { at: look, native: true, el: (t) => <NoPeek t={t} bNo={noW - look} bFut={fut - look} /> },
    { at: proven, native: true, el: (t) => <Lattice9 t={t} bFam={fam - proven} bStamp={stamp - proven} bEach={each - proven} bNine={nine - proven} /> },
    { at: cost, native: true, el: (t) => <Toll t={t} bEvery={evT - cost} bTen={ten - cost} /> },
    { at: bite, native: true, el: (t) => <Bite t={t} bOff={off - bite} bSharpe={sharpe - bite} b107={wt("one", from) - bite} b113={wt("one", one2) - bite} bBite={bt - bite} /> },
    { at: guard, native: true, el: (t) => <Guard t={t} bGuard={gw - guard} bTouch={touch - guard} bThrow={throws - guard} bErr={err - guard} /> },
    { at: stat, native: true, el: (t) => <Proof2 t={t} bSecond={second - stat} bStatic={sw - stat} /> },
    { at: before, native: true, el: (t) => <Scanner t={t} bBook={book - before} bScan={scan - before} bRefuse={refuse - before} bRaw={raw - before} bAny={any - before} /> },
    { at: belt, native: true, el: (t) => <Belts t={t} bSusp={susp - belt} bSecond={sec2 - belt} /> },
    { at: but, native: true, el: (t) => <OnePlace t={t} bNone={none - but} bPlace={place - but} bModel={model - but} bCode={single2 - but} /> },
  ];
} };
