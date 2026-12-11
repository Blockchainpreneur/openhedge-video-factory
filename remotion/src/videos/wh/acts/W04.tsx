import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { LogoAt } from "../../gpt2/media";
import { Board, History, Volume, Smart, Guess, Lost, Top1, Nickname, Logic, EasyQ } from "../figs/04";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["04_everybody"].words;
// 04_everybody — cues: r2 lb trd hist may small vol smart guess how lost tot conc top n443 p74 nick logic most few find behind easy right.
// SFX hits: lost (flip → the field flips coral ON the cue), p74 (cash → the 74% gold arc starts ON the cue). Ends on "?" (right).
const ID = "04_everybody";
export const W04: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const lb = c("lb"), trd = c("trd"), hist = c("hist"), small = c("small"), smart = c("smart"), guess = c("guess"), lost = c("lost"), conc = c("conc");
  const nick = c("nick"), logic = c("logic"), easy = c("easy");
  const L = (w: string, from: number, base = from) => wt(w, from) - base;
  const logicAt = wt("copy", logic);
  return [
    // r2 · TEST 2 OF 5 (Everybody lit)
    { at: 0, native: true, el: (t) => <Ladder t={t} step={2} /> },
    // lb / trd · Hyperliquid logo; 47,617 lands on "wallets"; counts down to 44,381 (lands after "eighty-one"); non-traders fade on "traded"
    { at: lb, native: true, el: (t) => <><Board t={t} b={[L("leaderboard", lb), L("forty-seven", lb), L("wallets", lb), L("forty-four", lb), L("eighty-one", lb) + 0.4, L("traded", lb)]} />
      <LogoAt slug="hyperliquid" t={t} at={0} x={500} y={230} h={52} /></> },
    // hist / may · profit history paths on "profit", ledger dots on "keeps", "May 2024" pin on "May"
    { at: hist, native: true, el: (t) => <History t={t} b={[L("profit", hist), L("keeps", hist), L("may", hist)]} /> },
    // small / vol · tiny ring struck on "small" → median ring, $20M lands on "million"
    { at: small, native: true, el: (t) => <Volume t={t} b={[L("small", small), L("median", small), L("twenty", small) - 0.1, L("million", small), L("volume", small)]} /> },
    // smart · dashboards' radar sweeps over the field, "smart money" pill
    { at: smart, native: true, el: (t) => <Smart t={t} b={[L("dashboards", smart), L("smart", smart)]} /> },
    // guess / how · the 0–100% gauge with a wandering needle and "?"; coral on "lost"
    { at: guess, native: true, el: (t) => <Guess t={t} b={[L("lost", guess)]} /> },
    // lost (flip) / tot · 67.1% coral (lands on "percent"), −$693M (starts "minus", lands "million")
    { at: lost, native: true, el: (t) => <Lost t={t} b={[L("percent", lost), L("all", lost), L("minus", lost), L("million", lost)]} /> },
    // conc / top / n443 / p74 (cash) · gold core, "top 1%", 443, the 74% arc
    { at: conc, native: true, el: (t) => <Top1 t={t} b={[L("concentrated", conc), L("top", conc), L("four", conc), L("forty-three", conc) + 0.35, c("p74") - conc, L("percent", c("p74"), conc), L("profits", conc)]} /> },
    // nick · "smart money" struck on "mostly" → "nickname"
    { at: nick, native: true, el: (t) => <Nickname t={t} b={[L("smart", nick), L("mostly", nick), L("nickname", nick)]} /> },
    // logic … behind · copy logic: most lose / few win big / find (radar locks) / get behind (mint copier)
    { at: logicAt, native: true, el: (t) => <Logic t={t} b={[L("sense", logicAt), L("most", logicAt), L("small", c("few"), logicAt), L("find", logicAt), L("behind", logicAt)]} /> },
    // easy / right · mint tick → "?"
    { at: easy, native: true, el: (t) => <EasyQ t={t} b={[L("right", easy)]} /> },
  ];
} };
