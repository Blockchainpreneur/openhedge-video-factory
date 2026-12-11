import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { TierStack, QMark } from "../story";
import { Svg } from "../motifs";
import { Rings } from "../../orb2/figs/01";
import { LogoAt } from "../../gpt2/media";
import { Opp02, Picks, DieSub, Lat362, Four, Universe, Candles, Span, IntoTiers, UpArrow } from "../figs/02";
import { GOLD } from "../motifs";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["02_setup"].words;
// 02_setup — cues rnd nod shows twin same vol time hold knows pick dice n362 fam set rsi boll gold sup stocks cand yrs bank dead tier f c b a s from sq.
// SFX: dice (dice, the die slams on the cue), tier (whoosh, the dots swirl on the cue).
const ID = "02_setup";
export const T02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const at = (w: string, from: string, base: number) => wt(w, c(from)) - base;
  const knows = c("knows"), dice = c("dice"), n362 = c("n362"), rsi = c("rsi"), stocks = c("stocks"), cand = c("cand"), yrs = c("yrs"), bank = c("bank"), tier = c("tier"), f = c("f");
  return [
    // rnd → hold · the random twin and its rules (one figure: the ring keeps turning)
    { at: 0, native: true, el: (t) => <Opp02 t={t} bTwin={at("random", "rnd", 0)} bNo={[at("course", "nod", 0), at("discord", "nod", 0), at("opinion", "nod", 0)]} bShows={at("shows", "shows", 0)}
        bAny={at("any", "twin", 0)} bStock={at("stock", "twin", 0)} bDay={at("day", "same", 0)} bVol={at("volatile", "vol", 0)} bTime={at("time", "time", 0)} bHold={at("held", "hold", 0)} bWeeks={at("two", "hold", 0)} /> },
    // knows → pick · picked vs not picked (">" on "beat", "?" on "pick.")
    { at: knows, native: true, el: (t) => <Picks t={t} bInd={at("indicator", "knows", knows)} bPicks={at("picks", "pick", knows)} bBeat={at("beat", "pick", knows)} bNot={at("didnt", "pick", knows)} bQ={at("pick.", "pick", knows) + 0.1} /> },
    // dice · DICE SFX: the die slams on the cue; rings on "don't"; roll on "die"; the $/mo orbit on "subscription"
    { at: dice, native: true, el: (t) => <DieSub t={t} bDont={at("dont", "dice", dice)} bDie={at("die", "dice", dice)} bSub={at("subscription", "dice", dice)} /> },
    // n362 → set · 362 lands on "sixty-two", 32 families on "thirty-two", settings markers on "settings", lock on "actually"
    { at: n362, native: true, el: (t) => <Lat362 t={t} bLand={at("sixty-two", "n362", n362) + 0.45} bFam={at("from", "fam", n362)} bFamLand={at("thirty-two", "fam", n362) + 0.5}
        bSet={at("settings", "set", n362)} bUse={at("actually", "set", n362)} /> },
    // rsi → sup · RSI, Bollinger Bands, golden cross (mint flash), Supertrend
    { at: rsi, native: true, el: (t) => <Four t={t} b={[0, at("bollinger", "boll", rsi), at("golden", "gold", rsi), at("supertrend", "sup", rsi)]} /> },
    // stocks · 17,768 lands after "sixty-eight"; Nasdaq logo on "US"
    { at: stocks, native: true, el: (t) => { const us = at("us", "stocks", stocks); return <><Universe t={t} bLand={at("sixty-eight", "stocks", stocks) + 0.45} bUS={us} />
        <LogoAt slug="nasdaq" t={t} at={us} x={1600} y={140} h={56} /></>; } },
    // cand · 12,000,000 lands on "million"; candles brighten on "daily"
    { at: cand, native: true, el: (t) => <Candles t={t} bLand={at("million", "cand", cand) + 0.3} bDaily={at("daily", "cand", cand)} /> },
    // yrs · May 2018 → Oct 2026
    { at: yrs, native: true, el: (t) => <Span t={t} bMay={at("may", "yrs", yrs)} bOct={at("october", "yrs", yrs)} bEnd={at("twenty-six", "yrs", yrs)} /> },
    // bank → dead · bankrupt dots fall off on "bankrupt", are gathered and kept on "dead", gold on "honest"
    { at: bank, native: true, el: (t) => <Universe t={t} bLand={0} bUS={99} fill fall={at("bankrupt", "bank", bank)} keep={at("dead", "dead", bank)} honest={at("honest", "dead", bank)} /> },
    // tier · WHOOSH: the 362 swirl, converge on "all", drop into rows on "tier"
    { at: tier, native: true, el: (t) => <IntoTiers t={t} bAll={at("all", "tier", tier)} bList={at("tier", "tier", tier)} /> },
    // f → sq · TierStack intro on F C B A S; bottom-up arrow on "from"; "?" in the empty S row on "One", gold rings on "surprise"
    { at: f, native: true, el: (t) => { const sq = c("sq") - f, sur = at("surprise", "sq", f);
        return <><TierStack t={t} beats={[0, c("c") - f, c("b") - f, c("a") - f, c("s") - f]} />
          <Svg><UpArrow t={t} at={c("from") - f} />{t > sq && <QMark t={t} at={sq} x={1060} y={250} size={70} fs={false} />}<Rings x={1060} y={250} t={t} at={sur} c={GOLD} R={300} n={3} /></Svg></>; } },
  ];
} };
