import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { QMark } from "../story";
import { SRC } from "../data";
import { Svg } from "../motifs";
import { Spokes152 } from "../figs/04";
import { PlaceboBars } from "../figs/05";
import { MoveSignals, Google67, FisherHero, NullHist, Oracle, CheatBar } from "../figs/06";
// 06_v2 — cues: v2 own move g same num space gone fisher shuffle again p1..p5 flat cheat knows catch finds stops honest now.
// Hit: catch (ding → gold burst at the cheater's bar base, axis rescales). Ends on "152" spokes + "?".
const ID = "06_v2";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const E06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const g = c("g"), fi = c("fisher"), sh = c("shuffle"), ag = c("again"), ch = c("cheat"), ca = c("catch"), nw = c("now");
  const ps = ["p1", "p2", "p3", "p4", "p5"];
  const land = ps.map((k, i) => wt(i < 4 ? "minus" : "plus", c(k)) - ag);
  return [
    { at: 0, native: true, el: (t) => <MoveSignals t={t} b={[c("own"), wt("signals", 0), c("move"), wt("random", c("move")), wt("same", c("move"))]} /> },
    { at: g, native: true, el: (t) => <Google67 t={t} b={[wt("close", g) - g, 0, wt("sixty-seven", g) - g, c("same") - g, c("num") - g, c("space") - g, c("gone") - g]} /> },
    { at: fi, native: true, el: (t) => <FisherHero t={t} b={[wt("permutation", fi) - fi, wt("nineteen", fi) - fi]} /> },
    { at: sh, native: true, el: (t) => <NullHist t={t} b={[wt("result", sh) - sh, wt("survives", sh) - sh]} /> },
    { at: ag, native: true, el: (t) => <PlaceboBars t={t} vals={SRC.placeboV2.map((p) => p.v)} ghost={SRC.placeboV1.map((p) => p.v)} slot={ps.map((k) => c(k) - ag)} land={land} caps={wt("placebo", ag) - ag} zero={0.1} must={0.6} flat={c("flat") - ag} /> },
    { at: ch, native: true, el: (t) => <Oracle t={t} b={[wt("one", ch) - ch, wt("knows", ch) - ch, wt("drop", ch) - ch, wt("three", ch) - ch, wt("tomorrow", ch) - ch]} /> },
    { at: ca, native: true, el: (t) => <CheatBar t={t} b={[wt("plus", ca) - ca, wt("finds", ca) - ca, c("stops") - ca, c("honest") - ca]} /> },
    { at: nw, native: true, el: (t) => <><Spokes152 t={t} b={[wt("hundred", nw) - nw, 99]} /><Svg><QMark t={t} at={wt("again", nw) - nw - 0.6} x={1640} y={250} size={220} fs={false} /></Svg></> },
  ];
} };
