// 02_setup — cues ctx…hook (dur 85.5 s). Why now (dated cards on a date rail), the comment and its rules (his claim in TEAL, with respect), the pivot rule, the 5 rounds.
// NO coral anywhere in 02 (stop band stays white dashed), no minus numbers.
// SFX: ctx transition ("?" → rail) · cme paper_slide (CME card) · two coin ($2 coin) · small pop (dots) · mil ROLL 1.0 s 1,000,000 · nov whoosh_tick (Nov 2025 card)
// · n22 ROLL 1.2 s 2.2M · retail data_stream (FOW card + streaming dots) · r150 ROLL 1.0 s 150,000 · crowd pop_bubble_multi (dot field) · cmt whoosh+shutter (card)
// · rules type_burst (pivot builds) · stop pill_down · tgt pill_up · be ding (gold 83% dial) · test switch (calendar) · n300 ROLL 0.8 s 300+ · w90 big_reveal (TEAL 89–91% band)
// · ls5 tick (streak 5) · respect confirm ×5 · joke pop · rule transition · ph pluck_up · after tick · pl pluck_down (mirror) · sup whoosh · buy confirm · res whoosh
// · sell blip · road whoosh · r1…r5 pop (Ladder) · hook riser ("?" + arithmetic).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { Pill, rp, lerp, C } from "../motifs";
import { ordered } from "../../bots/figs/10";
import { Rings } from "../figs/01";
import { S1Launch, S2Growth, S3Crowd, C1Comment, C2Bet, C3Test, C4Respect, R1Pivot, R2Trade, H2Hook } from "../figs/02";

const ID = "02_setup";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const B = (s0: string, items: (string | [string, string])[]) => items.map((x) => (typeof x === "string" ? c(x.slice(1)) : wt(x[0], c(x[1]))) - c(s0));
  const bS1 = B("ctx", [["now", "ctx"], ":cme", ["micro", "cme"], ":two", ["point", "two"], ":small", ["anyone", "small"], ":mil", ["contracts", "mil"], ["three", "mil"], ["days", "mil"]]);
  const bS2 = B("nov", [["november", "nov"], ["volume", "nov"], ["jumped", "nov"], ["seventy-two", "nov"], ":n22", ["day", "n22"], ":retail", ["five", "retail"], ["traders", "retail"], ":r150", ["years", "r150"]]);
  const bS3 = B("crowd", [["one-minute", "crowd"], ["scalp", "crowd"], ["niche", "crowd"], ["crowd", "crowd"]]);
  const bC1 = B("cmt", [["comment", "cmt"], ["landed", "cmt"], ":rules", ["pivot", "rules"], ["ten", "rules"], ["left", "rules"], ["right", "rules"], ["support", "rules"], ["resistance", "rules"]]);
  const bC2 = B("stop", [["twenty-five", "stop"], ":tgt", ["five", "tgt"], ":be", ["break-even", "be"], ["eighty-three", "be"]]);
  const bC3 = B("test", [["month", "test"], ":n300", ":w90", ["ninety-one", "w90"], ":ls5", ["five", "ls5"]]);
  const bC4 = B("respect", [["rules", "respect"], ["stop", "respect"], ["target", "respect"], ["break-even", "respect"], ["sample", "respect"], ":joke", ["less", "joke"]]);
  const bR1 = B("rule", [["precisely", "rule"], ":ph", ["higher", "ph"], ["ten", "ph"], ":after", ["ten", "after"], ":pl", ["low", "pl"], ["mirror", "pl"]]);
  const bR2 = B("sup", [["support", "sup"], ":buy", ":res", ["resistance", "res"], ":sell"]);
  const bL = B("road", [":r1", ":r2", ":r3", ":r4", ":r5"]);
  const bH = B("hook", [["one", "hook"], ["nothing", "hook"], ["just", "hook"], ["arithmetic", "hook"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <S1Launch t={t} b={bS1} /> },
    { at: c("nov"), native: true, el: (t) => <S2Growth t={t} b={bS2} /> },
    { at: c("crowd"), native: true, el: (t) => <S3Crowd t={t} b={bS3} /> },
    { at: c("cmt"), native: true, el: (t) => <C1Comment t={t} b={bC1} /> },
    { at: c("stop"), native: true, el: (t) => <C2Bet t={t} b={bC2} /> },
    { at: c("test"), native: true, el: (t) => <C3Test t={t} b={bC3} /> },
    { at: c("respect"), native: true, el: (t) => <C4Respect t={t} b={bC4} /> },
    { at: c("rule"), native: true, el: (t) => <R1Pivot t={t} b={bR1} /> },
    { at: c("sup"), native: true, el: (t) => <R2Trade t={t} b={bR2} /> },
    { at: c("road"), native: true, el: (t) => <Ladder t={t} beats={bL}>
      {bL.map((at, i) => <Rings key={i} x={600} y={500} t={t} at={at} c={C.peach} R={420} n={2} />)}
      <g opacity={rp(t, 0.25, 0.3)}><Pill x={1440} y={lerp(170, 130, rp(t, 0.25, 0.4))} s="5 rounds" bg={C.peach} size={40} /></g>
    </Ladder> },
    { at: c("hook"), native: true, el: (t) => <H2Hook t={t} b={bH} /> },
  ]);
} };
