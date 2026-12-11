import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { rp } from "../motifs";
import { LogoAt } from "../../gpt2/media";
import { PlugItIn } from "../../ta/figs/09";
import { Mirror07, Bond07, Agree07, Paper07, LS07, Four07, Beta07, Bridge07, Surv07, Product07, RT07 } from "../figs/07";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["07_engine"].words;
// 07_engine — cues: flip short nql nqs mirror bonds b30 agree paper mop f58 ls here beta bridge surv oh lev avg vv plug fix says.
// SFX hits: nqs (crash → the coral short side goes solid), plug (the plug clicks in ON the cue).
// Mid CTA bridge…plug: OpenHedge logo ALONE (from "OpenHedge" until it fades before fix), no returns, no numbers on the product, </> struck.
// The Revelio monogram (fix) never shares a frame with the logo: the logo fades out before fix and the monogram enters 0.5 s after it.
const ID = "07_engine";
export const B07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const short = c("short"), nql = c("nql"), nqs = c("nqs"), mirror = c("mirror"), bonds = c("bonds"), b30 = c("b30"), agree = c("agree"), paper = c("paper"), mop = c("mop"), f58 = c("f58");
  const ls = c("ls"), here = c("here"), beta = c("beta"), bridge = c("bridge"), surv = c("surv"), oh = c("oh"), lev = c("lev"), avg = c("avg"), vv = c("vv"), plug = c("plug"), fix = c("fix"), says = c("says");
  const lvd = wt("leveraged", oh); const fadeLogo = wt("in.", plug) + 0.2 - plug;
  return [
    // flip · long draws, ghost flips on "around"; short side; Nasdaq +$213,617 (lands "thousand"); nqs crash → −$215,130; mirror
    { at: 0, native: true, el: (t) => <Mirror07 t={t} b={[wt("around", 0), wt("short", short), wt("nasdaq", nql), wt("two", nql), wt("thousand", nql), nqs, wt("two", nqs), wt("thousand", nqs), wt("perfect", mirror)]} /> },
    // bonds · crash in 2022 → the other way: 30-year long −$7,959 (on "loses"), short +$48,281 (on "thousand")
    { at: bonds, native: true, el: (t) => <Bond07 t={t} b={[wt("twenty-two", bonds) - bonds, wt("other", bonds) - bonds, wt("thirty-year", b30) - bonds, wt("loses", b30) - bonds,
      wt("forty-eight", b30) - bonds, wt("thousand", b30) - bonds]} /> },
    // agree · "predict" struck → the drift (agreed with the market)
    { at: agree, native: true, el: (t) => <Agree07 t={t} b={[wt("predict", agree) - agree, wt("agreed", agree) - agree, wt("market", agree) - agree]} /> },
    // paper / mop / f58 · the 2012 paper, three names, time-series momentum, 58 markets (lands "fifty-eight")
    { at: paper, native: true, el: (t) => <Paper07 t={t} b={[wt("real", paper) - paper, wt("moskowitz", mop) - paper, wt("ooi", mop) - paper, wt("pedersen", mop) - paper,
      wt("time-series", mop) - paper, wt("twelve", f58) - paper, wt("found", f58) - paper, wt("fifty-eight", f58) - paper, wt("futures", f58) - paper]} /> },
    // ls · long and short, dozens of markets
    { at: ls, native: true, el: (t) => <LS07 t={t} b={[wt("long", ls) - ls, wt("short", ls) - ls, wt("dozens", ls) - ls]} /> },
    // here · four markets, long only, all four went up
    { at: here, native: true, el: (t) => <Four07 t={t} b={[wt("four", here) - here, wt("long", here) - here, wt("went", here) - here]} /> },
    // beta · mostly the market
    { at: beta, native: true, el: (t) => <Beta07 t={t} b={[wt("mostly", beta) - beta]} /> },
    // bridge · being long; the entry struck
    { at: bridge, native: true, el: (t) => <Bridge07 t={t} b={[wt("return", bridge) - bridge, wt("long", bridge) - bridge, wt("entry", bridge) - bridge]} /> },
    // surv · surviving the drawdowns
    { at: surv, native: true, el: (t) => <Surv07 t={t} b={[wt("surviving", surv) - surv, wt("drawdowns", surv) - surv]} /> },
    // oh … vv · S&P 500 line, OpenHedge logo alone on "OpenHedge", × ring, 90-day average ribbon, exits / re-entries, volume, volatility
    { at: oh, native: true, el: (t) => <><Product07 t={t} b={[lvd - oh, wt("s", lvd + 0.1) - oh, wt("leverage", lev) - oh, avg - oh, wt("ninety", avg) - oh,
      wt("exits", vv) - oh, wt("re-entries", vv) - oh, wt("volume", vv) - oh, wt("volatility", vv) - oh]} />
      <LogoAt slug="openhedge" t={t} at={wt("openhedge", oh) - oh} x={960} y={130} h={80} /></> },
    // plug · clicks in ON the cue, </> struck on "code", second pulse on "plug"; the logo fades out before fix
    { at: plug, native: true, el: (t) => <><PlugItIn t={t} b={[wt("code", plug) - plug, wt("plug", plug) - plug]} />
      <div style={{ position: "absolute", inset: 0, opacity: 1 - rp(t, fadeLogo, 0.3) }}><LogoAt slug="openhedge" t={t} at={-1} x={1680} y={100} h={50} /></div></> },
    // fix / says · Revelio Trading (monogram enters 0.5 s in), improvement, "?" on "says"
    { at: fix, native: true, el: (t) => <RT07 t={t} b={[wt("improvement", fix) - fix, wt("says", says) - fix, wt("everything", says) - fix]} /> },
  ];
} };
