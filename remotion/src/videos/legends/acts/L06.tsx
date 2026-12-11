import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Bottom, SorosWorld, Rivian35, RivFall, IcahnNeg, IcahnSelf, IcahnPrice, FanLetter, Hook06 } from "../figs/06";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["06_bottom"].words;
// 06_bottom — the bottom of the table (dur 56.3 s). SFX: mun, kla, sor drops, riv crash, fell glitch_down, ica slam, neg pill_down, half, px drop_bass, dist, fan.
const ID = "06_bottom";
export const L06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const A = (w: string, cue: string, base: string) => wt(w, c(cue)) - c(base);
  const bt = { six: R("six", "mun"), last: A("last", "exc", "mun"), exc: A("excuse", "exc", "mun"), kla: c("kla"), five: A("five", "kla", "mun"), sor: c("sor"), four: A("four", "sor", "mun") };
  const sw = { half: R("half", "ctrl"), world: R("world", "ctrl"), nope: A("his", "nope", "ctrl"), word: A("word", "nope", "ctrl") };
  const rv = { y22: R("twenty-two", "riv"), third: R("third", "riv"), stocks: R("stocks", "riv"), riv: R("rivian", "riv") };
  const fl = { e80: R("eighty", "fell"), copied: A("copied", "learn", "fell"), trucks: A("trucks", "learn", "fell") };
  const ic = { e78: A("eight", "neg", "ica"), year: A("year", "neg", "ica") };
  const hf = { port: R("portfolio", "half"), was: R("was", "half"), ie: wt("icahn", c("half") + 4) - c("half") };
  const px = { f56: R("fifty-six", "px"), s65: wt("fifty", wt("six", c("px") + 1.5)) - c("px"), pay: A("payouts", "dist", "px"), six: A("six", "dist", "px") };
  const fn = { fan: R("fan", "fan"), sign: R("signed", "fan"), money: R("money", "fan") };
  const hk = { win: R("winners", "hook"), one: R("one", "hook"), prob: R("problem", "hook") };
  return [
    // mun · Munger 6% on "six"; exc "† 2023" + last stretch dashed; kla Klarman 5 on "five"; sor Soros 4.8 on "four"
    { at: 0, native: true, el: (t) => <Bottom t={t} b6={bt.six} bLast={bt.last} bExc={bt.exc} bKla={bt.kla} b5={bt.five} bSor={bt.sor} b48={bt.four} bStrip={c("exc")} /> },
    // ctrl · globe, half lit; nope · his 13F receipt + "4.8%"
    { at: c("ctrl"), native: true, el: (t) => <SorosWorld t={t} bHalf={sw.half} bWorld={sw.world} bNope={sw.nope} bWord={sw.word} /> },
    // riv · CRASH: donut → 35% (Q4 2021 13F); "Rivian"
    { at: c("riv"), native: true, el: (t) => <Rivian35 t={t} b22={rv.y22} bThird={rv.third} bStocks={rv.stocks} bRiv={rv.riv} /> },
    // fell · GLITCH_DOWN: falls to −78% from the Feb 14, 2022 buy; learn · electric truck
    { at: c("fell"), native: true, el: (t) => <RivFall t={t} b80={fl.e80} bCopied={fl.copied} bTrucks={fl.trucks} /> },
    // ica · SLAM Icahn; neg · PILL_DOWN −7.8% / yr
    { at: c("ica"), native: true, el: (t) => <IcahnNeg t={t} b78={ic.e78} bYear={ic.year} /> },
    // half · 52% Icahn Enterprises + self-loop
    { at: c("half"), native: true, el: (t) => <IcahnSelf t={t} bPort={hf.port} bWas={hf.was} bIE={hf.ie} /> },
    // px · DROP_BASS $56.08 → $6.5; dist · "with payouts" ≈ −6% / yr
    { at: c("px"), native: true, el: (t) => <IcahnPrice t={t} b56={px.f56} b65={px.s65} bPay={px.pay} b6={px.six} /> },
    // fan · envelope + signature "$"
    { at: c("fan"), native: true, el: (t) => <FanLetter t={t} bFan={fn.fan} bSign={fn.sign} bMoney={fn.money} /> },
    // hook · the winners light mint, one node glows, "?"
    { at: c("hook"), native: true, el: (t) => <Hook06 t={t} bWin={hk.win} bOne={hk.one} bProb={hk.prob} /> },
  ];
} };
