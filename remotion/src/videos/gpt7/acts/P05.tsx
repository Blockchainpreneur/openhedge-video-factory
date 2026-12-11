import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Roadmap5, QMark } from "../story";
import { FourSquares, Knobs, SizeTiny, SizeSmall, SizeMedium, SizeLarge, LogRuler, IsoFLOP, Frontier, CountTable, HistReplay } from "../../gpt2/figs/A05";
import { LogoAt } from "../../gpt2/media";
import { LaptopFan, Giant190, NoAI7, TokenPlane7, OptBars7, DataGap7, Guess } from "../figs/05";
// mkWt is resolved lazily (inside build): acts/index imports this file before it defines mkWt.
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["05_sizes"].words;
// 05_sizes — cues: q2 four params tiny tinyT small med large fan x190 gpt3 law dm twenty ideal need eighty hold judge tod wild replay lines guess
// Hard hit: fan. Every spoken size/time lands by its word and holds ≥ ~1 s. Ends on the "?" (pause and predict).
const ID = "05_sizes";
export const P05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const around = wt("around", c("ideal")), which = wt("which", c("guess"));
  return [
    { at: 0, native: true, el: (t) => <Roadmap5 t={t} step={2} /> },
    { at: c("four"), native: true, el: (t) => <FourSquares t={t} b={[-0.3]} /> },
    { at: c("params"), native: true, el: (t) => <Knobs t={t} /> },
    { at: c("tiny"), native: true, el: (t) => <SizeTiny t={t} b={[c("tinyT") - c("tiny")]} /> },
    { at: c("small"), native: true, el: (t) => <SizeSmall t={t} b={[R("nine", "small") - 0.85]} /> },
    { at: c("med"), native: true, el: (t) => <SizeMedium t={t} b={[R("twenty", "med") - 0.65]} /> },
    { at: c("large"), native: true, el: (t) => <SizeLarge t={t} b={[R("an", "large") - 0.9]} /> },
    { at: c("fan"), native: true, el: (t) => <LaptopFan t={t} b={R("raise", "fan")} /> },
    { at: c("x190"), native: true, el: (t) => <Giant190 t={t} b={R("times", "x190")} /> },
    { at: c("gpt3"), native: true, el: (t) => <><LogRuler t={t + 0.4} /><LogoAt slug="openai" t={t} at={R("gpt", "gpt3")} x={1580} y={620} h={56} /></> },
    { at: c("law"), native: true, el: (t) => <><IsoFLOP t={t} /><LogoAt slug="google-deepmind" t={t} at={c("dm") - c("law")} x={1560} y={770} h={56} label="Chinchilla" /></> },
    { at: c("twenty"), native: true, el: (t) => <Frontier t={t + 0.5} /> },
    { at: c("ideal"), native: true, el: (t) => <TokenPlane7 t={t} b={[0.3, R("ideal", "ideal")]} /> },
    { at: around, native: true, el: (t) => <OptBars7 t={t} b={wt("three", around) - around} /> },
    { at: c("need"), native: true, el: (t) => <DataGap7 t={t} land={R("billion", "need")} x80={c("eighty") - c("need") + R("eighty", "eighty")} hold={c("hold") - c("need")} pulse={R("market", "need")} /> },
    { at: c("judge"), native: true, el: (t) => <NoAI7 t={t} b={[R("counting", "judge"), R("no", "judge")]} /> },
    { at: c("tod"), native: true, el: (t) => <CountTable t={t} b={[R("time", "tod"), c("wild") - c("tod") + R("wild", "wild")]} /> },
    { at: c("replay"), native: true, el: (t) => <HistReplay t={t} /> },
    { at: c("lines"), native: true, el: (t) => <Guess t={t} b={c("guess") - c("lines")} /> },
    { at: which, native: true, el: (t) => <QMark t={t} /> },
  ];
} };
