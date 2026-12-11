import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { taped } from "../figs/01";
import { Hft, DoTalk, Me, Venues, Days32, Count190, Usd23, Extra300, FreeTerms, Braid, Jump, ReadFuture, LadderIntro, LadderQ } from "../figs/02";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["02_setup"].words;
// 02_setup — cues hft talk talkers me four bin okx bybit days n190 b23 n300 more free terms idea same gap ms jump follow window future read road t1…t5 lq (dur 85.5 s).
// SFX: n190 tick, jump pop, lq riser.
const ID = "02_setup";
export const H02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, plus = 0) => wt(w, c(from) + plus) - c(from);
  // all word times resolved here (never inside el); values = local s after the spec's cue
  const hf = { hft: R("trading", "hft"), myst: R("mysterious", "hft"), fin: R("finance", "hft") }; // 0.82 1.94 3.21
  const tk = { a: R("do", "talk"), b: R("talk", "talk") }; // do 0.60, talk 1.46
  const tr = { a: R("talk", "talkers"), b: R("do", "talkers", 1.7) }; // talk 0.64, do 1.83 (skips "don't" at 1.53)
  const me = { me: R("myself", "me"), boring: R("boring", "me") }; // 0.90 1.94
  const vn = { dl: R("downloaded", "four"), btc: R("bitcoin", "four"), four: R("four", "four"), big: R("biggest", "four"), bin: R("binance", "four"),
    spot: R("spot", "four"), perp: R("perpetual", "four"), okx: R("okx", "four"), bybit: R("bybit", "four") }; // .23 1.27 2.32 2.92 4.26 5.35 5.91 7.25 8.23
  const dy = { days: R("days", "days"), sep: R("september", "days"), oct: R("october", "days"), end: R("eighteenth", "days") }; // .53 1.42 2.84 3.22
  const n1 = { h: R("hundred", "n190"), land: R("million", "n190"), tr: R("trades", "n190") }; // .37 1.64 2.09
  const b2 = { norm: R("normal", "b23"), these: R("these", "b23"), b23: R("twenty-three", "b23"), bil: R("billion", "b23") }; // .23 1.13 2.55 3.22
  const x3 = { june: R("june", "n300"), bin: R("binance", "n300"), okx: R("okx", "n300"), an: R("another", "n300"), mil: wt("million", c("more")) - c("n300") }; // .82 1.87 2.54 3.51 5.01
  const fr = { free: R("free", "free"), pub: R("publish", "free"), nobody: R("nobody", "free"), terms: c("terms") - c("free") }; // .75 2.21 3.44 4.64
  const br = { idea: R("idea", "idea"), many: R("many", "idea"), gap: c("gap") - c("idea"), diff: wt("different", c("gap")) - c("idea"), but: wt("but", c("ms")) - c("idea"), few: wt("few", c("ms")) - c("idea") }; // .45 2.54 4.39 5.76 7.08 8.15
  const jp = { hits: R("hits", "jump"), jumps: R("jumps", "jump"), follow: wt("follow", c("follow")) - c("jump"), inst: wt("instant", c("follow")) - c("jump"),
    gap: wt("gap", c("window")) - c("jump"), fast: wt("fastest", c("window")) - c("jump"), buys: wt("buys", c("window")) - c("jump"), old: wt("old", c("window")) - c("jump") }; // .95 2.44 3.71 5.43 6.93 8.12 8.80 10.29
  const fu = { pred: R("predict", "future"), any: R("anything", "future"), read: wt("read", c("read")) - c("future"), fut: wt("future", c("read")) - c("future"), scr: wt("screen", c("read")) - c("future") }; // .45 .75 2.09 3.36 4.93
  const beats = ["t1", "t2", "t3", "t4", "t5"].map((k) => c(k) - c("road")); // 1.27 2.43 3.96 5.31 6.77
  return taped([
    // hft · tick field blooms at 0; "HFT" pill on "trading"; "?" on "mysterious"; mint sweep on "finance"
    { at: 0, native: true, el: (t) => <Hft t={t} bHft={hf.hft} bMyst={hf.myst} bFin={hf.fin} /> },
    // talk · hyperbola: "do" branch lit on "do"; "talk" branch coral + struck on "talk"
    { at: c("talk"), native: true, el: (t) => <DoTalk t={t} lit="L" bA={tk.a} bB={tk.b} /> },
    // talkers · mirrored: "talk" lit on "talk"; "do" struck on "do"
    { at: c("talkers"), native: true, el: (t) => <DoTalk t={t} lit="R" bA={tr.a} bB={tr.b} /> },
    // me · one dot; "me" on "myself"; dull lattice on "boring"
    { at: c("me"), native: true, el: (t) => <Me t={t} bMe={me.me} bBoring={me.boring} /> },
    // four … bybit · venue ring: chevron, Bitcoin, 4 nodes, outer ticks, Binance logo + spot/perp, OKX pill, Bybit logo — each on its word
    { at: c("four"), native: true, el: (t) => <Venues t={t} bDl={vn.dl} bBtc={vn.btc} bFour={vn.four} bBig={vn.big} bBin={vn.bin} bSpot={vn.spot} bPerp={vn.perp} bOkx={vn.okx} bBybit={vn.bybit} /> },
    // days · 32 segments + "32" land on "days"; 17 Sep / 18 Oct on their words; window pill on "eighteenth"
    { at: c("days"), native: true, el: (t) => <Days32 t={t} bDays={dy.days} bSep={dy.sep} bOct={dy.oct} bEnd={dy.end} /> },
    // n190 · TICK at 0; 190,530,063 lands on "million" (holds 1.4 s); per-venue exact counts on "trades"
    { at: c("n190"), native: true, el: (t) => <Count190 t={t} bH={n1.h} bLand={n1.land} bTr={n1.tr} /> },
    // b23 · 24-h ring on "normal"; 4 $/day arcs from "these"; "$23B" on "twenty-three"; "/ day" on "billion"
    { at: c("b23"), native: true, el: (t) => <Usd23 t={t} bNorm={b2.norm} bThese={b2.these} b23={b2.b23} bBil={b2.bil} /> },
    // n300 + more · Jun–Aug window on "june"; Binance / OKX lines on their names; +300,756,402 from "another" lands on "million" (holds 1.5 s)
    { at: c("n300"), native: true, el: (t) => <Extra300 t={t} bJune={x3.june} bBin={x3.bin} bOkx={x3.okx} bAn={x3.an} bMil={x3.mil} /> },
    // free + terms · open box; "free" pill; data falls in on "publish"; eye closes on "nobody"; dotted terms scroll at {terms}
    { at: c("free"), native: true, el: (t) => <FreeTerms t={t} bFree={fr.free} bPub={fr.pub} bNobody={fr.nobody} bTerms={fr.terms} /> },
    // idea … ms · braid on "idea"; other venues on "many"; springs pull tight on gap → "different"; OKX slides behind on "but"; "a few ms" on "few"
    { at: c("idea"), native: true, el: (t) => <Braid t={t} bIdea={br.idea} bMany={br.many} bGap={br.gap} bDiff={br.diff} bBut={br.but} bFew={br.few} /> },
    // jump … window · POP at 0; order on "hits"; jump on "jumps"; follow; Δt on "instant"; window on "gap"; runner on "fastest"; buy on "buys"; old price on "old"
    { at: c("jump"), native: true, el: (t) => <Jump t={t} bHits={jp.hits} bJumps={jp.jumps} bFollow={jp.follow} bInst={jp.inst} bGap={jp.gap} bFast={jp.fast} bBuys={jp.buys} bOld={jp.old} /> },
    // future / read · forecast fan on "predict", struck on "anything"; packet on "read"; dashed future step on "future"; screens light on "screen"
    { at: c("future"), native: true, el: (t) => <ReadFuture t={t} bPred={fu.pred} bAny={fu.any} bRead={fu.read} bFut={fu.fut} bScr={fu.scr} /> },
    // road · ladder intro, rings on t1…t5
    { at: c("road"), native: true, el: (t) => <LadderIntro t={t} beats={beats} /> },
    // lq · RISER: test 1 lit + small "?"
    { at: c("lq"), native: true, el: (t) => <LadderQ t={t} bQ={0.1} /> },
  ]);
} };
