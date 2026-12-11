import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { QMark } from "../story";
import { Svg, StretchArc, Pill, rp } from "../motifs";
import { LogoAt } from "../../gpt2/media";
import { Rose9 } from "../figs/08";
import { ExitFork, Insurance, Premium, PhoneBeam, FeelRule, HardRules, Top100, Asym, PlugIn, Papers1990 } from "../figs/09";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["09_insurance"].words;
// 09_insurance — cues: covid y20 other y19 y22 y24 two aapl aapl2 saved msft msft2 dip ins prem phone feel oh top asym plug why econ.
// Hard hit (SFX): plug (the plug clicks in ON the cue; second pulse on "plug"). Mid CTA oh…plug: OpenHedge logo alone (no fund logos), no code.
const ID = "09_insurance";
const OH = (t: number, at: number) => <LogoAt slug="openhedge" t={t} at={at} x={1680} y={100} h={50} />;
export const E09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const y20 = c("y20"), other = c("other"), y19 = c("y19"), y22 = c("y22"), y24 = c("y24");
  const bigs = [
    { i: 2, from: wt("plus", y20), land: wt("six", y20) },
    { i: 1, from: wt("minus", y19), land: wt("nine.", y19) },
    { i: 4, from: wt("minus", y22), land: wt("five", y22) },
    { i: 6, from: wt("minus", y24), land: wt("three.", y24) },
  ];
  const ex = wt("exits", c("two")), aapl = c("aapl"), msft = c("msft");
  const ins = c("ins"), prem = c("prem"), phone = c("phone"), feel = c("feel"), oh = c("oh"), top = c("top"), asym = c("asym"), plug = c("plug"), why = c("why"), econ = c("econ");
  return [
    // covid → y24 · the rose from 08: COVID crash, 2020 +1.96% (lands on "six"); then it paid: negatives light up, 2019 / 2022 / 2024 land in turn
    { at: 0, native: true, el: (t) => <Rose9 t={t} draw={-5} focus={[[2, 0], [1, y19], [4, y22], [6, y24]]} bigs={bigs} tag={{ s: "COVID crash", at: 0.05, i: 2 }} drop={other} shock={[[other, "#FF9B8F"]]} /> },
    // two · the fork: closes below the 50-day → sell → next 40 days ?
    { at: ex, native: true, el: (t) => <ExitFork t={t} mode="both" b={[wt("fifty-day", ex) - ex]} /> },
    // aapl · 2020-02-24 → −9.7% → saved you
    { at: aapl, native: true, el: (t) => <ExitFork t={t} mode="aapl" b={[wt("february", aapl) - aapl, c("aapl2") - aapl, wt("seven", aapl) - aapl, c("saved") - aapl]} /> },
    // msft · 2023-01-24 → +13.5% → sold the dip
    { at: msft, native: true, el: (t) => <ExitFork t={t} mode="msft" b={[wt("january", msft) - msft, c("msft2") - msft, wt("five", c("msft2")) - msft, c("dip") - msft]} /> },
    // ins · crash insurance dome; prem · premium ring; phone · the balance beam tips on "more"
    { at: ins, native: true, el: (t) => <Insurance t={t} b={[wt("insurance", ins) - ins]} /> },
    { at: prem, native: true, el: (t) => <Premium t={t} b={[wt("pay", prem) - prem, wt("crash", prem) - prem]} /> },
    { at: phone, native: true, el: (t) => <PhoneBeam t={t} b={[wt("more", phone) - phone]} /> },
    // feel · a feeling scribble gets called a "rule"
    { at: feel, native: true, el: (t) => <FeelRule t={t} b={[wt("call", feel) - feel]} /> },
    // oh · mid CTA: OpenHedge logo on "OpenHedge"; hard rules lattice on "hard"; feelings struck on "feelings"
    { at: oh, native: true, el: (t) => <><HardRules t={t} b={[wt("hard", oh) - oh, wt("rules", oh) - oh, wt("feelings", oh) - oh]} /><LogoAt slug="openhedge" t={t} at={wt("openhedge", oh) - oh} x={960} y={150} h={72} /></> },
    // top · 100 dots = top 100 hedge funds (lands on "hundred"); asym · sieve → convex payoff
    { at: top, native: true, el: (t) => <><Top100 t={t} b={[wt("hundred", top) - top]} />{OH(t, -1)}</> },
    { at: asym, native: true, el: (t) => <><Asym t={t} b={[wt("asymmetric", asym) - asym]} />{OH(t, -1)}</> },
    // plug · the plug clicks in on the cue, </> struck on "code", second pulse on "plug"
    { at: plug, native: true, el: (t) => <><PlugIn t={t} b={[wt("code", plug) - plug, wt("plug", plug) - plug]} />{OH(t, -1)}</> },
    // why · the hero arc returns; the "?"
    { at: why, native: true, el: (t) => <><Svg><StretchArc x={820} y={560} w={900} h={380} t={t} e={rp(t, 0, 1.0)} sell={wt("selling", why) - why} back={rp(t, wt("win", why) - why, 0.8)} />
      <Pill x={820} y={860} s="sell into strength" bg="#A6EBC5" size={30} o={rp(t, wt("strength", why) - why, 0.4)} /></Svg>
      <QMark t={t} at={wt("all", why) - why - 0.2} x={1520} y={360} size={260} /></> },
    // econ · two papers, 1990
    { at: econ, native: true, el: (t) => <><Papers1990 t={t} b={[wt("nineteen", econ) - econ]} /><QMark t={t} at={0.2} x={960} y={150} size={110} /></> },
  ];
} };
