// 02_setup — what the bots are (46.7 s). SFX: r transition, rules lock-in, die thud, kids sparkle, six sweep, born boom, vault clunk, nine opens,
// unseen "?" ticks, mine tag, mine2 stamp (ESTIMATE), ask marker, hook riser (1 · 100 · ALL).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Intro, RuleRing, Evolve, Years, Born, Vault, NineQ, Mine, Mine2, Ask, Hook } from "../figs/02";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["02_setup"].words;
const ID = "02_setup";
export const W02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const it = { what: R("what", "r"), these: R("these", "r"), bots: R("bots", "r"), are: R("are", "r"), magic: wt("magic", c("what")) - c("r"), notAI: wt("artificial", c("what")) - c("r"), ai: wt("intelligence", c("what")) - c("r"), rules: R("rules", "r", c("rules") - 1.2) };
  const rr = { each: R("each", "rules"), slots: [R("short", "rules"), R("set", "rules"), R("trading", "rules"), R("rules", "rules")], sim: R("simulated", "rules"), real: R("real", "rules"), fees: R("fees", "rules") };
  const ev = { month: R("month", "die"), worst: R("worst", "die"), died: R("died", "die"), best: R("best", "die"), kids: c("kids") - c("die"), mut: R("mutations", "die"), evo: R("evolution", "die"), minus: R("minus", "die"), pat: R("patience", "die") };
  const yr = { ran: R("ran", "six"), from: R("twenty", "six"), to: R("twenty-five", "six") };
  const bn = { cnt: 0, land: R("million", "born"), bots: R("bots", "born"), born: R("born", "born") };
  const vt = { exp: R("experiment", "vault"), froze: R("froze", "vault"), dec: R("december", "vault"), yr: R("twenty-five", "vault") };
  const nq = { let: R("let", "nine"), nine: R("nine", "nine", c("nine") + 0.5), unseen: c("unseen") - c("nine"), seen: R("seen", "unseen") + c("unseen") - c("nine") };
  const mn = { these: R("these", "mine"), numbers: R("numbers", "mine"), not: R("not", "mine"), mine: R("mine", "mine", wt("not", c("mine"))) };
  const m2 = { mine: R("mine", "mine2"), later: R("later", "mine2"), est: R("estimates", "mine2"), lab: R("labelled", "mine2") };
  const ak = { only: R("only", "ask"), judged: R("judged", "ask"), fairly: R("fairly", "ask"), months: R("months", "ask"), seen: R("seen", "ask") };
  const hk = { nine: R("nine", "hook"), one: R("one", "hook"), q: R("question", "hook"), how: R("how", "hook"), many: R("many", "hook"), bots: R("bots", "hook"), fol: R("follow", "hook") };
  return [
    // r/what/rules-word · bot glyph draws; "magic" struck on "magic"; "AI" struck on "intelligence"; RULES lands on "Rules"
    { at: 0, native: true, el: (t) => <Intro t={t} b={it} /> },
    // rules · 4-slot ring (market · condition · direction · hold) lights on short/set/trading/rules; price line on "real"; fee notches on "fees"
    { at: c("rules"), native: true, el: (t) => <RuleRing t={t} b={rr} /> },
    // die/kids/nat · worst fade coral; best breed children with mutation sparks; evolution cycle + "− patience" struck
    { at: c("die"), native: true, el: (t) => <Evolve t={t} b={ev} /> },
    // six · six generations 2020 → 2025, cursor sweeps with the spoken years
    { at: c("six"), native: true, el: (t) => <Years t={t} b={yr} /> },
    // born · 37,000,000 lands on "million" and holds; birth flashes
    { at: c("born"), native: true, el: (t) => <Born t={t} b={bn} /> },
    // vault · swarm freezes, ring closes, padlock shuts on "froze"; "Dec 2025"
    { at: c("vault"), native: true, el: (t) => <Vault t={t} b={vt} /> },
    // nine/unseen · nine tiles open one by one, then each shows "?"
    { at: c("nine"), native: true, el: (t) => <NineQ t={t} b={nq} /> },
    // mine · "the experiment's numbers" tag; "mine" struck out on "not mine"
    { at: c("mine"), native: true, el: (t) => <Mine t={t} b={mn} /> },
    // mine2 · "later" arrow; EMPTY dashed estimate frame + ESTIMATE tag from "estimates"; "labelled"
    { at: c("mine2"), native: true, el: (t) => <Mine2 t={t} b={m2} /> },
    // ask · judge marker slides to the nine unseen months ("already over")
    { at: c("ask"), native: true, el: (t) => <Ask t={t} b={ak} /> },
    // hook · nine tiles, "?" over the swarm, pills 1 · 100 · ALL
    { at: c("hook"), native: true, el: (t) => <Hook t={t} b={hk} /> },
  ];
} };
