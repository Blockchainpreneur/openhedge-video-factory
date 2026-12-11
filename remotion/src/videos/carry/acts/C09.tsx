import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap } from "../story";
import { LogoAt } from "../../gpt2/media";
import { Hero, L } from "../../gpt2/figs/A08";
import { rp } from "../../gpt2/hooks";
import { C } from "../../../style/tokens";
import { SignVsExcess, TBillStill, PairsZoom, PairChart, Dumbbell, YTDRace, RentFalling, EthenaDollar, SupplyShift, Queue, OHCrowd, OHAgent } from "../figs/09";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["09_cash"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 09_cash — cues: step cut positive nothing interest y2021 won y2324 y22 lost22 y25 lost25 y26 tb26 score two now why secret funds ethena crowd falls still queue oh agent top filter asym
export const C09: Act = { id: "09_cash", build: (c) => {
  const rel = (from: string, w: string, after?: string) => wt(w, c(after ?? from)) - c(from);
  const d = (from: string, to: string) => c(to) - c(from);
  const ALL = [-1, -1, -1, -1, -1, -1, -1];
  const two = d("score", "two"), now = d("score", "now");
  const eth = rel("ethena", "ethena");
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={6} /> },
    { at: c("cut"), native: true, el: (t) => <SignVsExcess t={t} cut={rel("cut", "cut")} pos={d("cut", "positive")} floor={rel("cut", "nothing", "positive")} /> },
    { at: c("nothing"), native: true, el: (t) => <><TBillStill t={t} interest={rel("nothing", "interest")} /><LogoAt slug="us-treasury" t={t} at={rel("nothing", "treasury")} x={400} y={215} h={84} /></> },
    { at: c("y2021"), native: true, el: (t) => <PairsZoom t={t} tb={rel("y2021", "t-bills")} zero={rel("y2021", "zero")} won={d("y2021", "won")} v1={rel("y2021", "seventeen", "won")} v2={rel("y2021", "twenty-nine", "won")} /> },
    { at: c("y2324"), native: true, el: (t) => { const bt = rel("y2324", "beat"); return <PairChart t={t} show={[-1, -1, 99, 0.3, 1.3, 99, 99]} mark={[-1, -1, 99, bt, bt + 0.15, 99, 99]} hl={[{ s: 3, at: 0.2, col: "#fff" }, { s: 4, at: 1.2, col: "#fff" }]} />; } },
    { at: c("y22"), native: true, el: (t) => { const tr22 = rel("y22", "one", "lost22"); return <Dumbbell t={t} b={[rel("y22", "t-bills"), tr22, tr22 + 0.6, d("y22", "y25"), rel("y22", "four", "y25"), rel("y22", "three", "lost25"), rel("y22", "three", "lost25") + 0.6]} />; } },
    { at: c("y26"), native: true, el: (t) => <YTDRace t={t} tb={d("y26", "tb26")} /> },
    { at: c("score"), native: true, el: (t) => <PairChart t={t} show={ALL} mark={ALL} hl={[{ s: 2, at: two, col: "#FF9B8F" }, { s: 5, at: two + 0.15, col: "#FF9B8F" }, { s: 6, at: now, col: "#fff" }]}>
        <g opacity={rp(t, 0.2, 0.5)}><Hero x={1180} y={320} s="4 / 6" size={150} a="start" /><L x={1186} y={366} s="full years" a="start" size={30} c={C.text2} /></g>
      </PairChart> },
    { at: c("why"), native: true, el: (t) => <RentFalling t={t} secret={d("why", "secret")} funds={d("why", "funds")} /> },
    { at: c("ethena"), native: true, el: (t) => <><EthenaDollar t={t} eth={eth} /><LogoAt slug="ethena" t={t} at={eth} x={1640} y={330} h={90} /></> },
    { at: c("crowd"), native: true, el: (t) => { const sh = rel("crowd", "landlord"); return <><SupplyShift t={t} shift={sh} falls={rel("crowd", "rent", "falls")} still={d("crowd", "still")} paying={rel("crowd", "paying")} /><LogoAt slug="ethena" t={t} at={sh + 0.8} x={1720} y={300} h={64} /></>; } },
    { at: c("queue"), native: true, el: (t) => <Queue t={t} ll={rel("queue", "landlords")} collect={rel("queue", "collect")} /> },
    { at: c("oh"), native: true, el: (t) => <><OHCrowd t={t} crowd={rel("oh", "crowding")} edge={rel("oh", "edge")} agent={rel("oh", "agent")} /><LogoAt slug="openhedge" t={t} at={rel("oh", "openhedge")} x={1380} y={640} h={44} /></> },
    { at: c("top"), native: true, el: (t) => <><OHAgent t={t} funds={rel("top", "funds")} filt={d("top", "filter")} noise={rel("top", "noise")} asym={d("top", "asym")} hard={rel("top", "hard")} /><LogoAt slug="openhedge" t={t} at={-1} x={1700} y={850} h={40} /></> },
  ];
} };
