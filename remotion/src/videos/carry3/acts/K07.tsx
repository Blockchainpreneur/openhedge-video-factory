import React from "react";
import type { Act } from "./index";
import { mkWt } from "./wt";
import { Roadmap } from "../story";
import { TBillSpiral, ETFWrap, FundsBuy, TwoBuildings } from "../../carry2/figs/08";
import { Percolate, EthenaStack, CrowdWell, NextMove, FundsRing, ConvexRails, PlugAgent } from "../../carry2/figs/09";
import { ThirdAxis } from "../../carry2/figs/07";
import { Hero, Strike, Svg } from "../../carry2/figs/05";
import { LogoAt } from "../../gpt2/media";
import { Ledger, CashScale, GovPaper, Backwards, RentFalls, Negotiate } from "../figs/07";

const wt = mkWt("07_cash");
// 07_cash — cues: step tbill zero y2324 y22 y25 y26 humble backwards secret etf cme ethena landlords moves next agent reads asym plug risk
// Strong hits: y22 (the 2022 stamp, cue + 0.3), plug (the plug clicks, cue + 0.5).
export const K07: Act = { id: "07_cash", build: (c) => {
  const R = (w: string, cue: string, from = cue) => wt(w, c(cue)) - c(from);
  const short = wt("short", c("cme")); const Rs = (w: string) => wt(w, short) - short;
  const fnd = wt("founded", c("agent")); const Rf = (w: string) => wt(w, c("reads")) - fnd;
  const six = [0, 1, 2, 3, 4, 5];
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={5} /> },
    // T-bills pay you for sitting still
    { at: c("tbill"), native: true, el: (t) => <TBillSpiral t={t} b={[0.6, 1.6]} /> },
    // 2020 / 2021: almost zero; the boring trade crushed them
    { at: c("zero"), native: true, el: (t) => <Ledger t={t} idx={[0, 1]} k={16} bill={[R("twenty", "zero"), R("twenty-one", "zero")]} trade={[R("boring", "zero") - 0.3, R("boring", "zero") - 0.2]} zero={R("zero", "zero") - 0.3} crush={R("crushed", "zero")} /> },
    // 2023 / 2024: it still won
    { at: c("y2324"), native: true, el: (t) => <Ledger t={t} idx={[3, 4]} k={45} bill={[R("twenty-three", "y2324"), R("twenty-four", "y2324")]} trade={[R("twenty-three", "y2324") + 0.2, R("twenty-four", "y2324") + 0.2]} won={R("won", "y2324") - 0.2} /> },
    // 2022: 1.2 vs 2.0 — cash wins (strong hit)
    { at: c("y22"), native: true, el: (t) => <CashScale t={t} year="2022" a={1.2} bv={2.0} hit={0.3} b={[R("one", "y22"), R("against", "y22"), R("two", "y22", "y22") + 0.0]} /> },
    // 2025: 3.4 vs 4.1
    { at: c("y25"), native: true, el: (t) => <CashScale t={t} year="2025" a={3.4} bv={4.1} b={[R("three", "y25"), R("against", "y25"), R("four", "y25")]} /> },
    // 2026 so far: 1.2 while T-bills pay about 3.7 — the whole ledger, the losing years framed
    { at: c("y26"), native: true, el: (t) => <Ledger t={t} idx={[...six, 6]} k={16} bill={[...six.map((i) => 0.1 + i * 0.08), R("while", "y26")]} trade={[...six.map((i) => 0.2 + i * 0.08), R("one", "y26")]} lose={R("three", "y26")} /> },
    // out-earned by a piece of government paper. Humbling.
    { at: c("humble"), native: true, el: (t) => <GovPaper t={t} b={[R("engineering", "humble"), R("out-earned", "humble"), R("paper", "humble"), R("nothing", "humble"), R("humbling", "humble")]} /> },
    // 26 % of Bitcoin's payments ran backwards
    { at: c("backwards"), native: true, el: (t) => <Backwards t={t} b={[R("twenty-six", "backwards"), R("backwards", "backwards"), R("shorts", "backwards")]} /> },
    // why is the rent falling? → it isn't a secret anymore
    { at: c("secret"), native: true, el: (t) => <RentFalls t={t} /> },
    { at: wt("because", c("secret")), native: true, el: (t) => <Percolate t={t} b={[wt("secret", c("secret") + 1) - wt("because", c("secret"))]} /> },
    // Jan 2024: US spot Bitcoin ETFs
    { at: c("etf"), native: true, el: (t) => <><ETFWrap t={t} b={[1.0, R("etfs", "etf"), R("launched", "etf")]} /><LogoAt slug="blackrock" t={t} at={R("etfs", "etf")} x={1560} y={240} h={44} /></> },
    // funds buy the ETF…
    { at: c("cme"), native: true, el: (t) => <FundsBuy t={t} b={[0.3]} /> },
    // …and short the CME future: same geometry, nicer building
    { at: short, native: true, el: (t) => <><TwoBuildings t={t} b={[99, Rs("nicer")]} /><LogoAt slug="cme-group" t={t} at={Rs("cme")} x={1640} y={70} h={40} /></> },
    // Ethena
    { at: c("ethena"), native: true, el: (t) => <EthenaStack t={t} b={[R("ethena", "ethena"), R("built", "ethena")]} /> },
    // when everybody wants to be the landlord, the tenants get to negotiate
    { at: c("landlords"), native: true, el: (t) => <Negotiate t={t} b={[R("everybody", "landlords"), R("landlord", "landlords"), R("tenants", "landlords"), R("negotiate", "landlords")]} /> },
    // MID CTA — the crowd piles into one trade → the edge goes to 0
    { at: c("moves"), native: true, el: (t) => <CrowdWell t={t} b={[2.6]} /> },
    // knowing where they move next → the agent at OpenHedge
    { at: c("next"), native: true, el: (t) => <NextMove t={t} b={[R("agent", "agent", "next"), R("openhedge", "agent", "next")]} /> },
    // it reads the top 100 hedge funds, filters out the noise
    { at: fnd, native: true, el: (t) => <FundsRing t={t} b={[Rf("reads"), wt("filters", c("reads")) - fnd, wt("noise", c("reads")) - fnd]} /> },
    // the most asymmetric positions, with hard rules
    { at: c("asym"), native: true, el: (t) => <ConvexRails t={t} b={[R("asymmetric", "asym"), R("hard", "asym")]} /> },
    // you don't code anything: the plug clicks (strong hit on the cue)
    { at: c("plug"), native: true, el: (t) => <><PlugAgent t={t} at={0} /><Svg><g opacity={1 - Math.max(0, Math.min(1, (t - 1.6) / 0.4))}><Hero x={300} y={300} s="</>" size={120} c="#fff" /><Strike t={t} at={R("code", "plug")} x={300} y={258} s={90} /></g></Svg></> },
    // the hook: one risk none of my numbers can see
    { at: c("risk"), native: true, el: (t) => <ThirdAxis t={t} b={[0.2, R("numbers", "risk") - 0.7]} /> },
  ];
} };
