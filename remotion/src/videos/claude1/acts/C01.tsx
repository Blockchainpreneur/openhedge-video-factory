import React from "react";
import type { Act } from "./index";
import { mkWt } from "./wt";
import { Riddle, Offer, SV } from "../story";
import { Swarm, VaultIn, WinGauge, AskDay, GuessBand, CodeGlyph } from "../figs/01";
import { rp } from "../../gpt2/hooks";
// 01_cold — cues q1 q2 q3 q4 q5 real o1 o2 o3 o4 loop. A full-screen change every ~1 s on spoken words; hard hits on q1 q3 q5 real o4 loop.
export const C01: Act = { id: "01_cold", build: (c) => {
  const wt = mkWt("01_cold");
  const hund = wt("hundred", 0), btc = wt("bitcoin", 0), strat = wt("strategies", 0);
  const q2 = c("q2"), tested = wt("tested", q2), two = wt("two", q2), never = wt("never", q2);
  const q3 = c("q3"), won = wt("won", q3), almost = wt("almost", q3), dbl = wt("double", q3), bh = wt("buy", q3), risk = wt("risk", q3);
  const q4 = c("q4"), asked = wt("asked", q4), where = wt("where", q4), btc2 = wt("bitcoin", where), day = wt("day", q4), secret = wt("secret", q4);
  const q5 = c("q5"), s61 = wt("sixty-one", q5), k = wt("thousand", q5), said = wt("said", q5);
  const real = c("real"), num = wt("sixty-one", real);
  const o3 = c("o3"), code = wt("code", o3);
  return [
    { at: 0, native: true, el: (t) => <Swarm t={t} bH={hund} bB={btc} bS={strat} /> },
    { at: q2, native: true, el: (t) => <VaultIn t={t} bTest={tested - q2} bTwo={two - q2} bLock={never - q2} /> },
    { at: q3, native: true, el: (t) => <WinGauge t={t} bWon={won - q3} bAlmost={almost - q3} bDouble={dbl - q3} bBH={bh - q3} bRisk={risk - q3} /> },
    { at: q4, native: true, el: (t) => <AskDay t={t} bAsk={asked - q4} bWhere={where - q4} bBtc={btc2 - q4} bDay={day - q4} bSecret={secret - q4} /> },
    { at: q5, native: true, el: (t) => <GuessBand t={t} b61={s61 - q5} bK={k - q5} bSaid={said - q5} bReal={real - q5} bNum={num - q5} /> },
    { at: c("o1"), native: true, el: (t) => <Offer t={t} on={[0.02, 0.12, 0.22, 0.32]} focus={0} /> },
    { at: c("o2"), native: true, el: (t) => <Offer t={t} on={[-5, -5, -5, -5]} focus={1} /> },
    { at: o3, native: true, el: (t) => <><Offer t={t} on={[-5, -5, -5, -5]} focus={2} /><SV><CodeGlyph x={1170} y={790} s={0.55} o={rp(t, code - o3 - 0.1, 0.3)} strike={rp(t, code - o3 + 0.15, 0.35)} /></SV></> },
    // o4: the plug snaps in ~0.2 s after the cue (on[3] = −0.65 shifts the shared Offer's snap forward)
    { at: c("o4"), native: true, el: (t) => <Offer t={t} on={[-5, -5, -5, -0.65]} focus={3} /> },
    { at: c("loop"), native: true, el: (t) => <Riddle t={t} /> },
  ];
} };
