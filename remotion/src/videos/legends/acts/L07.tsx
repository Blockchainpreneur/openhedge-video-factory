import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { PersonBadge, LogoAt, hasLogo } from "../../gpt2/media";
import { Svg, Pill, POS, NEG } from "../motifs";
import { Druck07, Growth07, Luck07, Peers07, Burry07, Gme07, Lazy07, Mgmt07, Hook07 } from "../figs/07";
import { SRC } from "../data";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["07_winners"].words;
// 07_winners — Druckenmiller / Singer / Wood / Burry, then the GameStop story. SFX: dru camera, y24 roll, x84/x36 lines, luck, sin, woo, rem, bur big_reveal,
// y29, x106 cash, one200, gme, buy pop, sell, late clock, red riser, s4594 cash, x99 big, lazy, hook.
const ID = "07_winners";
export const L07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: string) => wt(w, c(after ?? from)) - c(from);
  const dru: [number, number, number] = [R("copying", "dru", "y24"), R("twenty-four", "dru", "y24"), R("percent", "dru", "y24")]; // 1.72 3.21 3.96
  const g84: [number, number, number, number] = [R("eight", "x84"), R("four", "x84"), R("three", "x84", "x36"), R("six.", "x84", "x36")]; // 0 .53 2.77 3.44
  const lk = { one: R("one", "luck"), coin: [c("notcoin") - c("luck"), R("not", "luck", "notcoin") + 0.1, R("coin", "luck", "notcoin")] as [number, number, number] }; // 1.57 | 4.19 5.11 5.50
  const pe: [number, number, number] = [R("twenty", "sin"), R("nineteen", "sin", "woo"), c("rem") - c("sin")]; // 1.64 3.59 4.79
  const bu: [number, number, number] = [R("best", "bur"), c("y29") - c("bur"), R("percent", "bur", "y29")]; // .38 2.99 3.89
  const g106: [number, number, number, number] = [R("ten", "x106"), R("six", "x106"), R("three", "x106", "x31"), R("one", "x106", "x31")]; // 0 .68 2.43 2.92
  const o2 = { one: R("one", "one200"), hund: R("hundred", "one200") }; // 0 1.57
  const G = c("gme"); const g = (w: string, cue: string) => wt(w, c(cue)) - G;
  const gb: Record<string, number> = { own: c("own") - G, value: g("value", "own"), aug: c("aug") - G, august: g("august", "aug"), shows: g("shows", "aug"), buy: c("buy") - G, buys: g("buys", "buy"),
    four: g("four", "buy"), sell: c("sell") - G, sells: g("sells", "sell"), late: c("late") - G, feb: g("february", "late"), jan: c("jan") - G, january: g("january", "jan"), holding: g("holding", "jan"),
    red: c("red") - G, moon: g("moon", "red"), s4594: c("s4594") - G, sold: g("sells", "s4594"), ff: g("forty-five", "s4594"), x99: c("x99") - G, money: g("money", "x99") };
  const lz: [number, number, number, number, number] = [R("research", "lazy"), R("early", "lazy"), R("copier", "lazy"), R("nothing", "lazy"), R("squeeze", "lazy")];
  const mg: [number, number] = [R("less", "mgmt"), R("management", "mgmt")];
  const hk: [number, number, number] = [R("copy", "hook"), R("winners", "hook"), R("right", "hook")];
  const badge = (slug: string, name: string, at = 0) => (t: number) => <PersonBadge slug={slug} name={name} t={t} at={at} x={400} y={400} r={150} />;
  return [
    // dru · CAMERA: field + Druckenmiller badge linked to his node; y24 · ROLL: 24% counts from "copying", lands on "twenty-four"
    { at: 0, native: true, el: (t) => <><Druck07 t={t} b={dru} />{badge("stanley-druckenmiller", "Stanley Druckenmiller")(t)}</> },
    // x84 / x36 · LINES: copy line → 8.4× (lands "four"), the index → 3.6× (lands "six")
    { at: c("x84"), native: true, el: (t) => <><Growth07 t={t} hero={SRC.druckX} idx={SRC.druckSpxX} b={g84} tag="Druckenmiller copy" />
      <PersonBadge slug="stanley-druckenmiller" name="Druckenmiller" t={t} at={0} x={250} y={230} r={80} /></> },
    // luck · 200 random copies; 2 light mint (1%) on "one"; notcoin: coin lands on "not", mint strike on "coin"
    { at: c("luck"), native: true, el: (t) => <Luck07 t={t} lit={[47, 132]} litC={POS} bLit={lk.one} hero={`${SRC.druckLuck}%`} bHero={lk.one} sub="did as well" who="Druckenmiller" carry={[`${SRC.druckX}×`, `${SRC.druckSpxX}×`]} coin={lk.coin} /> },
    // sin / woo / rem · Singer 20.2% on "twenty", Wood 19.2% on "nineteen", gold "remember" ring on rem
    { at: c("sin"), native: true, el: (t) => <><Peers07 t={t} b={pe} /><LogoAt slug="ark-invest" t={t} at={pe[1]} x={240} y={170} h={56} /></> },
    // bur · BIG REVEAL: Burry lit + rings; "best of 25" on "best"; y29: 29% lands on "percent"
    { at: c("bur"), native: true, el: (t) => <><Burry07 t={t} b={bu} />{badge("michael-burry", "Michael Burry")(t)}</> },
    // x106 / x31 · CASH: 10.6× (lands "six"), market 3.1× (lands "one")
    { at: c("x106"), native: true, el: (t) => <><Growth07 t={t} hero={SRC.burryX} idx={SRC.burrySpxX} b={g106} tag="Burry copy" />
      <PersonBadge slug="michael-burry" name="Burry" t={t} at={0} x={250} y={230} r={80} /></> },
    // one200 · 1 coral dot (beat him) on "one"; "1 in 200" on "hundred"
    { at: c("one200"), native: true, el: (t) => <Luck07 t={t} lit={[113]} litC={NEG} bLit={o2.one} hero={SRC.burryLuck} bHero={o2.hund} sub="beat him" who="Burry" carry={[`${SRC.burryX}×`, `${SRC.burrySpxX}×`]} /> },
    // gme → x99 · one chart: GameStop logo; own band; Aug 2020 13F receipt; BUY pop $4.63; SELL Q4 band; LATE clock → Feb 2021; Jan; RED spike; $45.94 CASH; 9.9× BIG
    { at: G, native: true, el: (t) => <><Gme07 t={t} b={gb} />
      <LogoAt slug="gamestop" t={t} at={0.1} x={300} y={110} h={56} />
      {!hasLogo("gamestop") && <Svg><Pill x={300} y={110} s="GME" size={36} /></Svg>}
      <PersonBadge slug="michael-burry" name="Burry" t={t} at={gb.own} x={560} y={110} r={55} /></> },
    // lazy · Burry research → sold early; copier asleep → 9.9× on "squeeze"
    { at: c("lazy"), native: true, el: (t) => <Lazy07 t={t} b={lz} /> },
    // mgmt · work drains, reward fills; gold 2% management ring on "management"
    { at: c("mgmt"), native: true, el: (t) => <Mgmt07 t={t} b={mg} /> },
    // hook · 4 beaters → one point on "copy"; pill on "winners"; "?" on "right"
    { at: c("hook"), native: true, el: (t) => <Hook07 t={t} b={hk} /> },
  ];
} };
