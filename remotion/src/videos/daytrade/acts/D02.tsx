// 02_context — cues apr…hook2 (dur 70.5 s). Real dated artifacts (TEAL cards on a date rail), the arena with real costs, the final exam, the 5 rounds, the hook.
// FIRST MINUTE up to `me` and the whole act: NO coral, no minus numbers, no crosses; costs and "zero slippage" are WHITE pills.
// SFX: apr paper_slide (Reuters card + Apr 2025 rail mark) · pause gavel (gavel strikes, "90-day tariff pause", 90-tick ring on "ninety") · comp riser (mint rings converge on the
// Apr 9 tick) → big_reveal (spike shoots up + "+12.16%" slam, "Nasdaq Composite") · ndx paper_slide (card "Nasdaq-100 · 2023") · ndx2 pill_up (ring counts to "+53.81%")
// · cr paper_slide (book card "Toby Crabel · 1990") · za paper_slide (card "Zarattini & Aziz · 2023 · SSRN" + concretum logo) · tq2 ROLL 1.6 s "+1,484%" → ding_reveal
// · sip2 pop_bubble_multi (stock dot field pops, "7,000+ stocks") · sip3 pill_up ("over" + "1,600%") · me2 impact_metal (3 white cost pills lock onto the arena ring)
// · map transition (Ladder intro, rays) · m1 pop_bubble_multi (round rings pop on m1…m5) · hook tension (peach rings, Arena9 cool + "?").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { LogoAt } from "../../gpt2/media";
import { ordered } from "../../bots/figs/10";
import { Pill, rp, lerp, C, POS } from "../motifs";
import { Rings, Rays, Pop } from "../figs/01";
import { CxApr, CxNdx, CxCrabel, CxZa, CxSip, CxMe, CxHook } from "../figs/02";

const ID = "02_context";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const D02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const B = (s0: string, items: (string | [string, string])[]) => items.map((x) => (typeof x === "string" ? c(x.slice(1)) : wt(x[0], c(x[1]))) - c(s0));
  const bA = B("apr", [["twenty", "apr"], ":pause", ["ninety", "pause"], ["days", "pause"], ":comp", ["composite", "comp"], ["twelve", "comp"], ":comp2", ["january", "comp2"], ["one", "comp2"], ":seat", ["front-row", "seat"], ["seat", "seat"], ["percent", "comp"]]);
  const bN = B("ndx", [["nasdaq", "ndx"], ["hundred", "ndx"], ["best", "ndx"], ["nineteen", "ndx"], ["ninety-nine", "ndx"], ":ndx2", ["fifty-four", "ndx2"], ["percent", "ndx2"], ["twenty", "ndx2"], ["twenty-three", "ndx2"]]);
  const bC = B("cr", [["rectangle", "cr"], ["old", "cr"], ":cr2", ["crabel", "cr2"], ["credit", "cr2"], ["opening", "cr2"], ["breakout", "cr2"], ":cr3", ["nineteen", "cr3"], ["book", "cr3"], ["itself", "cr"], ["usually", "cr2"]]);
  const bZ = B("za", [["twenty-three", "za"], ["carlo", "za"], ["aziz", "za"], ["asked", "za"], ":za2", ["profitable", "za2"], ":tq", ["five-minute", "tq"], ["box", "tq"], ["leveraged", "tq"], ["fund", "tq"], ":tq2", ["percent", "tq2"], ":zero", ["slippage", "zero"], ["zarattini", "za"], ["really", "za2"]]);
  const bS = B("sip", [["later", "sip"], ["andrea", "sip"], ["barbon", "sip"], ":sip2", ["seven", "sip2"], ["stocks", "sip2"], ":sip3", ["sixteen", "sip3"], ["percent", "sip3"]]);
  const bM = B("me", [["papers", "me"], ["big", "me"], ["days", "me"], ":me2", ["built", "me2"], ["arena", "me2"], ["real", "me2"], ["costs", "me2"], ":me3", ["two", "me3"], ["held", "me3"], ["final", "me3"], ["exam", "me3"]]);
  // "Big days." = the SECOND "big" after `me` (the first one sits on the cue itself)
  bM[1] = wt("big", c("me") + 0.5) - c("me");
  const bL = B("map", [["rounds", "map"], ":m1", ":m2", ":m3", ":m4", ":m5"]);
  const bH = B("hook", [["one", "hook"], ["nine", "hook"], ["strategies", "hook"], ":hook2", ["rule", "hook2"], ["hate", "hook2"]]);
  const bAziz = bZ[2];
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <CxApr t={t} b={bA} /> },
    { at: c("ndx"), native: true, el: (t) => <><CxNdx t={t} b={bN} /><LogoAt slug="nasdaq" t={t} at={bN[0] - 0.05} x={560} y={522} h={52} /></> },
    { at: c("cr"), native: true, el: (t) => <CxCrabel t={t} b={bC} /> },
    { at: c("za"), native: true, el: (t) => <><CxZa t={t} b={bZ} /><LogoAt slug="concretum-research" t={t} at={bAziz - 0.1} x={1360} y={330} h={56} /></> },
    { at: c("sip"), native: true, el: (t) => <CxSip t={t} b={bS} /> },
    { at: c("me"), native: true, el: (t) => <CxMe t={t} b={bM} /> },
    { at: c("map"), native: true, el: (t) => <Ladder t={t} beats={bL.slice(1)}>
      <Rays x={600} y={500} t={t} at={0} c={C.peach} n={20} r0={120} r1={260} />
      {bL.slice(1).map((at, i) => <Rings key={i} x={600} y={500} t={t} at={at} c={i === 0 ? POS : C.peach} R={420} n={2} />)}
      <Pop x={1440} y={130} t={t} at={0.05}><Pill x={1440} y={lerp(160, 130, rp(t, 0.05, 0.4))} s="5 rounds" bg={C.peach} size={40} /></Pop>
      {t >= bL[0] && <Rings x={1440} y={130} t={t} at={bL[0]} c={C.peach} R={160} n={2} />}
    </Ladder> },
    { at: c("hook"), native: true, el: (t) => <CxHook t={t} b={bH} /> },
  ]);
} };
