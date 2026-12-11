// 02_context — the paper trail (dur 62.1 s; the first ~33 s are inside THE FIRST MINUTE: an event every ~0.7–1 s, ≥ 4 live elements, no failure framing of the AI).
// Persistent motif: a to-scale year trail 2014 → 2025 at the top; each artifact lights its year (a packet travels between years). Apr 9, 2025 = MARKET context only.
// SFX → visual: ctx transition (papers fan, trail draws) · gkx paper_slide (RFS 2020 card + shutter) · dbl pill_up ("in some cases" + 1× vs 2× bars) · kmz paper_slide (JoF 2024 card)
// · voc big_reveal (title resolves + halo + rays) · nagel glass_crack (crack across the card + shake) · ahl camera_shutter (Man Group logo, shutter) · lgb laser_zap (laser line into the NIPS card)
// · lgb2 ROLL 0.8 s "20×" (ding: halo) · ldp2 camera_shutter (López de Prado photo) · c45 ROLL 0.9 s "45" (impact_soft: halo) · frz impact_metal+snap (lock snaps on the test bar)
// · apr riser (charge into the test start) · n12b slam ("+12.16%" Nasdaq Composite, mint).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { X0Ctx, X1Gkx, X2Kmz, X3Ahl, X4Lgb, X5Ldp, X6Frz, X7Apr, X8Q } from "../figs/02";

const ID = "02_context";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const S1 = c("gkx") - 0.25, S2 = c("kmz") - 0.25, S3 = c("ahl") - 0.25, S4 = c("lgb") - 0.25, S5 = c("ldp") - 0.25, S6 = c("frz") - 0.25, S7 = c("n12") - 0.25, S8 = c("q") - 0.25;
  const b0 = [wt("paper", 0), wt("trail", 0)];
  const b1 = rel(S1, [c("gkx"), wt("twenty", c("gkx") + 0.05), c("gkx2"), wt("review", c("gkx2")), wt("studies", c("gkx2")), c("gkx3"), wt("neural", c("gkx3")), wt("nets", c("gkx3")),
    c("dbl"), wt("doubling", c("dbl")), wt("classic", c("dbl")), wt("regression", c("dbl")), wt("strategies", c("dbl"))]);
  const b2 = rel(S2, [c("kmz"), wt("twenty-four", c("kmz")), c("kmz2"), wt("journal", c("kmz2")), wt("publishes", c("kmz2")), c("voc"), c("voc2"), wt("models", c("voc2")), wt("more", c("voc2")),
    c("nagel"), wt("agrees", c("nagel")), c("nagel2"), wt("twenty-five", c("nagel2")), wt("stefan", c("nagel2")), wt("nagel", c("nagel2")), wt("pushed", c("nagel2")), wt("back", c("nagel2"))]);
  const b3 = rel(S3, [c("ahl"), wt("a", c("ahl") + 0.05), wt("h", c("ahl")), wt("l", c("ahl")), wt("machine", c("ahl")), wt("since", c("ahl")), wt("twenty", wt("since", c("ahl")))]);
  const b4 = rel(S4, [c("lgb"), wt("microsoft", c("lgb")), wt("lightgbm", c("lgb")), c("lgb2"), wt("trees", c("lgb2")), wt("faster", c("lgb2")), c("lgb3"), wt("engine", c("lgb3")), wt("used", c("lgb3"))]);
  const b5 = rel(S5, [c("ldp"), wt("warning", c("ldp")), wt("label", c("ldp")), c("ldp2"), wt("prado", c("ldp2")), wt("co-authors", c("ldp2")), c("y5"), wt("years", c("y5")), wt("data", c("y5")),
    c("c45"), wt("configurations", c("c45")), c("fool"), wt("fool", c("fool")), wt("you", c("fool"))]);
  const b6 = rel(S6, [c("frz"), wt("mine", c("frz")), wt("frozen", c("frz")), c("apr"), wt("test", c("apr")), wt("april", c("apr")), wt("ninth", c("apr")), wt("twenty-five", c("apr"))]);
  const pc = wt("percent", c("n12b")); const one = wt("one", pc);
  const b7 = rel(S7, [c("n12"), wt("nasdaq", c("n12")), wt("composite", c("n12")), c("n12b"), wt("point", c("n12b")), wt("six", c("n12b")), pc, one, wt("day", one), c("n2"), wt("second", c("n2")), wt("ever", c("n2"))]);
  const inp = wt("inputs", c("q")); const dw = wt("do", inp); const dy = wt("day", dw);
  const b8 = rel(S8, [c("q"), wt("what", c("q")), wt("machine", c("q")), wt("seven", c("q")), wt("sixty", c("q")), inp, dw, dy, wt("that", dy)]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <X0Ctx t={t} b={b0} /> },
    { at: S1, native: true, el: (t) => <X1Gkx t={t} b={b1} /> },
    { at: S2, native: true, el: (t) => <X2Kmz t={t} b={b2} /> },
    { at: S3, native: true, el: (t) => <X3Ahl t={t} b={b3} /> },
    { at: S4, native: true, el: (t) => <X4Lgb t={t} b={b4} /> },
    { at: S5, native: true, el: (t) => <X5Ldp t={t} b={b5} /> },
    { at: S6, native: true, el: (t) => <X6Frz t={t} b={b6} /> },
    { at: S7, native: true, el: (t) => <X7Apr t={t} b={b7} /> },
    { at: S8, native: true, el: (t) => <X8Q t={t} b={b8} /> },
  ]);
} };
