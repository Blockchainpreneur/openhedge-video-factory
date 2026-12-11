import React from "react";
import { Act } from "./index";
import CUES from "../cues.json";
import { VolBand, HMM, Cartoon, Arch, ACFBars, AIvsRule, Tally, GoldBars, GoldStacks, HalfNormal, VolTarget, Hyperbola, WhereHowMuch, ModelCore, Orbits, SocialOI, LiqMap } from "../figs/A09";
import { LikeFollow } from "../figs/A13";
import { TenXData, ShiftV6, BSFanV6, BSFanLogos, OHGrow, OHNoDir, OHRegime, OHLogo } from "../figs/V6_A09";
import { PersonHero, LogoAt } from "../media";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["09_vol"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 09_vol (v6) — cues: far cluster wild calm mandel engle nobel learned humble six four gold cb became not use ahl size grow opt price sizes vol oh founder nodir avg exits part2 feed social oi liq x10 follow
export const A09: Act = { id: "09_vol", build: (c) => {
  const b = (from: string, ...to: string[]) => to.map((x) => c(x) - c(from));
  const cotton = wt("cotton", c("mandel")) + 0.35, archAt = c("nobel"), goldStack = wt("twenty-two", c("cb")) - 0.1;
  return [
    { at: 0, native: true, el: (t) => <VolBand t={t * 1.15} /> },
    { at: c("cluster"), native: true, el: (t) => <HMM t={t} beats={b("cluster", "wild", "calm")} /> },
    { at: c("mandel"), native: true, el: (t) => <PersonHero slug="benoit-mandelbrot" name="Benoit Mandelbrot" role="cotton prices" year="1963" t={t} /> },
    { at: cotton, native: true, el: (t) => <Cartoon t={t * 1.75} /> },
    { at: c("engle"), native: true, el: (t) => <PersonHero slug="robert-engle" name="Robert Engle" role="ARCH · Nobel 2003" logo="nobel-prize" side="right" t={t} /> },
    { at: archAt, native: true, el: (t) => <Arch t={t * 2.1} beats={[(wt("nobel", archAt) - archAt) * 2.1]} /> },
    { at: c("learned"), native: true, el: (t) => <ACFBars t={t * 1.1} /> },
    { at: c("humble"), native: true, el: (t) => <AIvsRule t={t * 1.2} beats={[(wt("one-line", c("humble")) - c("humble")) * 1.2]} /> },
    { at: c("six"), native: true, el: (t) => <Tally t={t} beats={b("six", "four")} /> },
    { at: c("gold"), native: true, el: (t) => <GoldBars t={t * 1.2} /> },
    { at: goldStack, native: true, el: (t) => <GoldStacks t={t} /> },
    { at: c("became"), native: true, el: (t) => <ShiftV6 t={t} beats={b("became", "not")} /> },
    { at: c("use"), native: true, el: (t) => <HalfNormal t={t} /> },
    { at: c("ahl"), native: true, el: (t) => <><VolTarget t={t} /><LogoAt slug="man-group" t={t} at={0.2} x={760} y={160} h={64} /></> },
    { at: c("size"), native: true, el: (t) => <Hyperbola t={t} beats={[0.15, c("grow") - c("size")]} /> },
    { at: c("opt"), native: true, el: (t) => <><BSFanV6 t={t} beats={b("opt", "price")} /><BSFanLogos t={t} /></> },
    { at: c("sizes"), native: true, el: (t) => <WhereHowMuch t={t} beats={b("sizes", "vol")} /> },
    { at: c("oh"), native: true, el: (t) => <><OHGrow t={t} beats={[wt("leveraged", c("oh")) - c("oh"), wt("openhedge", c("oh")) - c("oh")]} /><OHLogo t={t} at={wt("openhedge", c("oh")) - c("oh")} /></> },
    { at: c("nodir"), native: true, el: (t) => <><OHNoDir t={t} beats={[wt("direction", c("nodir")) - c("nodir"), c("avg") - c("nodir")]} /><OHLogo t={t} at={-1} /></> },
    { at: c("exits"), native: true, el: (t) => <><OHRegime t={t} beats={[wt("volume", c("exits")) - c("exits"), wt("volatility", c("exits")) - c("exits")]} /><OHLogo t={t} at={-1} /></> },
    { at: c("part2"), native: true, el: (t) => <ModelCore t={t} beats={[wt("part", c("part2")) - c("part2")]} /> },
    { at: c("feed"), native: true, el: (t) => <Orbits t={t * 1.2} /> },
    { at: c("social"), native: true, el: (t) => <SocialOI t={t} beats={b("social", "oi")} /> },
    { at: c("liq"), native: true, el: (t) => <LiqMap t={t * 1.3} beats={[99]} /> },
    { at: c("x10"), native: true, el: (t) => <TenXData t={t * 1.3} beats={[0.6]} /> },
    { at: c("follow"), native: true, el: (t) => <LikeFollow t={t} bL={0.15} bF={wt("follow", c("follow")) - c("follow")} /> },
  ];
} };
