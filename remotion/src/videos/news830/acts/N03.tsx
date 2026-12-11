// 03_data — the calendar (dur 63.8 s). 52 Fed + 80 inflation + 78 jobs = 210 events, checked against 10y Treasury volume, 1-minute bars for 10 futures, then the 6-question ladder.
// SFX → visual: cal transition (column frames + ring) · fed/cpi/nfp pop (each column springs in, Fed logo, BLS pill) · bls metal+error (403 gate slams + shake) · joke record_scratch (magnifier bounces off)
// · vol data_scan (scan line sweeps the calendar) · x10 riser→slam (rings converge, 8:30 release slams on the market clock) · bars 1× vs ~10× + XMeter to 10 · nospike gavel ("no spike = no release")
// · caught/hol/miss blip_error (coral ✗ chips knocked out) · n52/n80/n78 punch (counters land, slots light) · n210 ROLL 1.2 s "210" (heavy: halo + shake) · fut data_stream (streams → 1-minute bar)
// · list pop_bubble_multi (10 market tiles pop, light as named) · road transition (ladder) · r1…r6 pop (questions ring in) · hook riser_2s (charge into "17 h" + "?").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Svg, Pill, Pulse, TEAL } from "../motifs";
import { Rings } from "../../orb2/figs/01";
import { TEST_COL } from "../story";
import { D1Cal, D2Bls, D3Vol, D4Clean, D5Count, D6List, D8Hook, Ladder, Charge } from "../figs/03";

const ID = "03_data";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const N03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const S2 = c("bls") - 0.25, S3 = c("vol") - 0.25, S4 = c("nospike") - 0.25, S5 = c("n52") - 0.25, S6 = c("list") - 0.25, S7 = c("road") - 0.25, S8 = c("hook") - 0.25;
  const b1 = [wt("built", 0), wt("calendar", 0), c("fed"), c("cpi"), c("nfp"), c("since"), wt("january", c("since")), wt("twenty", c("since"))];
  const b2 = rel(S2, [c("bls"), wt("blocks", c("bls")), wt("automated", c("bls")), wt("downloads", c("bls")), c("joke"), wt("protecting", c("joke")), wt("people", c("joke")), wt("read", c("joke"))]);
  const b3 = rel(S3, [c("vol"), wt("checked", c("vol")), wt("market", c("vol")), c("x10"), wt("real", c("x10")), wt("ten-year", c("x10")), wt("volume", c("x10")), wt("jumps", c("x10")),
    wt("ten", wt("about", c("x10"))), wt("five", c("x10"))]);
  const b4 = rel(S4, [c("nospike"), wt("release", c("nospike")), c("caught"), c("hol"), c("miss"), wt("months", c("miss"))]);
  const b5 = rel(S5, [c("n52"), c("n80"), c("n78"), c("n210"), wt("events", c("n210")), c("fut"), wt("one-minute", c("fut")), wt("ten", c("fut"))]);
  const nas = wt("nasdaq", c("list")), sp = wt("s", nas + 0.1), tr = wt("treasuries", c("list"));
  const b6 = rel(S6, [c("list"), nas, sp, sp + 0.25, sp + 0.5, tr, tr + 0.25, wt("oil", c("list")), wt("gold", c("list")), wt("euro", c("list")), wt("yen", c("list"))]);
  const rr = rel(S7, [c("r1"), c("r2"), c("r3"), c("r4"), c("r5"), c("r6")]); const six = wt("six", c("road")) - S7; const hk = c("hook") - S7;
  const b8 = rel(S8, [c("hook"), wt("one", c("hook")), wt("seventeen", c("hook")), wt("hours", c("hook"))]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <D1Cal t={t} b={b1} /> },
    { at: S2, native: true, el: (t) => <D2Bls t={t} b={b2} /> },
    { at: S3, native: true, el: (t) => <D3Vol t={t} b={b3} /> },
    { at: S4, native: true, el: (t) => <D4Clean t={t} b={b4} /> },
    { at: S5, native: true, el: (t) => <D5Count t={t} b={b5} /> },
    { at: S6, native: true, el: (t) => <D6List t={t} b={b6} /> },
    { at: S7, native: true, el: (t) => <>
      <Ladder t={t} beats={rr}>
        {t >= 0.25 && <Rings x={560} y={500} t={t} at={0.25} c="#fff" R={520} n={3} />}
        {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={560} cy={500} r={60 + i * 58} fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth={2} strokeDasharray="3 7" opacity={Math.min(1, Math.max(0, (t - 0.3 - i * 0.08) / 0.3)) * (t < rr[i] ? 1 : 0)} />)}
        {rr.map((a, i) => t >= a ? <g key={i}><Rings x={560} y={500} t={t} at={a} c={TEST_COL[i]} R={120 + i * 58} n={1} /><Pulse x={1000} y={188 + i * 118} t={t} at={a} c={TEST_COL[i]} R={90} n={1} /></g> : null)}
        <Charge x={560} y={500} t={t} end={hk} d={2} c={TEAL} R={560} />
      </Ladder>
      <Svg><g opacity={Math.min(1, Math.max(0, (t - six + 0.05) / 0.15))}><Pill x={560} y={110} s="6 questions" size={44} /></g></Svg>
    </> },
    { at: S8, native: true, el: (t) => <D8Hook t={t} b={b8} /> },
  ]);
} };
