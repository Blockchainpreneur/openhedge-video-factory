import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap } from "../story";
import { LogoAt, PersonBadge } from "../../gpt2/media";
import { Graveyard, SearchLattice, CoinFlip, BrazilWaffle, WageTail, TaiwanYears, GuruStar, FakeShot, DemoMillions, Students, Truncated, GreekWall, RealFund, Vault, ThreeIcons } from "../figs/02";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["02_problem"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 02_problem — cues: step comment fails millions tf coin science brazil lost wage taiwan guru price edge proof inspect demo survivor bias grave quant greek real medal course honest rules check
export const C02: Act = { id: "02_problem", build: (c) => {
  const r = (from: string, ...at: number[]) => at.map((x) => x - c(from));
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={1} /> },
    { at: c("comment"), native: true, el: (t) => <Graveyard t={t} b={r("comment", wt("fails", c("fails")), wt("works", c("fails"))) as [number, number]} /> },
    { at: c("millions"), native: true, el: (t) => <SearchLattice t={t} b={r("millions", c("tf"), wt("asset", c("tf"))) as [number, number]} /> },
    { at: c("coin"), native: true, el: (t) => <CoinFlip t={t} b={r("coin", wt("costs", c("coin")), wt("never", c("coin")), wt("coin", c("coin") + 1), wt("worse", c("coin"))) as [number, number, number, number]} /> },
    { at: c("science"), native: true, el: (t) => <BrazilWaffle t={t} b={r("science", wt("followed", c("brazil")), wt("days", c("brazil")), c("lost")) as [number, number, number]} /> },
    { at: c("wage"), native: true, el: (t) => <WageTail t={t} b={wt("minimum", c("wage")) - c("wage")} /> },
    { at: c("taiwan"), native: true, el: (t) => <TaiwanYears t={t} b={r("taiwan", wt("fifteen", c("taiwan")), wt("fewer", c("taiwan")), wt("fees", c("taiwan"))) as [number, number, number]} /> },
    { at: c("guru"), native: true, el: (t) => <GuruStar t={t} b={r("guru", c("price"), wt("month", c("price")), c("edge") + 0.1) as [number, number, number]} /> },
    { at: c("proof"), native: true, el: (t) => <FakeShot t={t} b={r("proof", wt("right-click", c("inspect")), wt("edited", c("inspect"))) as [number, number]} /> },
    { at: c("demo"), native: true, el: (t) => <DemoMillions t={t} b={r("demo", wt("two", c("demo")), wt("pretend", c("demo"))) as [number, number]} /> },
    { at: c("survivor"), native: true, el: (t) => <Students t={t} b={r("survivor", wt("three", c("survivor")), wt("thousand", c("survivor"))) as [number, number]} /> },
    { at: c("bias"), native: true, el: (t) => <Truncated t={t} b={wt("survivorship", c("bias")) - c("bias")} /> },
    { at: c("grave"), native: true, el: (t) => <Students t={t} b={[-5, -5]} sink={wt("losers", c("grave")) - c("grave")} /> },
    { at: c("quant"), native: true, el: (t) => <GreekWall t={t} b={r("quant", c("greek"), wt("slow", c("greek")) - 0.3) as [number, number]} /> },
    { at: c("real"), native: true, el: (t) => <RealFund t={t} b={r("real", wt("phds", c("real")), wt("data", c("real")), wt("house", c("real"))) as [number, number, number]} /> },
    { at: c("medal"), native: true, el: (t) => <><Vault t={t} b={r("medal", wt("outside", c("medal")), wt("decades", c("medal")), c("course")) as [number, number, number]} />
      <LogoAt slug="renaissance-technologies" t={t} at={0.1} x={420} y={250} h={80} label="Medallion" />
      <PersonBadge slug="jim-simons" name="Jim Simons" t={t} at={0.6} x={1640} y={360} r={110} /></> },
    { at: c("honest"), native: true, el: (t) => <ThreeIcons t={t} b={r("honest", wt("rule", c("rules")), wt("fee", c("rules")), wt("bad", c("rules")), wt("check", c("check"))) as [number, number, number, number]} /> },
  ];
} };
