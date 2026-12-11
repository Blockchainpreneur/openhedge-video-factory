import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { LogoAt } from "../../gpt2/media";
import { ManiaWindow, PulseRing, CashStair, NoView, Kernel90, ManiaLev, StayLong, RiskPremium, CarryPaper, CarrySmall, CarryRadar } from "../figs/08";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["08_mania"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 08_mania — cues: peak window paid neg short got weeks view annual mania dog stay insurance aqr every pays crypto
export const C08: Act = { id: "08_mania", build: (c) => {
  const rel = (from: string, w: string) => wt(w, c(from)) - c(from);
  const aqr = rel("aqr", "aqr"), uc = rel("aqr", "university");
  return [
    { at: 0, native: true, el: (t) => <ManiaWindow t={t} win={c("window")} /> },
    { at: c("paid"), native: true, el: (t) => <PulseRing t={t} neg={c("neg") - c("paid")} /> },
    { at: c("short"), native: true, el: (t) => <CashStair t={t} got={c("got") - c("short")} end={rel("short", "cents")} /> },
    { at: c("weeks"), native: true, el: (t) => <NoView t={t} view={c("view") - c("weeks")} /> },
    { at: c("annual"), native: true, el: (t) => <Kernel90 t={t} peak={rel("annual", "seventy-seven")} /> },
    { at: c("mania"), native: true, el: (t) => <ManiaLev t={t} borrow={rel("mania", "borrowing")} dog={rel("mania", "dog")} /> },
    { at: c("stay"), native: true, el: (t) => <StayLong t={t} /> },
    { at: c("insurance"), native: true, el: (t) => <RiskPremium t={t} risk={rel("insurance", "risk")} prem={rel("insurance", "premium") + 0.2} /> },
    { at: c("aqr"), native: true, el: (t) => <><CarryPaper t={t} aqr={aqr} uc={uc} carry={rel("aqr", "carry")} /><LogoAt slug="aqr-capital" t={t} at={aqr} x={420} y={470} h={84} /><LogoAt slug="university-of-chicago" t={t} at={uc} x={1500} y={470} h={84} /></> },
    { at: c("every"), native: true, el: (t) => <CarrySmall t={t} beats={["currencies", "bonds", "commodities", "stock"].map((w) => rel("every", w))} /> },
    { at: c("pays"), native: true, el: (t) => <><CarryRadar t={t} paid={rel("pays", "paid")} crypto={c("crypto") - c("pays")} /><LogoAt slug="bitcoin" t={t} at={c("crypto") - c("pays") + 0.3} x={1640} y={490} h={84} /></> },
  ];
} };
