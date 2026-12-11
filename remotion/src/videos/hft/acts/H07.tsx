import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { LogoAt } from "../../gpt2/media";
import type { Spec } from "./index";
import { Chip07, NotTaker, Maker, BookFill, Tier, Pays, Rebate05, Risk, Why, Three, OldPrice, Measure, Flow58, OneSec, ZeroSum, Margin, OneMs, Charity, PickOff, TenMs, Lose163, Waffle, Ticks, WhereQ, Gift } from "../figs/07";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["07_makers"].words;
// 07_makers — test 5 "Who gets paid?" (dur 121.8 s). SFX: k315 cash, micro ding. A change every ~1.5–2 s keyed to words.
const ID = "07_makers";
export const H07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const Rx = (w: string, cue: string, from: string) => wt(w, c(cue)) - c(from); // word after `cue`, relative to the spec that starts at `from`
  const not = { hit: R("hitting", "not") };
  const sit = { sit: R("sitting", "sit"), order: R("order", "sit"), maker: Rx("maker", "mm", "sit") };
  const book = { buy: R("buy", "book"), sell: R("sell", "book"), book: R("book", "book"), day: R("all", "book"), trade: R("trade", "book") };
  const reb = { top: R("top", "rebate"), okx: R("okx", "rebate"), charge: R("charge", "rebate") };
  const pays = { pays: R("pays", "pays") };
  const b05 = { pct: R("five", "b05"), half: R("half", "b05"), there: Rx("being", "just", "b05") };
  const risk = { price: R("price", "risk") };
  const why = { hit: R("trades", "why"), why: R("why", "why") };
  const thr = { s: [0, Rx("sometimes", "better", "random"), Rx("sometimes", "cable", "random")], l: [R("random", "random"), Rx("model", "better", "random"), Rx("cable", "cable", "random")] };
  const old = { way: R("way", "old"), last: R("last", "old"), old: R("old", "old") };
  const meas = { m: R("measured", "meas") };
  const f58 = { d32: R("thirty-two", "b58"), days: R("days", "b58"), traded: R("traded", "b58"), five: R("five", "b58"), bil: R("billion", "b58"), rest: R("resting", "b58"), btc: R("bitcoin", "b58") };
  const sec = { s: R("second", "sec") };
  const k315 = { hit: R("hit", "k315"), three: R("three", "k315"), thou: R("thousand", "k315") };
  const lost = { makers: R("makers", "lost"), lost: R("lost", "lost"), exact: R("exactly", "lost") };
  const m54 = { four: R("four", "b054"), dollar: R("dollar", "b054") };
  const m50 = { five: R("five", "b050") };
  const mic = { makers: R("makers", "micro"), world: R("exchanges", "micro"), scope: R("microscope", "micro") };
  const ms1 = { ms: R("millisecond", "ms1"), cancel: R("cancel", "ms1") };
  const ch = { char: R("charity", "charity"), cables: R("cables", "charity") };
  const pick = { pick: R("pick-off", "pick"), tested: R("tested", "pick") };
  const m895 = { ten: R("ten", "m895"), ms: R("milliseconds", "m895"), jump: R("jump", "m895"), n89: R("eighty-nine", "m895"), mil: R("million", "m895"), okx: R("okx", "m895"), dir: R("direction", "m895") };
  const k163 = { n16: R("sixteen", "k163"), land: R("hundred", "k163") };
  const p5 = { five: R("five", "p5") };
  const p95 = { n95: R("ninety-five", "p95"), fast: R("faster", "p95"), inf: R("informed", "p95"), sig: R("signal", "p95") };
  const tiny = { hft: R("hft", "tiny"), thou: R("thousands", "tiny"), frac: R("fraction", "tiny") };
  const all = { win: R("win", "all"), almost: R("almost", "all") };
  const where = { edge: R("edge", "where") };
  const clue = { gift: R("looked", "clue") };
  // a spec that continues a figure from an earlier cue: local t shifted by the gap between the two cues
  const off = (a: string, b: string) => c(b) - c(a);
  const specs: Spec[] = [
    // r · Ladder: TEST 5 OF 5 "Who gets paid?" lit
    { at: 0, native: true, el: (t) => <Ladder t={t} step={5} /> },
    // not · the book draws; a coral taker arrow hits the best ask on "hitting"; then ✕
    { at: c("not"), native: true, el: (t) => <NotTaker t={t} bHit={not.hit} /> },
    // sit + mm · resting order lights on "sitting"; "resting order" on "order"; "market maker" pill + orbit on "maker"
    { at: c("sit"), native: true, el: (t) => <Maker t={t} bSit={sit.sit} bOrder={sit.order} bMaker={sit.maker} /> },
    // book · bids mint on "buy", asks coral on "sell", "order book" pill, 24-h ring on "all day", takers hit + refill on "trade"
    { at: c("book"), native: true, el: (t) => <BookFill t={t} bBuy={book.buy} bSell={book.sell} bBook={book.book} bDay={book.day} bTrade={book.trade} /> },
    // rebate · fee-tier staircase, top step on "top"; OKX on "OKX"; "fee" struck on "charge"
    { at: c("rebate"), native: true, el: (t) => <Tier t={t} bTop={reb.top} bOkx={reb.okx} bCharge={reb.charge} /> },
    // pays · OKX → maker mint arc, packets + rings on "pays"
    { at: c("pays"), native: true, el: (t) => <Pays t={t} bPays={pays.pays} /> },
    // b05 + just · "+0.005%" slams on "five"; "+0.5 bps" lands on the order on "half"; pulses on "being there"
    { at: c("b05"), native: true, el: (t) => <Rebate05 t={t} bPct={b05.pct} bHalf={b05.half} bThere={b05.there} /> },
    // risk · dashed coral arrow creeps in; the order turns coral on "price"
    { at: c("risk"), native: true, el: (t) => <Risk t={t} bPrice={risk.price} /> },
    // why · arrows hit the order; coral hit on "trades"; "?" on "why"
    { at: c("why"), native: true, el: (t) => <Why t={t} bHit={why.hit} bWhy={why.why} /> },
    // random / better / cable · three takers: "random", "better model", "better cable"
    { at: c("random"), native: true, el: (t) => <Three t={t} s={thr.s} l={thr.l} /> },
    // old · book + mid step up on "way"; the order stays at the old price (coral on "last"); "old price" pill on "old"
    { at: c("old"), native: true, el: (t) => <OldPrice t={t} bWay={old.way} bLast={old.last} bOld={old.old} /> },
    // meas · OKX + ruler + magnifier on "measured"
    { at: c("meas"), native: true, el: (t) => <Measure t={t} bMeas={meas.m} /> },
    // b58 · 32-day ring; flow on "traded"; "$5.84B / day" lands on "billion"; rungs on "resting"; "OKX · BTC perp" on "Bitcoin"
    { at: c("b58"), native: true, el: (t) => <Flow58 t={t} b32={f58.d32} bDays={f58.days} bTraded={f58.traded} bFive={f58.five} bBil={f58.bil} bRest={f58.rest} bBtc={f58.btc} /> },
    // sec · trade dot + "1 s" bracket on "second"
    { at: c("sec"), native: true, el: (t) => <OneSec t={t} bSec={sec.s} /> },
    // k315 · CASH at 0 (mint rings + arrows); takers' bar rises with "+$315,000 / day" (from "three", lands on "thousand")
    { at: c("k315"), native: true, el: (t) => <ZeroSum t={t} cash bHit={k315.hit} bThree={k315.three} bThou={k315.thou} /> },
    // lost · the mirror: "market makers" coral bar "−$315,000 / day" on "lost"; "=" on "exactly"
    { at: c("lost"), native: true, el: (t) => <ZeroSum t={t + 3} bHit={0} bThree={0} bThou={0.1} bMakers={lost.makers + 3} bLost={lost.lost + 3} bExact={lost.exact + 3} /> },
    // b054 · coral bar "0.54 bps" on "four"; "per $ traded" on "dollar"
    { at: c("b054"), native: true, el: (t) => <Margin t={t} b54={m54.four} bDollar={m54.dollar} b50={99} /> },
    // b050 · mint bar "0.50" on "five"
    { at: c("b050"), native: true, el: (t) => <Margin t={t + off("b054", "b050")} b54={m54.four} bDollar={m54.dollar} b50={m50.five + off("b054", "b050")} /> },
    // micro · DING at 0: magnifier on the gap; "market makers"; globe + OKX on "exchanges"; lens zooms "≈ −0.04 bps" on "microscope"
    { at: c("micro"), native: true, el: (t) => { const o = off("b054", "micro"); return <Margin t={t + o} b54={m54.four} bDollar={m54.dollar} b50={m50.five + off("b054", "b050")} mic={o} bMakers={mic.makers + o} bWorld={mic.world + o} bScope={mic.scope + o} />; } },
    // ms1 · millisecond axis: taker 1 tick before the cancel; "1 ms" on "millisecond"; late cancel ✕ on "cancel"
    { at: c("ms1"), native: true, el: (t) => <OneMs t={t} bMs={ms1.ms} bCancel={ms1.cancel} /> },
    // charity · parametric heart on "charity"; coins flow down the cables on "cables"
    { at: c("charity"), native: true, el: (t) => <Charity t={t} bChar={ch.char} bCables={ch.cables} /> },
    // pick · StepPair + crosshair; "pick-off" pill; tightens on "tested"
    { at: c("pick"), native: true, el: (t) => <PickOff t={t} bPick={pick.pick} bTested={pick.tested} /> },
    // m895 · "10 ms" bracket; GOLD jump; "$89.5M / day" lands on "million"; "on OKX"; mint arrow on "direction"
    { at: c("m895"), native: true, el: (t) => <TenMs t={t} bTen={m895.ten} bMs={m895.ms} bJump={m895.jump} b89={m895.n89} bMil={m895.mil} bOkx={m895.okx} bDir={m895.dir} /> },
    // k163 · window turns coral; "−$16,300 / day" lands on "hundred"
    { at: c("k163"), native: true, el: (t) => <Lose163 t={t} b16={k163.n16} bLand={k163.land} /> },
    // p5 · waffle: 5 coral dots + "5%" on "five"
    { at: c("p5"), native: true, el: (t) => <Waffle t={t} b5={p5.five} /> },
    // p95 · the other 95 dashed coral "95%"; "faster", "better informed"; the narrow beam of "my one signal" lights only the 5
    { at: c("p95"), native: true, el: (t) => { const o = off("p5", "p95"); return <Waffle t={t + o} b5={p5.five} b95={p95.n95 + o} bFast={p95.fast + o} bInf={p95.inf + o} bSig={p95.sig + o} />; } },
    // tiny · field of tiny trades: "HFT"; fills on "thousands"; "< 1 bp" ring on "fraction"
    { at: c("tiny"), native: true, el: (t) => <Ticks t={t} bHft={tiny.hft} bThou={tiny.thou} bFrac={tiny.frac} /> },
    // all · the sweep turns almost all ticks mint on "win"; "almost all" pill
    { at: c("all"), native: true, el: (t) => <Ticks t={t} full bHft={-1} bThou={-1} bFrac={-1} bWin={all.win} bAll={all.almost} /> },
    // where · QMark over the faint window; glint on "edge"
    { at: c("where"), native: true, el: (t) => <WhereQ t={t} bEdge={where.edge} /> },
    // clue · gift-box outline; lid lifts + "Bybit?" on "looked like a gift"
    { at: c("clue"), native: true, el: (t) => <><Gift t={t} bGift={clue.gift} /><LogoAt slug="bybit" t={t} at={clue.gift + 0.2} x={960} y={200} h={60} /></> },
  ];
  // persistent dimmed "TEST 5" chip on every beat after the ladder (t + at = act time, so it turns continuously)
  return specs.map((s, i) => (i === 0 ? s : { ...s, el: (t: number) => <>{s.el(t)}<Chip07 t={t + s.at} /></> }));
} };
