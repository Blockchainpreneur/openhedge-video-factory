import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { LogoAt } from "../../gpt2/media";
import { DateRing, Tariff, Crash03, CoinDesk03, Insider03, Name03, Account03, Liq03, LastTrade, Empty03, Result03, Rank03, Shelf03, Lev03, Famous03, Wynn03, Warned03, TwoAll03 } from "../figs/03";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["03_insider"].words;
// 03_insider — Test 1, the legend (dur 95.9 s). SFX: crash (crash), eth (boom), one (ding).
const ID = "03_insider";
export const W03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const dt = { day: R("tenth", "date"), year: R("twenty-five", "date") }; // .45 1.35
  const ta = { land: R("percent", "tar"), tar: R("tariffs", "tar"), china: R("china", "tar") }; // 1.42 1.79 2.47
  const cr = { btc: R("crypto", "crash"), worst: R("worst", "crash"), ever: R("ever", "crash"), wal: R("wallet", "crash", c("shorts")), huge: R("huge", "crash", c("shorts")), short: R("shorts", "crash", c("shorts")), before: R("before", "crash", c("shorts")) }; // .19 1.46 2.51 3.55 5.35 5.80 6.54
  const cd = { rep: R("reported", "cd"), cnt: R("hundred", "cd"), land: R("million", "cd"), dol: R("dollars", "cd") }; // .52 1.72 2.99 3.44
  const ins = { call: R("called", "ins"), ins: R("insider", "ins"), knew: R("knew", "ins", c("knew")) }; // .60 1.35 3.22
  const nm = { rep: R("reports", "name"), agree: R("agree", "name"), tie: R("tiebreaker", "name", c("tie")) }; // 1.95 2.62 4.15
  const A = "acct"; const a0 = c(A);
  const ac = { acct: R("account", A), rec: R("records", A, c("peak")), climb: R("climbing", A, c("peak")), top: R("fifty-six", A, c("peak")), land: R("million", A, c("peak")),
    mid: R("january", A, c("mid")), year: R("twenty-six", A, c("mid")), jan: R("then", A, c("jan")), fall: c("eth") - a0, lc: R("hundred", A, c("eth")), ll: R("million", A, c("eth")),
    eth: R("ethereum", A, c("eth")), alone: R("alone", A, c("eth")) }; // 1.08 3.29 4.75 6.09 6.91 | 8.71 9.68 | 10.88 | 12.75 13.47 14.84 15.89 16.56
  const lq = { land: R("billion", "half"), pos: R("positions", "half"), liq: R("liquidated", "half") }; // .62 1.81 2.41
  const ls = { last: R("last", "last"), day: R("thirty-first", "last") }; // .16 1.54
  const em = R("empty", "empty"); // 1.42
  const rs = { minus: R("minus", "res"), point: R("point", "res"), mil: R("million", "res") }; // 1.20 2.84 3.44
  const O = "out";
  const rk = { land: R("eighty-one", O), ding: c("one") - c(O), loser: R("loser", O, c("one")), ex: R("exchange", O, c("one")) }; // 1.95 2.99 4.12 5.27
  const sh = { knew: R("knew", "once"), shelf: R("shelf", "once"), one: R("crash", "once") }; // .59 2.01 2.98
  const lv = { land: R("times", "lev"), lev: R("leverage", "lev"), does: R("does", "lev") }; // 1.65 1.87 3.37
  const fam = R("famous", "wynn"); // .89
  const J = "jw";
  const jw = { bets: R("billion-dollar", J), year: R("twenty-five", J), post: R("posted", J), cliff: c("m23") - c(J), minus: R("minus", J, c("m23")), land: R("million", J, c("m23")), wide: R("widely", J, c("rep")) }; // 1.90 3.36 4.41 6.20 6.58 8.29 9.87
  const wn = { lab: R("nobody", "warn"), warn: R("warned", "warn") }; // .90 2.25
  const T2 = "two";
  const tw = { two: R("two", T2), again: R("two", T2, wt("are", c(T2))), all: c("all") - c(T2), every: R("everybody", T2, c("all")) }; // .49 1.79 2.99 3.51
  return [
    // r1 · Ladder, test 1 lit
    { at: 0, native: true, el: (t) => <Ladder t={t} step={1} /> },
    // date · October ring; day 10 on "tenth"; 2025 on "twenty-five"
    { at: c("date"), native: true, el: (t) => <DateRing t={t} bDay={dt.day} bYear={dt.year} /> },
    // tar · US; 0 → 100% lands on "percent"; "tariffs"; China
    { at: c("tar"), native: true, el: (t) => <Tariff t={t} bLand={ta.land} bTar={ta.tar} bChina={ta.china} /> },
    // crash/shorts · CRASH: BTC pill on "crypto"; drop on "worst"; rays on "ever"; wallet on "wallet"; grows on "huge"; mint mirror on "shorts"; tick on "before"
    { at: c("crash"), native: true, el: (t) => <Crash03 t={t} bBtc={cr.btc} bWorst={cr.worst} bEver={cr.ever} bWal={cr.wal} bHuge={cr.huge} bShort={cr.short} bBefore={cr.before} /> },
    // cd · CoinDesk; "reported"; 192-tick ring + $192M from "hundred" → "million"; rays on "dollars"
    { at: c("cd"), native: true, el: (t) => <CoinDesk03 t={t} bRep={cd.rep} bCnt={cd.cnt} bLand={cd.land} bDol={cd.dol} /> },
    // ins/knew · chatter on "called"; "insider" slams on "insider"; arc to the crash on "knew"
    { at: c("ins"), native: true, el: (t) => <Insider03 t={t} bCall={ins.call} bIns={ins.ins} bKnew={ins.knew} /> },
    // name/tie · blank monogram "?" + wallet; reports on "reports"; ≠ on "agree"; tie struck on "tiebreaker"
    { at: c("name"), native: true, el: (t) => <Name03 t={t} bRep={nm.rep} bAgree={nm.agree} bTie={nm.tie} /> },
    // acct → eth · the account Cliff (see beat list above); logos: Hyperliquid on "Hyperliquid's" (peak), ETH on "Ethereum"
    { at: a0, native: true, el: (t) => <><Account03 t={t} bAcct={ac.acct} bRec={ac.rec} bClimb={ac.climb} bTop={ac.top} bLand={ac.land} bMid={ac.mid} bYear={ac.year} bJan={ac.jan}
        bFall={ac.fall} bLc={ac.lc} bLl={ac.ll} bAlone={ac.alone} />
        {t < ac.fall + 0.5 && <LogoAt slug="hyperliquid" t={t} at={c("peak") - a0} x={1560} y={160} h={44} />}
        <LogoAt slug="ethereum" t={t} at={ac.eth} x={1560} y={420} h={90} /></> },
    // half · ≈ $0.5B on "billion"; pulse on "positions"; shatter on "liquidated"
    { at: c("half"), native: true, el: (t) => <Liq03 t={t} bLand={lq.land} bPos={lq.pos} bLiq={lq.liq} /> },
    // last · "last trade" on "last"; the January ring sweeps to 31 on "thirty-first"
    { at: c("last"), native: true, el: (t) => <LastTrade t={t} bLast={ls.last} bDay={ls.day} /> },
    // empty · holdings drain; "$0" on "empty"
    { at: c("empty"), native: true, el: (t) => <Empty03 t={t} bEmpty={em} /> },
    // res · "trading result"; −$128.9M slams on "minus"; decimal pulse on "point"; rings on "million"
    { at: c("res"), native: true, el: (t) => <Result03 t={t} bMinus={rs.minus} bPoint={rs.point} bMil={rs.mil} /> },
    // out/one · 44,381 lands on "eighty-one"; DING: dot to the very bottom; "biggest loser"; rays on "exchange"
    { at: c(O), native: true, el: (t) => <Rank03 t={t} bLand={rk.land} bDing={rk.ding} bLoser={rk.loser} bEx={rk.ex} /> },
    // once · gold spike on "knew"; decay on "shelf"; "1 crash" on "crash"
    { at: c("once"), native: true, el: (t) => <Shelf03 t={t} bKnew={sh.knew} bShelf={sh.shelf} bOne={sh.one} /> },
    // lev · 40 ticks → "40×" on "times"; "leverage"; mini cliff falls on "does"
    { at: c("lev"), native: true, el: (t) => <Lev03 t={t} bLand={lv.land} bLev={lv.lev} bDoes={lv.does} /> },
    // wynn · second famous ring on "famous"
    { at: c("wynn"), native: true, el: (t) => <Famous03 t={t} bFam={fam} /> },
    // jw/m23/rep · JW monogram; bet orbits; 2025; posts; cliff at m23, falls on "minus", −$23.4M on "million"; "widely reported wallet"
    { at: c(J), native: true, el: (t) => <Wynn03 t={t} bBets={jw.bets} bYear={jw.year} bPost={jw.post} bCliff={jw.cliff} bMinus={jw.minus} bLand={jw.land} bWide={jw.wide} /> },
    // warn · two cliffs + labels on "nobody"; warning triangle on "warned"
    { at: c("warn"), native: true, el: (t) => <Warned03 t={t} bLab={wn.lab} bWarn={wn.warn} /> },
    // two/all · 2 dots on "two"; pulse on second "two"; field blooms at "all"; "?" on "everybody"
    { at: c(T2), native: true, el: (t) => <TwoAll03 t={t} bTwo={tw.two} bAgain={tw.again} bAll={tw.all} bEvery={tw.every} /> },
  ];
} };
