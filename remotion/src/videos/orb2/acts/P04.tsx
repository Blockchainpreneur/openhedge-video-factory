import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap } from "../story";
import { Minutes, Windows, Months, Trades, Waffles, SharpeRays, TqqqCut, Grow193, AfterPaper, Handshake } from "../../orb/figs/05";
import { Sealed, CellHeart, Real, QMark } from "../figs/04";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["04_reproduce"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 04_reproduce — cues: step data missing extra trades guess win sharpe t193 romance after worse why
export const P04: Act = { id: "04_reproduce", build: (c) => {
  const from = wt("from", c("data")), hund = wt("hundred", c("t193")), rom = wt("romantic", c("romance")), w = c("why");
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={1} /> },
    { at: c("data"), native: true, el: (t) => <Minutes t={t} b={wt("minute", c("data")) - c("data")} /> },
    { at: from, native: true, el: (t) => <Windows t={t} b={[wt("may", from) - from, wt("october", from) - from]} /> },
    { at: c("missing"), native: true, el: (t) => <Months t={t} b={[c("extra") - c("missing")]} /> },
    { at: c("trades"), native: true, el: (t) => <Trades t={t} /> },
    { at: c("guess"), native: true, el: (t) => <Sealed t={t} dur={c("win") - c("guess")} /> },
    { at: c("win"), native: true, el: (t) => <Waffles t={t} b={[wt("mine", c("win")) - c("win")]} /> },
    { at: c("sharpe"), native: true, el: (t) => <SharpeRays t={t} b={[wt("one", c("sharpe")) - c("sharpe"), wt("mine", c("sharpe")) - c("sharpe")]} /> },
    { at: c("t193"), native: true, el: (t) => <TqqqCut t={t} /> },
    { at: hund, native: true, el: (t) => <Grow193 t={t} /> },
    { at: c("romance"), native: true, el: (t) => <Handshake t={t} /> },
    { at: rom, native: true, el: (t) => <CellHeart t={t} /> },
    { at: c("after"), native: true, el: (t) => <AfterPaper t={t} b={[wt("just", c("after")) - c("after")]} /> },
    { at: c("worse"), native: true, el: (t) => <Real t={t} /> },
    { at: w, native: true, el: (t) => <QMark t={t} b={[wt("because", w) - w, wt("explain", w) - w]} /> },
  ];
} };
