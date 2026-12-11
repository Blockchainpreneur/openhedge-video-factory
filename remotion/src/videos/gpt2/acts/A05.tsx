import React from "react";
import { Act } from "./index";
import { Genius, Perplexity, Career, Symptom, Bisect, TwoLattices, Hyperbola, Moire, Calendar, Gone, CSCV, MaxOfN } from "../figs/A04";
import { LeakV6, RuleStamp } from "../figs/V6_A05";
import { PersonHero } from "../media";
// 05_bug — cues: v1 euro base career symptom sym2 bug pct pct2 hundred h120 drift land calendar leak date ticksfix gone lopez pbo many lucky rule rule1
// word anchors (cues.json words): "dropped" 4.67, "confession" 53.65, "discovery" 54.65
export const A05: Act = { id: "05_bug", build: (c) => { const n = (k: string) => ({ native: true as const, at: c(k) }); const d = (a: string, b: string) => c(b) - c(a); return [
  { ...n("v1"), el: (t: number) => <Genius t={t} /> },
  { ...n("euro"), el: (t: number) => <Perplexity t={t} b={[4.67 - c("euro"), d("euro", "base")]} /> },
  { ...n("career"), el: (t: number) => <Career t={t} /> },
  { ...n("symptom"), el: (t: number) => <Symptom t={t} b={d("symptom", "sym2")} /> },
  { ...n("bug"), el: (t: number) => <Bisect t={t} /> },
  { ...n("pct"), el: (t: number) => <TwoLattices t={t} b={d("pct", "pct2")} /> },
  { ...n("hundred"), el: (t: number) => <Hyperbola t={t} b={d("hundred", "h120") + 1.5} /> },
  { ...n("drift"), el: (t: number) => <Moire t={t} b={d("drift", "land")} /> },
  { ...n("calendar"), el: (t: number) => <Calendar t={t} /> },
  { ...n("leak"), el: (t: number) => <LeakV6 t={t} b={d("leak", "date")} /> },
  { ...n("ticksfix"), el: (t: number) => <Gone t={t} b={d("ticksfix", "gone")} /> },
  { ...n("lopez"), el: (t: number) => <PersonHero t={t} slug="marcos-lopez-de-prado" name="Marcos López de Prado" role="Machine learning · AQR" logo="aqr-capital" side="left" /> },
  { ...n("pbo"), el: (t: number) => <CSCV t={t} b={1.0} /> },
  { ...n("many"), el: (t: number) => <MaxOfN t={t} b={d("many", "lucky") + 0.9} /> },
  { ...n("rule"), el: (t: number) => <RuleStamp t={t} b={[d("rule", "rule1"), 53.65 - c("rule"), 54.65 - c("rule")]} /> },
]; } };
