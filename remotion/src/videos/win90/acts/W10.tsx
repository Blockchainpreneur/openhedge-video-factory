// 10_close — the CTA close (dur 50.5 s), wired like ../../congress/acts/C11.tsx. SFX hits: two transition (the fork draws) · lab type_burst (the terminal types)
// · xyz click+confirm+ding (plug clicks at +0.45, switch on "set") · real data_stream (ledger streams from the cue; Hyperliquid logo on "Hyperliquid"; "+1,600%" on "sixteen")
// · chain zap_link · promise pop (pill) · desc paper_slide ("link in the description", NO code) · founder impact_soft (ring burst) · part2 swell_cinematic (gold ring burst,
// "10×" on "ten") · nine pop_bubble_multi (9 rings pop) · n1000 ROLL 1.0 s · n358 ROLL 1.2 s · one ding_reveal (1 ring lit mint, 8 struck) · q tension ("?" + "which one?")
// · like pop (heart + ring burst) · comment blip (speech bubble "too good to be true?") · test pop ("I'll test it") · bye ding (follow ring burst + "see you in part 2").
// Closing order: Lab vs .xyz → Hyperliquid +1,600% (own public account) → on-chain → past results aren't a promise → link in the description (NO code)
// → founder + not financial advice → part 2 (10×; 9 strategies, 1,000 settings, 3.58M trades, 1 survived) → like & follow LAST.
// Reused CTA figures (read in full): no code; they print only "+1,600%", "Part 2", "10×", labels. No Renaissance/CME/TradingView anywhere in this act.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { XyzPlug } from "../../carry2/figs/13";
import { LikeFollow } from "../../gpt2/figs/A13";
import { LabBuild11, XyzNoCode11, TwoPaths11, Founder11 } from "../../exits1/figs/11";
import { Chain10, NoPromise10, Part2Ten } from "../../opt/figs/10";
import { Fork12, RealHL12, HitRings } from "../../prop/figs/12";
import { PPill } from "../../knew/figs/08";
import { Pill, Svg, rp, NEG, GOLD, C } from "../motifs";
import { ordered } from "../../bots/figs/10";
import { Part2Nine10, Bubble10 } from "../figs/10";
const ID = "10_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
const R1 = 1.0, R2 = 1.2;
export const W10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = c(from)) => wt(w, after) - c(from);
  const noth = wt("nothing", c("xyz"));
  const sN = c("nine");
  const bN = [wt("day-trading", sN), wt("strategies", sN), c("n1000"), wt("settings", c("n1000")), c("n358"), wt("trades", c("n358")), c("one"), wt("survived", c("one")), c("q")].map((x) => x - sN);
  const L = c("like"); const cm = c("comment") - L, ts = c("test") - L, bye = c("bye") - L;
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
    { at: sN, native: true, el: (t) => <Part2Nine10 t={t} b={bN} r1={R1} r2={R2} /> },
    { at: L, native: true, el: (t) => <><LikeFollow t={t} bL={0.4} bF={wt("follow", L) - L} /><HitRings t={t} x={760} y={470} c={NEG} R={280} />
      {t >= bye && <HitRings t={t - bye} x={1280} y={470} c={C.peach} R={300} />}
      {t >= cm && <HitRings t={t - cm} x={960} y={150} c="#fff" R={260} />}
      {t >= ts && t < bye + 0.2 && <HitRings t={t - ts} x={1280} y={270} c={C.peach} R={220} />}
      <Svg>
        <g opacity={1 - rp(t, cm - 0.2, 0.3)}><Pill x={640} y={130} s="quant finance" size={30} o={rp(t, wt("quant", L) - L)} /><Pill x={1180} y={130} s="model training" size={30} o={rp(t, wt("model", L) - L)} /></g>
        <Bubble10 t={t} x={960} y={150} w={520} s="too good to be true?" at={cm} size={34} />
        <g opacity={1 - rp(t, bye - 0.15, 0.25)}><PPill x={1280} y={270} s="I'll test it" t={t} at={ts - 0.05} bg={C.peach} size={34} /></g>
        <PPill x={1280} y={270} s="see you in part 2" t={t} at={bye - 0.05} size={32} />
      </Svg></> },
  ]);
} };
