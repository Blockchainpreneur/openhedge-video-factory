import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { SoDid, Names, Died, Files983, Lines218, PhoneBook, RuleBuy, HoldSwitch, NoHind, Bench, Age, Buf96, NotTrade, LadderIntro } from "../figs/03";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["03_setup"].words;
// 03_setup — the experiment (dur 74.1 s). SFX: names camera ×6, died, files counter, lines tick-roll, rule, bench, receipt, l1–l5, lq.
const ID = "03_setup";
export const L03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const L = (w: string, after: number, start: number) => wt(w, after) - start; // word after `after` → local to `start`
  const T = (s: number) => (t: number) => t + s;
  const so = { did: L("did", 0, 0) }; // 0.67
  const w = c("who"); const nm = { b25: L("twenty-five", w, w), names: ["buffett", "burry", "druckenmiller", "soros", "icahn", "cathie"].map((x) => L(x, c("names"), w)), b19: L("nineteen", c("more"), w), more: L("more", c("more") + 0.3, w) }; // 0 · 2.13 2.81 3.33 4.23 4.90 5.72 · 6.69 7.29
  const d = c("died"); const di = { died: L("died", d, d), beat: L("beat", c("beat"), d) }; // 0.52 2.55
  const f = c("files"); const fi = { land: L("eighty-three", f, f), fil: L("filings", f, f) }; // 0.90 1.50
  const li = c("lines"); const ln = { land: L("twenty-three", li, li), lines: L("lines", li, li), xml: L("xml", li, li) }; // 2.31 3.00 4.26
  const x = c("xml"); const xm = { phone: L("phone", x, x), angry: L("angry", x, x) }; // 0.75 1.64
  const r = c("rule"); const ru = { day: L("day", r, r), filing: L("filing", r, r), pub: L("public", r, r), buy: L("buy", r, r), rep: L("reported", r, r), wts: L("weights", r, r) }; // 0.15 1.13 1.80 2.77 4.53 5.61
  const h = c("hold"); const ho = { hold: L("hold", h, h), next: L("filing", h, h), sw: L("switch", h, h) }; // 0.15 1.20 2.40
  const n = c("nohind"); const nh = { hind: L("hindsight", n, n), known: L("known", n, n), day: L("day", n, n) }; // 0.27 2.17 2.77
  const b = c("bench"); const be = { race: L("races", b, b), spx: L("s", L("races", b, 0) + 0.1, b), without: L("without", b, b), fair: L("fair", b, b) }; // 0.97 1.64 3.44 5.19
  const a = c("age"); const ag = { catch: L("catch", a, a), read: L("read", a, a), trade: L("trade", a, a), weeks: L("weeks", a, a), four: L("four", a, a), months: L("months", a, a) }; // 0.30 1.94 3.29 4.04 4.64 5.23
  const bf = c("buf"); const bu = { b96: L("ninety-six", bf, bf), sched: c("sched") - bf, four: L("four", c("sched"), bf), months: L("months", c("sched"), bf), mean: L("meaningful", c("sched"), bf) }; // 0.75 2.02 2.94 3.44 4.36
  const rc = c("receipt"); const re = { trade: L("trade", rc, rc), rec: L("receipt", rc, rc) }; // 0.90 2.39
  const lad = c("lad"); const beats = ["l1", "l2", "l3", "l4", "l5"].map((k) => c(k) - lad); const lq = { one: L("one", c("lq"), lad), lot: L("lot", c("lq"), lad), catch: L("catch", c("catch"), lad) }; // 1.94 3.21 5.01 6.36 7.88 · 10.54 12.98 14.70
  return [
    // so · one dot opens into the field + receipt; rings on "did"
    { at: 0, native: true, el: (t) => <SoDid t={t} T={T(0)(t)} bDid={so.did} /> },
    // who/names/more · CAMERA ×6: 25 surnames; "25" on "twenty-five"; each spoken legend lights + badge; "6 + 19" on "nineteen"
    { at: w, native: true, el: (t) => <Names t={t} T={T(w)(t)} b25={nm.b25} bNames={nm.names} b19={nm.b19} bMore={nm.more} /> },
    // died/beat · Munger + Simons dashed, "† 2" on "died"; Munger 6.0% > Klarman 5.0% / Soros 4.8% on "beat"
    { at: d, native: true, el: (t) => <Died t={t} T={T(d)(t)} bDied={di.died} bBeat={di.beat} /> },
    // files · COUNTER: 983 dots + "983" lands on "eighty-three"; "filings"
    { at: f, native: true, el: (t) => <Files983 t={t} T={T(f)(t)} bLand={fi.land} bFil={fi.fil} /> },
    // lines · TICK-ROLL: XML lattice scrolls; "218,823" lands on "twenty-three"; "lines"; "</>" on "XML"
    { at: li, native: true, el: (t) => <Lines218 t={t} bLand={ln.land} bLines={ln.lines} bXml={ln.xml} /> },
    // xml · phone book on "phone", angry zigzags on "angry"
    { at: x, native: true, el: (t) => <PhoneBook t={t} bPhone={xm.phone} bAngry={xm.angry} /> },
    // rule · timeline: receipt drops on "filing", buy dot on "buy", Berkshire weights on "reported", "same weights"
    { at: r, native: true, el: (t) => <RuleBuy t={t} T={T(r)(t)} bDay={ru.day} bFiling={ru.filing} bPublic={ru.pub} bBuy={ru.buy} bRep={ru.rep} bW={ru.wts} /> },
    // hold · hold band grows to the next filing; switch on "switch"
    { at: h, native: true, el: (t) => <HoldSwitch t={t} T={T(h)(t)} bHold={ho.hold} bNext={ho.next} bSw={ho.sw} /> },
    // nohind · future locked; "no hindsight"; past lights on "known"; "that day" marker
    { at: n, native: true, el: (t) => <NoHind t={t} T={T(n)(t)} bHind={nh.hind} bKnown={nh.known} bDay={nh.day} /> },
    // bench · copy races the S&P 500; "both: no dividends"; "=" fair
    { at: b, native: true, el: (t) => <Bench t={t} T={T(b)(t)} bRace={be.race} bSpx={be.spx} bWithout={be.without} bFair={be.fair} /> },
    // age · 26-week dial: trade → "6 wk" → "4.5 mo"
    { at: a, native: true, el: (t) => <Age t={t} T={T(a)(t)} bCatch={ag.catch} bRead={ag.read} bTrade={ag.trade} bWeeks={ag.weeks} bFour={ag.four} bMonths={ag.months} /> },
    // buf/sched · "96" life ring; magnifier with a 4.5-month wedge
    { at: bf, native: true, el: (t) => <Buf96 t={t} b96={bu.b96} bSched={bu.sched} bFour={bu.four} bMonths={bu.months} bMean={bu.mean} /> },
    // receipt · trade struck on "trade"; RECEIPT stamp on "receipt"
    { at: rc, native: true, el: (t) => <NotTrade t={t} T={T(rc)(t)} bTrade={re.trade} bRec={re.rec} /> },
    // lad/l1–l5/lq/catch · ladder intro; ring 5 pulses on "one"; "?" on "catch"
    { at: lad, native: true, el: (t) => <LadderIntro t={t} T={T(lad)(t)} beats={beats} bOne={lq.one} bLot={lq.lot} bCatch={lq.catch} /> },
  ];
} };
