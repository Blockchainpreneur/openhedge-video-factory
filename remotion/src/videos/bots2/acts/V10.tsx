// 10_team — Upgrade 7, a team, not a king + MID CTA (dur 73.0 s).
// SFX cues: r (ladder), lived swell (skill ring + rings), basket (ring draws), eq (equal arcs + rings), rsz paper (card), dgu paper (card),
// none (coral "none better"), joke2 ding (÷ N slams), clone glitch (ghost clones shake), m88 pill_down (88.1% lands), bridge, agent (OpenHedge logo ALONE),
// funds (100 abstract dots), asym laser (sieve + convex payoff), plug2 (plug clicks), hook2 riser ("?").
// v2 not run: only geometry. Study numbers only on PaperCards (EXT.rsz, EXT.dgu). v1 number: 88.1% (SRC, Dec 2025). No fund logos, no code.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder8 } from "../story";
import { LogoAt } from "../../gpt2/media";
import { Top100, Asym } from "../../exits1/figs/09";
import { Plug } from "../../exits1/figs/01";
import { Rings } from "../../orb2/figs/01";
import { Agent09 } from "../../bots/figs/09";
import { ordered } from "../../bots/figs/10";
import { Svg, Pill, rp, POS, C } from "../../bots/motifs";
import { Lesson10, Basket10, Combine10, OneN10, Clones10, Mono10, First10, Bridge10, Hook10 } from "../figs/10";

const ID = "10_team";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const V10: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const OH = (t: number) => <LogoAt slug="openhedge" t={t} at={-1} x={1590} y={100} h={50} />;
  const fl = c("asym");
  return ordered(ID, [
    // r · Ladder8, upgrade 7 lit
    { at: 0, native: true, el: (t) => <Ladder8 t={t} step={7} /> },
    // v1/lived · "v1 · real lesson"; swarm on "lesson"; SWELL on lived (skill ring + rings); mint on "population"; crown struck on "not", dims on "champion"
    { at: c("v1"), native: true, el: (t) => <Lesson10 t={t} b={[R("lesson", "v1"), c("lived") - c("v1"), R("population", "v1"), R("not", "v1", "lived"), R("champion", "v1", "lived")]} /> },
    // basket/niche/eq · lattice; basket ring on "basket"; one elite per niche on niche → fly to ring; equal arcs + rings on eq; crown struck on "favorites"
    { at: c("basket"), native: true, el: (t) => <Basket10 t={t} b={[R("basket", "basket"), c("niche") - c("basket"), c("eq") - c("basket"), R("favorites", "basket")]} /> },
    // rsz/cons · PaperCard Rapach · Strauss · Zhou 2010; forecasts merge on "combining"; "out-of-sample"; rings on "gains"; time ticks on cons
    { at: c("rsz"), native: true, el: (t) => <Combine10 t={t} b={[R("combining", "rsz"), R("out-of-sample", "rsz"), R("gains", "rsz"), c("cons") - c("rsz")]} /> },
    // dgu/none/joke/joke2 · PaperCard DeMiguel · Garlappi · Uppal "14"; 14 rings on "fourteen"; 1/N wheel on "splitting"; coral "none better"; spin on joke; DING ÷ N on joke2
    { at: c("dgu"), native: true, el: (t) => <OneN10 t={t} b={[R("fourteen", "dgu"), R("splitting", "dgu"), c("none") - c("dgu"), c("joke") - c("dgu"), c("joke2") - c("dgu"), R("n.", "dgu", "joke2")]} /> },
    // clone · GLITCH ghost clones; wired on "combining"; "clones"; merge into one on "nothing"
    { at: c("clone"), native: true, el: (t) => <Clones10 t={t} b={[R("combining", "clone"), R("clones", "clone"), R("nothing", "clone")]} /> },
    // m88 · PILL_DOWN: 88.1% (v1, Dec 2025) lands on "percent"; collapse to one dot on "one", "= 1 bot" on "bot"; costume shells on "costume"
    { at: c("m88"), native: true, el: (t) => <Mono10 t={t} b={[R("percent", "m88"), R("one", "m88"), R("bot", "m88"), R("costume", "m88")]} /> },
    // first · ladder rings: ring 2 (gene pool) lights on "gene"; "comes first" on "first"
    { at: c("first"), native: true, el: (t) => <First10 t={t} b={[R("gene", "first"), R("first", "first")]} /> },
    // bridge/many · one gold dot "1 opinion" → "= a bet"; burst of many coloured sources on many; colours on "different"; ring "= a portfolio"
    { at: c("bridge"), native: true, el: (t) => <Bridge10 t={t} b={[R("opinion", "bridge"), R("bet", "bridge"), c("many") - c("bridge"), R("different", "bridge", "many"), R("portfolio", "bridge", "many")]} /> },
    // agent · MID CTA: OpenHedge logo ALONE on "OpenHedge" + agent orbit; "founder" on "founded" (Agent09's star beats never fire: 99)
    { at: c("agent"), native: true, el: (t) => <><Agent09 t={t} b={[R("agent", "agent"), R("founded", "agent"), 99, 99]} />
      <Svg><Pill x={960} y={600} s="the agent" bg={C.peach} size={32} o={rp(t, R("agent", "agent"))} /></Svg>
      <LogoAt slug="openhedge" t={t} at={R("openhedge", "agent")} x={860} y={300} h={80} /></> },
    // funds · 100 abstract dots = top 100 hedge funds (no fund logos), "100" lands on "hundred"; filter lines from "filters"
    { at: c("funds"), native: true, el: (t) => <><Top100 t={t} b={[R("hundred", "funds")]} />{OH(t)}</> },
    // asym · LASER: the sieve drops on the cue; convex payoff on "asymmetric"; "hard rules" on "hard"
    { at: fl, native: true, el: (t) => <><Asym t={t} b={[R("asymmetric", "asym")]} /><Svg><Rings x={510} y={330} t={t} at={0} c={POS} R={320} n={3} /><Pill x={510} y={680} s="hard rules" bg={POS} size={32} o={rp(t, R("hard", "asym"))} /></Svg>{OH(t)}</> },
    // plug · "</>" struck on "code"; PLUG clicks right on plug2; line runs on "in"; rings on the spoken "plug"
    { at: c("plug"), native: true, el: (t) => <><Plug t={t} click={c("plug2") - c("plug") + 0.04} bRun={R("in.", "plug", "plug2")} bCode={R("code", "plug")} />
      <Svg><Rings x={1060} y={440} t={t} at={R("plug", "plug", "plug2")} c={POS} R={380} n={3} /></Svg>{OH(t)}</> },
    // hook/hook2 · team ring; month strip with EMPTY dashed future slots on "future"; "?" in them on "seen"; RISER: big "?" on hook2
    { at: c("hook"), native: true, el: (t) => <Hook10 t={t} b={[R("team", "hook"), R("future", "hook", "hook2"), R("seen", "hook", "hook2"), c("hook2") - c("hook")]} /> },
  ]);
} };
