// 01_cold — cues n1…loop2 (dur 30.2 s). FIRST MINUTE: an event every ~0.7–1 s on a spoken word; NO coral, no minus, no crosses, nothing hints at failure.
// SFX: n1 ROLL 1.6 s "3.58M" → impact_heavy (slam + halo + rays) · n2 pop_bubble_multi (9 rings pop, Arena9 cool, "9" counts) · n3 pill_up (Grid1000 fills inside the arena,
// "1,000 settings") · top riser (rings converge on the ORB ring, beam sweeps) · top2 slam (ORB ring mint, others dim, one square mint, "on top")
// · ai record_scratch ("AI" chip struck WHITE + shake) · rect laser_zap + snap (laser scan + OrbBox cool draws, snap flash) · usd riser → ROLL 2.2 s "+$96,825" → cash_register
// · nq whoosh + shutter (nasdaq logo + "1 contract", flash) · unseen whoosh_tick (SplitYears draws) · unseen2 reveal (GOLD half lights + rays)
// · o1 pill_up · o2 cash ("+$34,240" lands) · o3 switch + confirm · o4 switch + ding (Promises4) · loop tension (heartbeat rings) · loop2 transition ("?" over the rectangle).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Promises4 } from "../story";
import { LogoAt } from "../../gpt2/media";
import { ordered } from "../../bots/figs/10";
import { rp, lerp, EIO } from "../motifs";
import { Cold1, Cold2, Cold3, Cold4, Cold5 } from "../figs/01";

const ID = "01_cold";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const D01: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  /** local beats for a spec starting at cue `s0`: ":cue" or [word, after-cue]. */
  const B = (s0: string, items: (string | [string, string])[]) => items.map((x) => (typeof x === "string" ? c(x.slice(1)) : wt(x[0], c(x[1]))) - c(s0));
  const b1 = B("n1", [["five", "n1"], ["million", "n1"], ":n1b", ":n2", ["famous", "n2"], ["strategies", "n2"], ":n3", ["thousand", "n3"], ["settings", "n3"], ":top", ["came", "top"], ":top2", ["top", "top2"]]);
  const b2 = B("ai", [["ai", "ai"], ":rect", ["rectangle", "rect"], ":ten", ["ten", "ten"], ["a.m", "ten"], ":usd"]);
  const b3 = B("usd", [["thousand", "usd"], ":usd2", ":nq", ["one", "nq"], ["contract", "nq"], ":unseen", ["two", "unseen"], ":unseen2", ["never", "unseen2"]]);
  const b4 = B("o1", [["exact", "o1"], ["rules", "o1"], ":o2", ["thirty-four", "o2"], ["day", "o2"], ":o3", ["more", "o3"], ":o3b", ["fewer", "o3b"], ":o4", ["plug", "o4"], ["option", "o4"]]);
  const b5 = B("loop", [["how", "loop"], ["rectangle", "loop"], ":loop2", ["that", "loop2"]]);
  const [, , bNq, , , bUns] = b3;
  const foc = (t: number) => (t < b4[2] ? 0 : t < b4[5] ? 1 : t < b4[9] ? 2 : 3);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Cold1 t={t} b={b1} /> },
    { at: c("ai"), native: true, el: (t) => <Cold2 t={t} b={b2} /> },
    { at: c("usd"), native: true, el: (t) => <><Cold3 t={t} b={b3} />
      <LogoAt slug="nasdaq" t={t} at={bNq} x={lerp(800, 800, 0)} y={lerp(640, 560, rp(t, bUns - 0.1, 0.6, EIO))} h={64} /></> },
    { at: c("o1"), native: true, el: (t) => <><Promises4 t={t} on={[0, b4[2], b4[5], b4[9]]} focus={t > 0.5 ? foc(t) : undefined} /><Cold4 t={t} b={b4} /></> },
    { at: c("loop"), native: true, el: (t) => <Cold5 t={t} b={b5} /> },
  ]);
} };
