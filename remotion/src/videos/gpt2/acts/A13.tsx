import React from "react";
import { Act } from "./index";
import { wordT } from "../figs/A12";
import { VolClock, FeeSpiral, TenSecond, YearRings, Part2Reveal, LikeFollow, LabDAG, Outro } from "../figs/A13";
import { SocialOI, LiqMap } from "../figs/A09";
import { ReadChart } from "../figs/V6_A01";
import { MirrorFee, CostGate, FinalCTA6 } from "../figs/V6_A13";
import { Promises } from "../story";
import { LogoAt } from "../media";
const w = wordT("13_close");
const ON = [-9, -9, -9, -9];
// 13_close — cues: back d1 d1b d2 d2b d2c d3 d3b year vague edge d4 price d4b | part2 next social vol liq see like follow | lab apply plug xyz code nfa see2
export const A13: Act = { id: "13_close", build: (c) => { const d = (a: string, b: string) => c(b) - c(a);
  // promise i is ticked at its own cue; earlier ones stay ticked
  const tick = (i: number) => ({ at: c(`d${i + 1}`), native: true, el: (t: number) => <Promises t={t} on={ON} focus={i} check={[0, 1, 2, 3].map((k) => (k < i ? -9 : k === i ? 0.3 : 99))} /> });
  return [
    { at: 0, native: true, el: (t) => <Promises t={t} on={[0.1, 0.3, 0.5, 0.7]} /> },
    tick(0),
    { at: c("d1b"), native: true, el: (t) => <ReadChart t={t} b={[0.15, w("probabilities", c("d1b")) - c("d1b") - 0.6, 99]} /> },
    tick(1),
    { at: c("d2b"), native: true, el: (t) => <VolClock t={t} bD={d("d2b", "d2c")} /> },
    tick(2),
    { at: c("d3b"), native: true, el: (t) => { const k = 1.4; return <TenSecond t={t * k} bQ={(w("question", c("d3b")) - c("d3b")) * k} />; } },
    { at: c("year"), native: true, el: (t) => <YearRings t={t} bV={d("year", "vague")} bE={d("year", "edge")} /> },
    tick(3),
    { at: c("price"), native: true, el: (t) => <FeeSpiral t={t} bF={w("fees", c("price")) - c("price")} /> },
    { at: c("d4b"), native: true, el: (t) => <MirrorFee t={t} bR={w("dont", c("d4b")) - c("d4b")} /> },
    // part 2
    { at: c("part2"), native: true, el: (t) => <Part2Reveal t={t} bN={d("part2", "next")} b10={w("ten", c("next")) - c("part2")} /> },
    { at: c("social"), native: true, el: (t) => <SocialOI t={t} beats={[d("social", "vol")]} /> },
    { at: c("liq"), native: true, el: (t) => <LiqMap t={t * 1.2} beats={[(w("more", c("liq")) - c("liq")) * 1.2]} /> },
    { at: c("see"), native: true, el: (t) => <CostGate t={t * 1.35} /> },
    { at: c("like"), native: true, el: (t) => <LikeFollow t={t} bL={0.95} bF={1.35} /> },
    // CTA
    { at: c("lab"), native: true, el: (t) => { const bA = w("openhedge", c("apply")) - c("lab"); return <>
      <LabDAG t={t} bC={w("code", c("lab")) - c("lab")} bA={bA} />
      <LogoAt slug="openhedge" t={t} at={bA} x={1540} y={110} h={60} />
    </>; } },
    { at: c("plug"), native: true, el: (t) => { const bX = d("plug", "xyz"); return <>
      <FinalCTA6 t={t} bX={bX} bC={d("plug", "code")} />
      <LogoAt slug="openhedge" t={t} at={bX} x={1050} y={105} h={64} />
    </>; } },
    { at: c("nfa"), native: true, el: (t) => <Outro t={t} bS={d("nfa", "see2")} /> },
  ]; } };
