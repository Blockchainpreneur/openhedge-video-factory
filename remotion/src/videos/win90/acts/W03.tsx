// 03_math — Round 1: the math (dur 47.7 s). Coral allowed from here (after the first minute); 81.3 never appears (revealed in 04).
// SFX: s1 big_reveal (Ladder round 1 lit, gold rings) · win coin ($2 coin) · lose impact_metal (coral stop band slams, shake) · eat pop_bubble_multi (5 mint squares)
// · be riser · b833 verdict (gold dial lands 83.3%) · right confirm (mint check) · joke pop (trading-Twitter ring) · at90 pill_up (line draws, TEAL tick rises)
// · p2 cash (+2.0) · n46 ROLL 1.0 s (≈46) · real coins_pour · at81 pill_down (segment below 83.3 turns coral) · m06 drop_bass (coral wedge "losing money")
// · forever tick (coral dots stream) · gap whoosh_tick (axis) · three impact_punch ("a few points" brace) · car record_scratch · hook riser ("?" on 83.3).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { GOLD, rp, lerp, Pill, Pulse } from "../motifs";
import { ordered } from "../../bots/figs/10";
import { Rings, Rays } from "../figs/01";
import { M2Bet, M3Eat, M4BE, M5Right, M6Line, M7Gap, M8Hook } from "../figs/03";

const ID = "03_math";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const B = (s0: string, items: (string | [string, string])[]) => items.map((x) => (typeof x === "string" ? c(x.slice(1)) : wt(x[0], c(x[1]))) - c(s0));
  const bMath = wt("math", 0);
  const b2 = B("win", [["micro", "win"], ["five", "win"], ["ten", "win"], ":lose", ["fifty", "lose"]]);
  const b3 = B("eat", [["loss", "eat"], ["eats", "eat"], ["wins", "eat"]]);
  const b4 = B("be", [["five", "be"], ["six", "be"], ":b833", ["just", "b833"]]);
  const b5 = B("right", [["correctly", "right"], ":joke", ["half", "joke"], ["twitter", "joke"]]);
  const b6 = B("at90", [["ninety", "at90"], ":p2", ":n46", ":real", ["money", "real"], ":at81", ":m06", ":forever", ["forever", "forever"]]);
  const b7 = B("gap", [["percentage", "gap"], ":three", ":inc", ["passive", "inc"], ":car", ["car", "car"]]);
  const b8 = B("hook", [["eighty-three", "hook"], ["he", "hook"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder t={t} step={1}>
      <Rings x={600} y={500} t={t} at={0} c={GOLD} R={480} n={4} /><Rays x={600} y={500} t={t} at={0.05} c={GOLD} n={20} r0={120} r1={200} />
      <Pulse x={600} y={500} t={t} at={bMath} c={GOLD} R={360} n={2} />
      <g opacity={rp(t, bMath, 0.3)}><Pill x={1440} y={lerp(940, 860, rp(t, bMath, 0.4))} s="just arithmetic" bg={GOLD} size={36} /></g>
    </Ladder> },
    { at: c("win"), native: true, el: (t) => <M2Bet t={t} b={b2} /> },
    { at: c("eat"), native: true, el: (t) => <M3Eat t={t} b={b3} /> },
    { at: c("be"), native: true, el: (t) => <M4BE t={t} b={b4} /> },
    { at: c("right"), native: true, el: (t) => <M5Right t={t} b={b5} /> },
    { at: c("at90"), native: true, el: (t) => <M6Line t={t} b={b6} /> },
    { at: c("gap"), native: true, el: (t) => <M7Gap t={t} b={b7} /> },
    { at: c("hook"), native: true, el: (t) => <M8Hook t={t} b={b8} /> },
  ]);
} };
