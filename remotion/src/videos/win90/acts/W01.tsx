// 01_cold — cues q1…q8b o1…o4 loop loop3 (dur 29.6 s). FIRST MINUTE: an event every ~0.7–1 s on a spoken word; NO coral, no minus, nothing hints at failure.
// SFX: q1 slam (white 90% dial) · q1b pop_bubble_multi (10 dots, 9 light mint) · q2 whoosh+shutter (comment card flies in, flash) · q2b paper_slide (line 2)
// · q3 riser (rings converge) · q3b ROLL 1.2 s "2.4M" → impact_heavy (halo + lattice flash) · q4 whoosh_digital ("Nasdaq futures" + logo) · q4b tick (1-minute candle + clock)
// · q5 pill_down (white dashed stop band 25 pts) · q5b pill_up (mint target 5 pts) · q6 type_burst ("Thank me later") · q6b seal_press (seal)
// · q7 transition (Renaissance quote card) · q7b ROLL 0.8 s 50.75% → ding · q8 tension (dials slide in) · q8b big_reveal (flash + rays) · o1 pill_up · o2 coin · o3 swell
// · o4 plug click · loop riser · loop3 impact_punch ("?" slams).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Promises4 } from "../story";
import { Plug } from "../../exits1/figs/01";
import { LogoAt } from "../../gpt2/media";
import { ordered } from "../../bots/figs/10";
import { Svg, TickRing, W, POS } from "../motifs";
import { H1Hook, H2Candles, H3Nasdaq, H4Bracket, H5Signed, H6Ren, H7Face, H8Prom, H10Loop, Mini90, Rings } from "../figs/01";

const ID = "01_cold";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  /** local beats for a spec starting at cue `s0`: ":cue" or [word, after-cue]. */
  const B = (s0: string, items: (string | [string, string])[]) => items.map((x) => (typeof x === "string" ? c(x.slice(1)) : wt(x[0], c(x[1]))) - c(s0));
  const b1 = B("q1", [["percent", "q1"], ":q1b", ["ten", "q1b"], ":q2", ["viewer", "q2"], ":q2b", ["rules", "q2b"]]);
  const b2 = B("q3", [["ran", "q3"], ":q3b", ["million", "q3b"], ["candles", "q3b"]]);
  const b3 = B("q4", [["futures", "q4"], ":q4b", ["chart", "q4b"]]);
  const b4 = B("q5", [["twenty-five", "q5"], ":q5b", ["five", "q5b"]]);
  const b5 = B("q6", [":q6b", ["later", "q6b"]]);
  const b6 = B("q7", [["co-boss", "q7"], ["once", "q7"], ":q7b", ["fifty-one", "q7b"], ["percent", "q7b"]]);
  const b7 = B("q8", [":q8b", ["than", "q8b"], ["renaissance", "q8b"]]);
  const b8 = B("o1", [["win", "o1"], ["candle", "o1"], ":o2", ["coin", "o2"], ["rules", "o2"], ":o3", ["ninety", "o3"], ["comes", "o3"]]);
  const [bPlug, bOpt] = B("o4", [["plug-and-play", "o4"], ["option", "o4"]]);
  const b10 = B("loop", [":loop3", ["settle", "loop"], ["it", "loop3"]]);
  const foc = (t: number) => (t < b8[2] ? 0 : t < b8[5] ? 1 : 2);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <H1Hook t={t} b={b1} /> },
    { at: c("q3"), native: true, el: (t) => <H2Candles t={t} b={b2} /> },
    { at: c("q4"), native: true, el: (t) => <><H3Nasdaq t={t} b={b3} /><LogoAt slug="nasdaq" t={t} at={0.05} x={640} y={300} h={84} /></> },
    { at: c("q5"), native: true, el: (t) => <H4Bracket t={t} b={b4} /> },
    { at: c("q6"), native: true, el: (t) => <H5Signed t={t} b={b5} /> },
    { at: c("q7"), native: true, el: (t) => <H6Ren t={t} b={b6} /> },
    { at: c("q8"), native: true, el: (t) => <H7Face t={t} b={b7} /> },
    { at: c("o1"), native: true, el: (t) => <><Promises4 t={t} on={[0, 0.12, 0.24, 0.36]} focus={t > 0.5 ? foc(t) : undefined} /><H8Prom t={t} b={b8} /></> },
    { at: c("o4"), native: true, el: (t) => <><Plug t={t} click={bPlug} bRun={bOpt} bCode={999} /><Svg>
      <Mini90 t={t} />
      <TickRing x={1060} y={440} r={330} t={t} n={120} major={10} c={W(0.22)} spin={-4} e={Math.min(1, t * 2)} />
      <Rings x={1060} y={440} t={t} at={bOpt} c={POS} R={420} n={2} />
    </Svg></> },
    { at: c("loop"), native: true, el: (t) => <H10Loop t={t} b={b10} /> },
  ]);
} };
