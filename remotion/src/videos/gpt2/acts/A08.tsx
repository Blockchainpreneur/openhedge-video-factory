import React from "react";
import { Act } from "./index";
import CUES from "../cues.json";
import { PieCut, SignAbs, CorrCloud, OneZero, Markets8, NumLine, ZeroRing, LLNFunnel, GrinoldLattice, Separate, CostLaw } from "../figs/A08";
import { LLN } from "../figs/A06";
import { CoinV6 } from "../figs/V6_A08";
import { PersonHero, PersonBadge, LogoAt } from "../media";
import { rp } from "../hooks";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["08_direction"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 08_direction — cues: two which way far money corr one zero eight range plus nothing clue grinold law sqrt renlogic fifty right millions but costs keep
export const A08: Act = { id: "08_direction", build: (c) => {
  const e = c("eight"); const mk = [wt("nasdaq", e), wt("p,", e), wt("dow", e), wt("russell", e), wt("oil", e), wt("gold", e), wt("euro", e), wt("yen", e)];
  const f = c("fifty"); const num = wt("fifty", c("right")) - f; const zoom = wt("percent", c("right")) - f;
  return [
    { at: 0, native: true, el: (t) => <PieCut t={t} /> },
    { at: c("which"), native: true, el: (t) => <SignAbs t={t} beats={[c("way") - c("which"), c("far") - c("which"), c("money") - c("which")]} /> },
    { at: c("corr"), native: true, el: (t) => <CorrCloud t={t} /> },
    { at: c("one"), native: true, el: (t) => <OneZero t={t} beats={[c("zero") - c("one")]} /> },
    { at: c("eight"), native: true, el: (t) => <Markets8 t={t} beats={mk.map((x) => x - e)} /> },
    { at: c("range"), native: true, el: (t) => <NumLine t={t} beats={[c("plus") - c("range")]} /> },
    { at: c("nothing"), native: true, el: (t) => <ZeroRing t={t} beats={[c("clue") - c("nothing")]} /> },
    { at: c("grinold"), native: true, el: (t) => <LLNFunnel t={t} /> },
    { at: c("law"), native: true, el: (t) => <PersonHero t={t} slug="richard-grinold" name="Richard Grinold" role="Fundamental law · IR = IC · √N" side="left" /> },
    { at: c("sqrt"), native: true, el: (t) => <GrinoldLattice t={t} /> },
    { at: c("renlogic"), native: true, el: (t) => <><Separate t={t} beats={[0.9]} /><LogoAt slug="renaissance-technologies" t={t} at={0.4} x={330} y={170} h={64} /></> },
    { at: f, native: true, el: (t) => <><CoinV6 t={t} b={[num, zoom]} />
      <div style={{ position: "absolute", inset: 0, opacity: 1 - rp(t, num - 0.45, 0.4) }}><PersonBadge slug="gregory-zuckerman" name="Greg Zuckerman" role="author" t={t} at={0.9} x={1400} y={330} r={120} /></div></> },
    { at: c("millions") - 0.55, native: true, el: (t) => <LLN t={t} b={[0.85]} /> },
    { at: c("but"), native: true, el: (t) => <CostLaw t={t} beats={[c("costs") - c("but"), wt("survive", c("costs")) - c("but")]} /> },
  ];
} };
