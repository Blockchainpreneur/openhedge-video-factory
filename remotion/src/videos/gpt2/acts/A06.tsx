import React from "react";
import { Act } from "./index";
import { Roadmap } from "../story";
import { LogoAt } from "../media";
import { FourSquares, Knobs, SizeTiny, SizeSmall, SizeMedium, SizeLarge, Pack190, LogRuler, IsoFLOP, Frontier, TokenPlane, OptBars, DataGap, CountTable, HistReplay } from "../figs/A05";
import { Yardstick } from "../figs/V6_A06";
// 06_train — cues: step four params tiny t2 small s2 medium m2 large l2 x190 gpt3 chin deep per six opt need eighty hold judge count tod wild hist lines
export const A06: Act = { id: "06_train", build: (c) => { const d = (a: string, b: string) => c(b) - c(a); return [
  { at: 0, native: true, el: (t) => <Roadmap t={t} step={4} /> },
  { at: c("four"), native: true, el: (t) => <FourSquares t={t} b={[0.5]} /> },
  { at: c("params"), native: true, el: (t) => <Knobs t={t} /> },
  { at: c("tiny"), native: true, el: (t) => <SizeTiny t={t} b={[d("tiny", "t2")]} /> },
  { at: c("small"), native: true, el: (t) => <SizeSmall t={t} b={[d("small", "s2")]} /> },
  { at: c("medium"), native: true, el: (t) => <SizeMedium t={t} b={[d("medium", "m2")]} /> },
  { at: c("large"), native: true, el: (t) => <SizeLarge t={t} b={[d("large", "l2")]} /> },
  { at: c("x190"), native: true, el: (t) => <Pack190 t={t} /> },
  { at: c("gpt3"), native: true, el: (t) => <><LogRuler t={t} /><LogoAt slug="openai" t={t} at={2.2} x={1580} y={620} h={56} /></> },
  { at: c("chin"), native: true, el: (t) => <><IsoFLOP t={t} /><LogoAt slug="google-deepmind" t={t} at={0.1} x={1500} y={190} h={60} /></> },
  { at: c("per"), native: true, el: (t) => <Frontier t={t} /> },
  { at: c("six"), native: true, el: (t) => <TokenPlane t={t} b={[0.4]} /> },
  { at: c("opt"), native: true, el: (t) => <OptBars t={t} /> },
  { at: c("need"), native: true, el: (t) => <DataGap t={t} b={[d("need", "eighty")]} /> },
  { at: c("judge"), native: true, el: (t) => <Yardstick t={t} b={[1.9]} /> },
  { at: c("count"), native: true, el: (t) => <CountTable t={t} b={[d("count", "tod"), d("count", "wild")]} /> },
  { at: c("hist"), native: true, el: (t) => <HistReplay t={t} /> },
]; } };
