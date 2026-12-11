import React from "react";
import { Act } from "./index";
import { TICKS, wordOf } from "../data";
import { Quantizer, AttnMatrix, RadialNet, RingTimeline } from "../hooks";
import { TickLadder } from "../figs/A11";
import { CostArea } from "../figs/A01";
import { Stack } from "../figs/A07";
import { Roadmap, Promises } from "../story";
import { LogoAt } from "../media";
import { wordT } from "../figs/A12";
import { Tesseract, ReadChart, SizeSign, Exposed, Mirage } from "../figs/V6_A01";
const hp = { ticks: TICKS, wordOf };
const w = wordT("01_promise");
// 01_promise — cues: open word build scale lock money | promise p1 p1b p2 p2b p3 p3b p4 cost p4b | loop loop2 loop3 | road s1..s6
export const A01: Act = { id: "01_promise", build: (c) => { const d = (a: string, b: string) => c(b) - c(a); const PF = 1.5;
  const prom = (i: number, at: number) => ({ at, native: true, el: (t: number) => <Promises t={t} on={[0, 1, 2, 3].map((k) => (k < i ? -9 : k === i ? 0.05 : 99))} focus={i} /> });
  return [
    { at: 0, dy: 16, el: (t) => <Quantizer t={t * 1.05} {...hp} /> },
    { at: c("build"), dx: 20, el: (t) => <AttnMatrix t={t * 1.1} {...hp} /> },
    { at: c("scale"), el: (t) => <RadialNet t={t * 1.35} {...hp} /> },
    { at: c("lock"), el: (t) => <RingTimeline t={t * 1.2} beats={[w("never", c("lock")) - c("lock")]} {...hp} /> },
    { at: c("money"), native: true, el: (t) => <TickLadder t={t} b={[w("slippage", c("money")) - c("money") - 0.1, w("fees", c("money")) - c("money")]} /> },
    { at: c("promise"), native: true, el: (t) => <Tesseract t={t} bFour={w("four", c("promise")) - c("promise")} /> },
    // 1 · how a GPT reads a chart (+ openai on "GPT")
    prom(0, c("p1")),
    { at: c("p1") + PF, native: true, el: (t) => { const t0 = c("p1") + PF; return <>
      <ReadChart t={t} b={[0.9, 2.3, c("p1b") - t0 + 0.7]} />
      <LogoAt slug="openai" t={t} at={w("gpt", c("p1")) - t0} x={1700} y={150} h={64} label="GPT" />
    </>; } },
    // 2 · what it can predict / can't
    prom(1, c("p2")),
    { at: c("p2") + PF, native: true, el: (t) => <SizeSign t={t} bCant={d("p2", "p2b") - PF} /> },
    // 3 · the ten-second test
    prom(2, c("p3")),
    { at: c("p3") + PF, native: true, el: (t) => <Exposed t={t} bX={1.4} /> },
    // 4 · the price, and what the best funds do instead
    prom(3, c("p4")),
    { at: c("p4") + 1.0, native: true, el: (t) => <CostArea t={t * 1.15} b={[0.6, 99, 99]} /> },
    { at: c("p4b"), native: true, el: (t) => <Stack t={t * 1.5 + 1.4} /> },
    // open loop: a mirage edge
    { at: c("loop"), native: true, el: (t) => <Mirage t={t} b={[d("loop", "loop2") - 1.2, d("loop", "loop2"), 99]} /> },
    { at: c("loop3"), native: true, el: (t) => <Mirage t={t + d("loop", "loop3")} b={[d("loop", "loop2") - 1.2, d("loop", "loop2"), d("loop", "loop3") + 0.1]} /> },
    // roadmap intro
    { at: c("road"), native: true, el: (t) => <Roadmap t={t} step={1} beats={["s1", "s2", "s3", "s4", "s5", "s6"].map((s) => d("road", s))} /> },
  ]; } };
