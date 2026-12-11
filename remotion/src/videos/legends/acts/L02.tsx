import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { WhoCopy } from "../figs/01";
import { SecOpen, Threshold, FileForm, SecQuarter, ListsDays, PublicFree, PaperCard, PaperCopy, Beat1075, Spiva79, BuffAbel, BurryGone, SchoolWall } from "../figs/02";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["02_context"].words;
// 02_context — context compilation (dur 57.5 s). SFX: rule stamp, days tick-roll, paper paper_slide, p1075 cash, spiva big_reveal, buff camera,
// burry glitch, school record_scratch, now riser. Numbers: SEC $100M / 45 days; 2008 paper +10.75%/yr 1976–2006; SPIVA 79% (2025); Jan 1, 2026; Nov 2025.
const ID = "02_context";
export const L02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const at = (w: string, after: number) => wt(w, after);
  const tMust = at("must", c("rule")), tSec = at("sec", tMust), tCopied = at("copied", c("paper"));
  const L = (abs: number, start: number) => abs - start; // absolute word time → spec-local
  const sec = { pos: L(at("possible", 0), 0) }; // 1.35
  const r = c("rule"); const rule = { fund: L(at("fund", r), r), hun: L(at("hundred", r), r), dol: L(at("dollars", r), r), us: L(at("us", r), r) }; // 0.30 1.34 2.17 2.69
  const ff = { file: L(at("file", tMust), tMust), form: L(at("form", tMust), tMust), th: L(at("thirteen", tMust), tMust), f: L(at("f", at("thirteen", tMust) + 0.05), tMust) }; // 0.37 0.89 1.64 2.24
  const sq = { every: L(at("every", tSec), tSec), q: L(at("quarter", tSec), tSec) }; // 0.90 1.27
  const li = c("lists"); const ld = { stock: L(at("stock", li), li), share: L(at("share", li), li), d0: L(c("days"), li), ff: L(at("forty-five", li), li), days: L(at("days", li), li) }; // 0.38 1.50 2.32 2.73 3.22
  const fr = c("free"); const pf = { pub: L(at("public", fr), fr), free: L(at("free", fr + 0.5), fr) }; // 0.15 1.12
  const pa = c("paper"); const pc = { eight: L(at("eight", pa), pa), prof: L(at("professors", pa), pa), port: L(at("portfolio", pa), pa) }; // 0.75 1.95 3.25
  const cp = { brk: L(at("berkshire", tCopied), tCopied), from: L(at("from", tCopied), tCopied), s76: L(at("seventy-six", tCopied), tCopied), s06: L(at("six", at("seventy-six", tCopied) + 0.1), tCopied) }; // 0.37 1.68 2.28 3.92
  const p1 = c("p1075"); const b10 = { ten: L(at("ten", p1), p1), five: L(at("five", at("ten", p1)), p1), year: L(at("year", p1), p1) }; // 1.53 2.46 3.43
  const sp = c("spiva"); const s79 = { n: L(at("seventy-nine", sp), sp), pct: L(at("percent", sp), sp), act: L(at("active", sp), sp), trail: L(at("trailed", sp), sp), y: L(at("twenty", at("trailed", sp)), sp) }; // 2.27 2.87 3.54 5.18 6.31
  const bu = c("buff"); const ba = { jan: L(at("january", bu), bu), y26: L(at("twenty-six", bu), bu), hand: L(at("handed", bu), bu), brk: L(at("berkshire", bu), bu), greg: L(at("greg", bu), bu) }; // 0.12 1.25 2.63 2.96 3.71
  const by = c("burry"); const bg = { mich: L(at("michael", by), by), y25: L(at("twenty-five", by), by), dereg: L(at("deregistered", by), by), rem: L(c("remember"), by) }; // 1.89 0.92 2.64 4.36
  const sc = c("school"); const sw = { exp: L(at("expels", sc), sc), wall: L(c("wall"), sc), q: L(at("quarter", c("wall")), sc), free: L(at("free", c("wall")), sc) }; // 0.37 2.24 4.34 5.23
  const nw = c("now"); const now = { cp: L(at("copying", nw), nw), work: L(at("work", nw), nw) }; // 0.82 1.57
  const T = (s: number) => (t: number) => t + s; // act time for the field's continuous spin
  return [
    // sec · field dims, SEC seal + 13F receipt draw in; links into the receipt on "possible"
    { at: 0, native: true, el: (t) => <SecOpen t={t} T={T(0)(t)} bPos={sec.pos} /> },
    // rule · STAMP: "$100M" counts on "hundred" → lands on "dollars" (gold gauge); "in US stocks"; every node links to the gauge
    { at: r, native: true, el: (t) => <Threshold t={t} T={T(r)(t)} bFund={rule.fund} bHun={rule.hun} bDol={rule.dol} bUS={rule.us} /> },
    // must · receipt draws on "file"; "the form"; "13" on "thirteen" → "13F" slam on "F"
    { at: tMust, native: true, el: (t) => <FileForm t={t} T={T(tMust)(t)} bFile={ff.file} bForm={ff.form} b13={ff.th} bF={ff.f} /> },
    // SEC · seal lands; 4-arc quarter ring lights on "every quarter"
    { at: tSec, native: true, el: (t) => <SecQuarter t={t} T={T(tSec)(t)} bEvery={sq.every} bQ={sq.q} /> },
    // lists/days · TICK-ROLL: Berkshire Q2 2026 holdings on "stock", $B on "share"; 45-tick clock sweeps → "45" on "days"
    { at: li, native: true, el: (t) => <ListsDays t={t} T={T(li)(t)} bStock={ld.stock} bShare={ld.share} bDays0={ld.d0} bFortyFive={ld.ff} bDays={ld.days} /> },
    // free · receipts fly to all 25 nodes on "public"; "$0" on "free"
    { at: fr, native: true, el: (t) => <PublicFree t={t} T={T(fr)(t)} bPub={pf.pub} bFree={pf.free} /> },
    // paper · PAPER SLIDE: card slides in; "2008" on "eight"; 2 author rings on "professors"; copy portfolio ring on "portfolio"
    { at: pa, native: true, el: (t) => <PaperCard t={t} bEight={pc.eight} bProf={pc.prof} bPort={pc.port} /> },
    // copied · Berkshire filings feed the copy; 1976 → 2006 axis draws ("1976" on "seventy-six", "2006" on "six")
    { at: tCopied, native: true, el: (t) => <PaperCopy t={t} T={T(tCopied)(t)} bBrk={cp.brk} bFrom={cp.from} b76={cp.s76} b06={cp.s06} /> },
    // p1075 · CASH: copy line pulls away from the S&P; "+10.75%" counts on "ten" → lands on "five"; "a year"
    { at: p1, native: true, el: (t) => <Beat1075 t={t} T={T(p1)(t)} bTen={b10.ten} bFive={b10.five} bYear={b10.year} /> },
    // spiva · BIG REVEAL: SPIVA card + 100-dot waffle; "79%" counts on "seventy-nine"; dots sink on "trailed"; "2025" ring
    { at: sp, native: true, el: (t) => <Spiva79 t={t} T={T(sp)(t)} b79={s79.n} bPct={s79.pct} bActive={s79.act} bTrail={s79.trail} b2025={s79.y} /> },
    // buff · CAMERA: Buffett badge + news card; "Jan 1, 2026" on "twenty-six"; arc → "Greg Abel"
    { at: bu, native: true, el: (t) => <BuffAbel t={t} bJan={ba.jan} b26={ba.y26} bHand={ba.hand} bBrk={ba.brk} bGreg={ba.greg} /> },
    // burry · GLITCH: Reuters card; "Nov 2025"; node → dashed on "deregistered"; "?" on "remember"
    { at: by, native: true, el: (t) => <BurryGone t={t} T={T(by)(t)} bMich={bg.mich} b25={bg.y25} bDereg={bg.dereg} bRem={bg.rem} /> },
    // school/wall · RECORD SCRATCH: ✕ on "expels"; receipts every quarter; "$0" on "free"
    { at: sc, native: true, el: (t) => <SchoolWall t={t} T={T(sc)(t)} bExp={sw.exp} bWall={sw.wall} bQuarter={sw.q} bFree={sw.free} /> },
    // now · RISER: field + big "?"; links converge on "work"
    { at: nw, native: true, el: (t) => <WhoCopy t={t} T={T(nw)(t)} bWho={now.cp - 0.2} bCopy={now.work} /> },
  ];
} };
