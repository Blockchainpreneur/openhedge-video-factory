import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { WarBets, WarRing, Filters3, Unlikely, Bets90, IranCard, IranWin, Insiders, NobodyAcc, Profile71, Burner, P56, Degen, Confess, Stamp, BeforeNews, TradeIt } from "../figs/07";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["07_war"].words;
// 07_war — cues: r4 want wars n463 filt c30 h48 unl before n90 w81 iran two back ins cant nobody acc look m71 p5 burn p56 deg conf stamp use trade.
// SFX hits: n463 (data → markers + count start ON the cue, land on "sixty-three"), back (cash → YES resolves to $1 and the two payouts race from the cue,
// land on "seven hundred" and hold ≥ 1 s), stamp (stamp → the seal slams ON the cue). The wallets are never called insiders (only "insiders?" /
// "nobody accused"). Ends on "?". All word times are resolved at build time (never inside `el`).
const ID = "07_war";
export const P07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const wars = c("wars"), filt = c("filt"), unl = c("unl"), n90 = c("n90"), iran = c("iran"), two = c("two"), ins = c("ins"), acc = c("acc"), look = c("look"),
    p5 = c("p5"), p56 = c("p56"), deg = c("deg"), conf = c("conf"), stamp = c("stamp"), use = c("use"), trade = c("trade");
  const L = (w: string, from: number, base = from) => wt(w, from) - base;
  const s1 = wt("they", 0);
  const bBets = [L("bets", s1), L("everybody", s1)];
  const bRing = [L("war", wars), L("strike", wars), L("ceasefire", wars), L("regime", wars), L("yes", wars), c("n463") - wars, L("sixty-three", wars)];
  const bFilt = [L("wallets", filt), L("ten", filt), L("thirty", filt), L("forty-eight", filt)];
  const bUnl = [L("money", unl), L("unlikely", unl), L("shortly", unl), L("happened", unl)];
  const b90 = [L("ninety", n90), L("eighty-one", n90)];
  const bIran = [L("us", iran), L("iran", iran), L("february", iran)];
  const bWin = [L("hundred", two), c("back") - two, L("hundred", c("back"), two)];
  const bIns = [L("cant", ins), L("anybody", ins), L("blockchain", ins)];
  const bAcc = [L("accused", acc)];
  const b71 = [L("look", look), L("typical", look), L("seventy-one", look), L("markets", c("m71"), look)];
  const b5 = [L("percent", p5), L("fewer", p5), L("burner", p5)];
  const b56 = [L("bet", p56), L("fifty-six", p56), L("profitable", p56)];
  const bDeg = [L("regular", deg), L("active", deg), L("slightly", deg), L("big", deg + 3.5, deg), L("right", deg)];
  const bConf = [L("classified", conf), L("public", conf), L("worst", conf)];
  const bStamp = [L("confession", stamp), L("timestamp", stamp)];
  const bUse = [L("big", use), L("before", use), L("news", use)];
  return [
    // r4 · TEST 4 OF 5 (The war bets lit)
    { at: 0, native: true, el: (t) => <Ladder t={t} step={4} /> },
    // suspect 1 / want · "they know something" over the war-bets crosshair
    { at: s1, native: true, el: (t) => <WarBets t={t} b={bBets} /> },
    // wars / n463 (data) · war · strike · ceasefire · regime → ended YES → 463 markers, count lands on "sixty-three"
    { at: wars, native: true, el: (t) => <WarRing t={t} b={bRing} /> },
    // filt / c30 / h48 · ≥ $10K YES · ≤ 30¢ · last 48 h nested filter rings
    { at: filt, native: true, el: (t) => <Filters3 t={t} b={bFilt} /> },
    // unl / before · big money in the unlikely band, shortly before close → YES
    { at: unl, native: true, el: (t) => <Unlikely t={t} b={bUnl} /> },
    // n90 / w81 · 90 bets → 81 wallets
    { at: n90, native: true, el: (t) => <Bets90 t={t} b={b90} /> },
    // iran · market title, YES 22¢ / NO 78¢, Feb 28 ring
    { at: iran, native: true, el: (t) => <IranCard t={t} b={bIran} /> },
    // two / back (cash) · YES → $1, $103,232 → $726,308 and $100,566 → $711,139
    { at: two, native: true, el: (t) => <IranWin t={t} b={bWin} /> },
    // ins / cant / nobody · "insiders?" — a lens over the chain, "only the blockchain"
    { at: ins, native: true, el: (t) => <Insiders t={t} b={bIns} /> },
    // acc · nobody accused
    { at: acc, native: true, el: (t) => <NobodyAcc t={t} b={bAcc} /> },
    // look / m71 · the typical wallet: 71 markets
    { at: look, native: true, el: (t) => <Profile71 t={t} b={b71} /> },
    // p5 / burn · 5 % with ≤ 5 markets = the burner look
    { at: p5, native: true, el: (t) => <Burner t={t} b={b5} /> },
    // p56 · without the big bet, 56 % still profitable
    { at: p56, native: true, el: (t) => <P56 t={t} b={b56} /> },
    // deg · regular, active, slightly degenerate; one big one right
    { at: deg, native: true, el: (t) => <Degen t={t} b={bDeg} /> },
    // conf · classified → a public chain = the worst place
    { at: conf, native: true, el: (t) => <Confess t={t} b={bConf} /> },
    // stamp (stamp) · the seal slams "TIMESTAMP" ON the cue
    { at: stamp, native: true, el: (t) => <Stamp t={t} b={bStamp} /> },
    // use · big money right before the news
    { at: use, native: true, el: (t) => <BeforeNews t={t} b={bUse} /> },
    // trade · "?"
    { at: trade, native: true, el: (t) => <TradeIt t={t} /> },
  ];
} };
