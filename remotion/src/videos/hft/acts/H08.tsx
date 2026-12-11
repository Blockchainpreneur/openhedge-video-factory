import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { LogoAt } from "../../gpt2/media";
import type { Spec } from "./index";
import { Rail08, Archive, EveryDay, Eternity, Truck, Real, Clocks, Sooner, Shrink, Phase, Deck, Out, NotClock, MapFind } from "../figs/08";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["08_bybit"].words;
// 08_bybit — the Bybit 40-ms "gift" is a timestamp artefact (dur 43.0 s). SFX: real scratch. A change every ~1.5–2 s keyed to words.
const ID = "08_bybit";
export const H08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const gift = { bybit: R("bybit", "gift"), arch: R("archive", "gift"), forty: R("forty", "gift"), late: R("late", "gift") };
  const every = { day: R("day", "every"), other: R("other", "every") };
  const eter = { forty: R("forty", "eternity"), eter: R("eternity", "eternity") };
  const drive = { truck: R("truck", "drive"), win: R("window", "drive") };
  const live = { rec: R("recorded", "live"), own: R("own", "live"), ref: R("referee", "live") };
  const soon = { n30: R("thirty", "sooner"), ms: R("milliseconds", "sooner"), sooner: R("sooner", "sooner"), stamp: R("timestamp", "sooner"), els: R("everyone", "sooner") };
  const ten = { shrink: R("shrinks", "ten"), ten: R("ten", "ten") };
  const clock = { stamps: R("timestamps", "clock"), clock: R("clock", "clock") };
  const fund = { arch: R("archive", "fund"), pitch: R("pitching", "fund"), fund: R("fund", "fund") };
  const out = { out: R("out", "out"), chart: R("latency", "out") };
  const not = { win: R("window", "not"), clock: R("clock", "not") };
  const maps = { map: R("map", "maps") };
  const specs: Spec[] = [
    // gift · Bybit logo on "Bybit"; archive rows on "archive"; "40 ms" slams on "forty"; each move arrives late (coral) on "late"
    { at: 0, native: true, el: (t) => <><Archive t={t} bArch={gift.arch} bForty={gift.forty} bLate={gift.late} /><LogoAt slug="bybit" t={t} at={gift.bybit} x={960} y={190} h={84} /></> },
    // every · 32 equal day bars light on "day"; the 3 other venues on "other"
    { at: c("every"), native: true, el: (t) => <><EveryDay t={t} bDay={every.day} bOther={every.other} /><LogoAt slug="bybit" t={t} at={-1} x={960} y={190} h={70} /></> },
    // eternity · 40-ms dial sweeps on "forty"; "eternity" pill
    { at: c("eternity"), native: true, el: (t) => <Eternity t={t} bForty={eter.forty} bEter={eter.eter} /> },
    // drive · huge mint 40-ms window; a thin truck outline drives through on "truck"; pulse on "window"
    { at: c("drive"), native: true, el: (t) => <Truck t={t} bTruck={drive.truck} bWin={drive.win} /> },
    // real · SCRATCH at 0: shake + coral strike + coral "?"
    { at: c("real"), native: true, el: (t) => <Real t={t} /> },
    // live · Bybit clock ("live" rec on "recorded"); my clock on "own"; "referee" link
    { at: c("live"), native: true, el: (t) => <Clocks t={t} bRec={live.rec} bOwn={live.own} bRef={live.ref} /> },
    // sooner · arrival rows from the timestamp line; "30–40 ms" bracket on "thirty … milliseconds"; "sooner"; "timestamp"; others pulse on "everyone"
    { at: c("sooner"), native: true, el: (t) => <Sooner t={t} b30={soon.n30} bMs={soon.ms} bSooner={soon.sooner} bStamp={soon.stamp} bElse={soon.els} /> },
    // ten · my clock: dial rewinds 40 → ≈ 10 ms ("shrinks" → "ten")
    { at: c("ten"), native: true, el: (t) => <Shrink t={t} bShrink={ten.shrink} bTen={ten.ten} /> },
    // clock · two dials out of phase + Lissajous; "TIMESTAMP ARTEFACT" stamp on "clock"
    { at: c("clock"), native: true, el: (t) => <Phase t={t} bStamps={clock.stamps} bClock={clock.clock} /> },
    // fund · pitch-deck outline; "fund" pill on "pitching"; struck on "fund … now"
    { at: c("fund"), native: true, el: (t) => <Deck t={t} bArch={fund.arch} bPitch={fund.pitch} bFund={fund.fund} /> },
    // out · 4-venue ring → Bybit struck on "out" → 3-venue triangle; latency chart outline on "latency"
    { at: c("out"), native: true, el: (t) => <Out t={t} bOut={out.out} bChart={out.chart} /> },
    // not · magnifier over a clock; ✕ on "clock"; a faint globe appears
    { at: c("not"), native: true, el: (t) => <NotClock t={t} bWin={not.win} bClock={not.clock} /> },
    // maps · the magnifier slides onto the dotted globe; two nodes close together on "map"; act-end "?"
    { at: c("maps"), native: true, el: (t) => <MapFind t={t} bMap={maps.map} /> },
  ];
  // persistent rail on every beat (t + at = act time): Bybit clock chip + mini lag dial (40 → ≈ 10) + StepPair ghost whose window = the lag
  const rail = { forty: wt("forty", 0), real: c("real"), live: c("live"), shrink: wt("shrinks", c("ten")), ten: wt("ten", c("ten")) };
  return specs.map((s) => ({ ...s, el: (t: number) => <>{s.el(t)}<Rail08 t={t + s.at} bForty={rail.forty} bReal={rail.real} bLive={rail.live} bShrink={rail.shrink} bTen={rail.ten} /></> }));
} };
