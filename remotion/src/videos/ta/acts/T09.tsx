import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { TierStack, QMark } from "../story";
import { Svg, Bars362, Crowd, Pill, Big, rp } from "../motifs";
import { NEG, POS } from "../../../style/tokens";
import { LogoAt } from "../../gpt2/media";
import { Top100, Asym } from "../../exits1/figs/09";
import { Coins362, BHPlot, NotOne5, TooGood, NotALine, PlugItIn, Who11 } from "../figs/09";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["09_luck"].words;
// 09_luck — cues: flips bh guess n11 btier none ma macd rsi boll candle dead feel oh top asym plug who all mirror.
// SFX hits: n11 (boom → "11" lands ON the cue), plug (the plug clicks in ON the cue). Mid CTA feel…plug: OpenHedge logo ALONE (no fund logos),
// the too-good backtest never shares a frame with the logo, "plug it in", </> struck, no code anywhere.
const ID = "09_luck";
const OH = (t: number, at: number) => <LogoAt slug="openhedge" t={t} at={at} x={1680} y={100} h={50} />;
export const T09: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const bh = c("bh"), guess = c("guess"), n11 = c("n11"), btier = c("btier"), none = c("none"), ma = c("ma"), dead = c("dead");
  const feel = c("feel"), oh = c("oh"), top = c("top"), asym = c("asym"), plug = c("plug"), who = c("who"), all = c("all"), mirror = c("mirror");
  const names: [string, string][] = [["ma", "moving"], ["macd", "macd."], ["rsi", "rsi."], ["boll", "bollinger"], ["candle", "candlestick."]];
  const five: [number, number][] = names.map(([cu, w]) => [c(cu) - ma, wt(w, c(cu)) - ma]);
  return [
    // flips · 362 coins; lucky heads on "heads"; "pure luck"
    { at: 0, native: true, el: (t) => <Coins362 t={t} b={[wt("sixty-two", 0) + 0.3, wt("heads", 0), wt("luck.", 0)]} /> },
    // bh · paper 1995 + BH step line → guess "?" → n11 "11" (boom)
    { at: bh, native: true, el: (t) => <BHPlot t={t} b={[wt("corrected", bh) - bh, wt("benjamini", bh) - bh, wt("hochberg", bh) - bh, wt("nineteen", bh) - bh + 0.3, guess - bh, wt("sixty-two", guess) - bh, n11 - bh]} /> },
    // btier · B row → none · "0"
    { at: btier, native: true, el: (t) => <TierStack t={t} step={3}><Big x={1010} y={562} s="0" size={96} c={NEG} o={rp(t, none - btier, 0.3)} /></TierStack> },
    // ma…candle · Not one ×5 struck; dead · they fall on "gone", one line of statistics sweeps on "line"
    { at: ma, native: true, el: (t) => <NotOne5 t={t} b={five} gone={wt("gone", dead) - ma} line={wt("line", dead) - ma - 0.2} stat={wt("statistics", dead) - ma} /> },
    // feel · the too-good backtest (no logo here)
    { at: feel, native: true, el: (t) => <TooGood t={t} b={[wt("indicator", feel) - feel, wt("backtest", feel) - feel, wt("good", feel) - feel, wt("once", feel) - feel]} /> },
    // oh · OpenHedge logo alone on "OpenHedge"; an indicator line struck on "chart"
    { at: oh, native: true, el: (t) => <><NotALine t={t} b={[wt("agent", oh) - oh, wt("line", oh) - oh, wt("chart", oh) - oh]} /><LogoAt slug="openhedge" t={t} at={wt("openhedge", oh) - oh} x={960} y={330} h={90} /></> },
    // top · 100 dots = top 100 hedge funds (no fund logos)
    { at: top, native: true, el: (t) => <><Top100 t={t} b={[wt("hundred", top) - top]} />{OH(t, -1)}</> },
    // asym · sieve → convex payoff; "hard rules" pill on "hard"
    { at: asym, native: true, el: (t) => <><Asym t={t} b={[wt("asymmetric", asym) - asym]} /><Svg><Pill x={510} y={680} s="hard rules" bg={POS} size={32} o={rp(t, wt("hard", asym) - asym, 0.4)} /></Svg>{OH(t, -1)}</> },
    // plug · clicks in ON the cue, </> struck on "code", second pulse on "plug"
    { at: plug, native: true, el: (t) => <><PlugItIn t={t} b={[wt("code", plug) - plug, wt("plug", plug + 1) - plug]} />{OH(t, -1)}</> },
    // who · the 11 outlined on the 362 bars; all · gaps / volume spikes
    { at: who, native: true, el: (t) => <><Svg><Bars362 t={t} e={rp(t, 0, 0.8)} hl={wt("eleven", who) - who} dim={0.75} /></Svg>
      <Who11 t={t} b={[wt("eleven", who) - who, wt("gaps", all) - who, wt("volume", all) - who]} /></> },
    // mirror · the F-tier crowd and its mint mirror image; "?" at the end
    { at: mirror, native: true, el: (t) => <><Svg><Crowd x={900} y={400} w={1100} h={340} t={t} rush={0} fall={0.2} mir={wt("mirror", mirror) - mirror - 0.3} />
      <Pill x={1480} y={300} s="F tier" bg={NEG} size={30} o={rp(t, wt("f", mirror + 1) - mirror, 0.4)} />
      <Pill x={1480} y={720} s="mirror" bg={POS} size={30} o={rp(t, wt("mirror", mirror) - mirror, 0.4)} /></Svg>
      <QMark t={t} at={wt("tier.", mirror) - mirror} x={1700} y={150} size={120} /></> },
  ];
} };
