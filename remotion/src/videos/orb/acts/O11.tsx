import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { KnifeEdge, Fill935, HalfOrTwo, BarZoom, TickTape, YearsRaster, Price, InfoPrice, Part2, Replay, ThreeX10, LikeFollow } from "../figs/11";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["11_part2"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 11_part2 — cues: question fill half bars inside buy price worse part2 replay all x10 like
export const O11: Act = { id: "11_part2", build: (c) => {
  const R = (w: string, after: string, from = after) => wt(w, c(after)) - c(from);
  const from = wt("from", c("buy"));
  return [
    { at: 0, native: true, el: (t) => <KnifeEdge t={t} b={R("question", "question")} /> },
    { at: c("fill"), native: true, el: (t) => <Fill935 t={t} b={R("nine", "fill")} /> },
    { at: c("half"), native: true, el: (t) => <HalfOrTwo t={t} b={R("two", "half")} /> },
    { at: c("bars"), native: true, el: (t) => <BarZoom t={t} b={c("inside") - c("bars")} /> },
    { at: c("buy"), native: true, el: (t) => <TickTape t={t} b={[R("bid", "buy"), R("tqqq", "buy")]} /> },
    { at: from, native: true, el: (t) => <YearsRaster t={t} /> },
    { at: c("price"), native: true, el: (t) => <Price t={t} /> },
    { at: c("worse"), native: true, el: (t) => <InfoPrice t={t} b={R("discord", "worse")} /> },
    { at: c("part2"), native: true, el: (t) => <Part2 t={t} /> },
    { at: c("replay"), native: true, el: (t) => <Replay t={t} b={R("spread", "replay")} /> },
    { at: c("all"), native: true, el: (t) => <ThreeX10 t={t} b={R("ten", "all")} /> },
    { at: c("like"), native: true, el: (t) => <LikeFollow t={t} bL={0.7} bF={R("follow", "like")} /> },
  ];
} };
