// 11_close — the CTA close (dur 48.0 s), wired like ../../knew/acts/K10.tsx. SFX hits: lab type_burst (the terminal types), xyz click+confirm+ding (plug clicks
// at +0.45, switch on "set"), real data_stream (ledger streams from the cue), promise pop (pill), founder impact_soft (ring burst), part2 swell_cinematic
// (gold ring burst, "10×" on "ten"), n4212 ROLL 1.40 s ("4,212" rolls from the cue, lands, holds), paper paper_slide (2001 card slides in), q tension ("?"),
// like pop (heart + ring burst), bye ding (follow ring burst).
// Closing order: Lab vs .xyz → Hyperliquid +1,600% (own public account, the only Hyperliquid logo) → on-chain → past results aren't a promise →
// link in the description (NO code) → founder + not financial advice → part 2 (10×, 4,212 deals, SEC filings, 2001 paper) → like & follow LAST.
// Reused CTA figures (checked): no code; they print only "+1,600%", "Part 2", "10×", labels. No portrait / politician name anywhere in this act.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { XyzPlug } from "../../carry2/figs/13";
import { LikeFollow } from "../../gpt2/figs/A13";
import { LabBuild11, XyzNoCode11, TwoPaths11, Founder11 } from "../../exits1/figs/11";
import { Chain10, NoPromise10, Part2Ten } from "../../opt/figs/10";
import { Fork12, RealHL12, HitRings } from "../../prop/figs/12";
import { Pill, Svg, rp, NEG, GOLD, C } from "../motifs";
import { ordered } from "../../bots/figs/10";
import { Part2Data11, Q11 } from "../figs/11";
const ID = "11_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
const ROLL = 1.4;
export const C11: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = c(from)) => wt(w, after) - c(from);
  const noth = wt("nothing", c("xyz"));
  const sP = c("pol");
  const bP = [wt("pdfs", sP), c("funds"), c("n4212"), c("sec"), wt("filings", c("sec")), c("paper"), wt("two", c("paper"))].map((x) => x - sP);
  const L = c("like"); const bye = c("bye") - L;
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Fork12 t={t * 1.8} /> },
    { at: c("lab"), native: true, el: (t) => <LabBuild11 t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /> },
    { at: c("xyz"), native: true, el: (t) => <XyzPlug t={t} b={[0.45, R("set", "xyz")]} /> },
    { at: noth, native: true, el: (t) => <XyzNoCode11 t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("real"), native: true, el: (t) => <RealHL12 t={t} b={[R("public", "real"), R("hyperliquid", "real"), R("sixteen", "real")]} /> },
    { at: c("chain"), native: true, el: (t) => <Chain10 t={t} b={[R("on-chain", "chain"), R("trust", "chain")]} /> },
    { at: c("promise"), native: true, el: (t) => <NoPromise10 t={t} /> },
    // "the code and the link are in the description": the LINK pill only — never a code on screen
    { at: c("desc"), native: true, el: (t) => <TwoPaths11 t={t} /> },
    { at: c("founder"), native: true, el: (t) => <><Founder11 t={t} b={[R("not", "founder")]} /><HitRings t={t} x={960} y={400} /></> },
    { at: c("part2"), native: true, el: (t) => <><Part2Ten t={t} b={[R("ten", "part2"), R("further", "part2")]} /><HitRings t={t} x={960} y={450} c={GOLD} R={420} /></> },
    { at: sP, native: true, el: (t) => <Part2Data11 t={t} b={bP} roll={ROLL} /> },
    { at: c("q"), native: true, el: (t) => <Q11 t={t} b={[R("still", "q")]} /> },
    { at: L, native: true, el: (t) => <><LikeFollow t={t} bL={0.4} bF={wt("follow", L) - L} /><HitRings t={t} x={760} y={470} c={NEG} R={280} />
      {t >= bye && <HitRings t={t - bye} x={1280} y={470} c={C.peach} R={300} />}
      <Svg><Pill x={640} y={130} s="quant finance" size={30} o={rp(t, wt("quant", L) - L)} /><Pill x={1180} y={130} s="model training" size={30} o={rp(t, wt("model", L) - L)} />
        <Pill x={1280} y={270} s="see you in part 2" size={30} o={rp(t, bye - 0.1)} /></Svg></> },
  ]);
} };
