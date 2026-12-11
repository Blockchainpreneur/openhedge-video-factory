import React from "react";
import { Act } from "./index";
import { Roadmap } from "../story";
import { LogoAt, PersonBadge, PersonHero } from "../media";
import { Tag } from "../hooks";
import { Spectro } from "../figs/A06";
import { ChronosFan, ScaleQuant, Hilbert, Exchanges } from "../figs/A02";
import { Attend, Softmax, Grammar, Rewind, Codebook, HiddenMarkov, Migrate, MIG_DEST, MedallionV6, FromZero, ChartSeq } from "../figs/V6_A02";
// 02_idea — cues: step gpt read guess chart nasdaq ask old ibm hmm hidden states ren brown mercer simons run medal years today amazon quant kronos klines exch mine zero see
// Word times: ChatGPT 3.04 · reads 5.31 · every 7.86 · next 8.71 · English 14.30 · Nasdaq 16.28 · ChatGPT 18.71 · nineteen-eighties 20.06 · IBM's 21.12
// statistics 24.16 · hear 29.05 · two 31.10 · Peter 32.38 · Robert 33.23 · sixty-six 40.62 · before 42.11 · Amazon's 47.84 · tokens 51.31 · Tsinghua 54.70 · twelve 56.69
export const A02: Act = { id: "02_idea", build: (c) => { const n = (at: number) => ({ native: true as const, at }); const d = (a: string, b: string) => c(b) - c(a);
  const r0 = Math.max(c("gpt"), 2.2);
  return [
    { ...n(0), el: (t: number) => <Roadmap t={t} step={1} /> },
    { ...n(r0), el: (t: number) => <><Attend t={t} b={5.10 - r0 - 0.3} /><LogoAt slug="openai" t={t} at={3.04 - r0} x={1600} y={175} h={60} /></> },
    { ...n(c("guess")), el: (t: number) => <Softmax t={t} b={[7.86 - c("guess"), 8.71 - c("guess")]} /> },
    { ...n(c("chart")), el: (t: number) => <ChartSeq t={t} b={1.85} /> },
    { ...n(c("nasdaq")), el: (t: number) => <Grammar t={t} b={[14.30 - c("nasdaq"), d("nasdaq", "ask"), 16.28 - c("nasdaq")]} /> },
    { ...n(c("old")), el: (t: number) => <><Rewind t={t} b={18.71 - c("old")} /><LogoAt slug="openai" t={t} at={18.71 - c("old")} x={1580} y={180} h={48} /></> },
    { ...n(c("ibm")), el: (t: number) => <><Spectro t={t} /><svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}><Tag x={760} y={112} s="1980s" bg="#7FD1D9" size={30} o={Math.min(1, Math.max(0, (t - (20.06 - c("ibm"))) / 0.4))} /></svg><LogoAt slug="ibm" t={t} at={21.12 - c("ibm")} x={460} y={112} h={56} /></> },
    { ...n(c("hmm")), el: (t: number) => <Codebook t={t} b={24.16 - c("hmm")} /> },
    { ...n(c("hidden")), el: (t: number) => <HiddenMarkov t={t} b={[d("hidden", "states"), 29.05 - c("hidden")]} /> },
    { ...n(c("ren")), el: (t: number) => { const bb: [number, number, number] = [31.10 - c("ren"), 32.38 - c("ren"), 33.23 - c("ren")];
      return <><Migrate t={t} b={bb} />
        <LogoAt slug="ibm" t={t} at={0.1} x={470} y={420} h={52} /><LogoAt slug="renaissance-technologies" t={t} at={0.3} x={1450} y={430} h={52} />
        <PersonBadge slug="peter-brown" name="Peter Brown" t={t} at={bb[1]} x={MIG_DEST[0][0]} y={MIG_DEST[0][1]} r={78} />
        <PersonBadge slug="robert-mercer" name="Robert Mercer" t={t} at={bb[2]} x={MIG_DEST[1][0]} y={MIG_DEST[1][1]} r={78} /></>; } },
    { ...n(c("simons")), el: (t: number) => <>
      <PersonHero slug="jim-simons" name="Jim Simons" logo="renaissance-technologies" year="1993" t={t} side="left" />
      <PersonBadge slug="peter-brown" name="Peter Brown" t={t} at={d("simons", "run")} x={1200} y={770} r={64} />
      <PersonBadge slug="robert-mercer" name="Robert Mercer" t={t} at={d("simons", "run") + 0.15} x={1450} y={770} r={64} /></> },
    { ...n(c("medal")), el: (t: number) => <><MedallionV6 t={t} b={[40.62 - c("medal"), 42.11 - c("medal"), d("medal", "years")]} /><LogoAt slug="renaissance-technologies" t={t} at={0.3} x={1560} y={200} h={50} /></> },
    { ...n(c("today")), el: (t: number) => <><ChronosFan t={t} b={2.4} /><LogoAt slug="amazon" t={t} at={47.84 - c("today")} x={1560} y={175} h={60} /></> },
    { ...n(c("quant")), el: (t: number) => <ScaleQuant t={t} b={51.31 - c("quant")} /> },
    { ...n(c("kronos")), el: (t: number) => <><Hilbert t={t} b={56.69 - c("kronos")} /><LogoAt slug="tsinghua-university" t={t} at={54.70 - c("kronos")} x={1220} y={730} h={64} /></> },
    { ...n(c("exch")), el: (t: number) => <Exchanges t={t} b={0.9} /> },
    { ...n(c("mine")), el: (t: number) => <FromZero t={t} b={[d("mine", "zero"), d("mine", "see")]} /> },
  ]; } };
