// 05_rectangle — cues r2…hook2 (dur 75.8 s). Round 2: the rectangle. OrbX (OrbBox variant with separate beats) drives the rules; why = the first half hour of noise;
// the exam (YearSlots), 2 of 3 settings never seen, 4× slippage → still positive, April 9, 2025 → +$34,240.
// SFX: r2 big_reveal (ladder round 2 + TEAL burst) · box laser_zap + snap (a laser traces the box; halo at +0.4 s) · up2 pill_up ("buy") · stop pluck_down (coral stop line)
// · yrs pop_bubble_multi (the 7 year slots spring in + bubbles) · slip impact_metal ("4×" dial slams, gap ×4) · alive ding_sparkle ("still positive", sparks)
// · d34 riser 2 s + cash ("+$34,240" lands huge).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { R2Ladder, R2Name, R2Rules, R2Why, R2Years, R2Slip, R2Apr, R2Hook } from "../figs/05";

const ID = "05_rectangle";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const D05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const bN = [c("orb"), wt("opening", c("orb")), c("crab"), wt("thirty-minute", c("crab"))];
  const bR = [c("open"), wt("nine", c("open")), c("wait"), wt("thirty", c("wait")), wt("minutes", c("wait")), wt("screens", c("wait2")), wt("opinions", c("wait2")),
    c("box"), c("box2"), wt("above", c("up")), c("up2"), c("dn"), c("dn2"), c("stop"), c("hold"), c("hold2"), wt("four", c("hold2")), c("cnt"), c("cnt2"), c("cnt3")];
  const bW = [c("why"), c("chaos"), wt("overnight", c("chaos")), c("chaos2"), wt("opinions", c("chaos2")), wt("burns", c("burn")), wt("break", c("burn2")), wt("real", c("burn2"))];
  const bY = [c("yrs"), wt("twenty-one", c("yrs")), c("y22"), c("y23"), c("y24"), wt("twenty-five", c("y25")), c("two3"), wt("never", c("two3b"))];
  const bS = [c("slip"), wt("kill", c("slip")), c("alive"), c("joke")];
  const bA = [c("apr"), wt("ninth", c("apr")), c("tar"), c("d34"), c("one"), c("one2")];
  const bH = [c("hook"), wt("box", c("hook")), c("hook2")];
  const S = (at: number, F: (t: number) => React.ReactNode) => ({ at, native: true, el: (t: number) => F(t + at) });
  return ordered(ID, [
    S(0, (t) => <R2Ladder t={t} />),
    S(c("orb"), (t) => <R2Name t={t} b={bN} />),
    S(c("open"), (t) => <R2Rules t={t} b={bR} />),
    S(c("why"), (t) => <R2Why t={t} b={bW} />),
    S(c("yrs"), (t) => <R2Years t={t} b={bY} />),
    S(c("slip"), (t) => <R2Slip t={t} b={bS} />),
    S(c("apr"), (t) => <R2Apr t={t} b={bA} />),
    S(c("hook"), (t) => <R2Hook t={t} b={bH} />),
  ]);
} };
