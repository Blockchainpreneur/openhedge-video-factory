import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ctx, BI, Fees, Game, TSCard, TS168, TS333, Paper, P97, Course, Who, Plan, Sim, Claims, Guru, Flow, Rules, Road, CoinQ } from "../figs/02";
// 02_setup — context montage → viewer's two claims → guru triangle → how it works → Topstep 50K rules → 5 tests (dur 134.5 s).
// SFX hits: bi/ts/paper card slides in · fees cash (coins flow) · game crack · ts168/ts333 ROLL 1.40 · p97 slam · course scratch (shake)
// · who transition · c1 coin drop · c2 zap · guru whoosh (nodes fly in) · pays zap · notidiots gavel (strike) · fee coin · pass target pill
// · fail glitch (shake + reset) · retry coral loop · capped floor slam · r49…r5 row punches · t1…t5 node pops · coin slam.
const ID = "02_setup";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const P02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const W = (w: string, from: string, base: string) => wt(w, c(from)) - c(base); // word after cue `from`, relative to cue `base`
  const bi: [number, number] = [R("twelve-billion", "bi"), R("industry", "bi")];
  const fees: [number, number] = [R("ten", "fees"), R("fees", "fees")];
  const game: [number, number] = [R("blow", "game"), R("just", "game")];
  const t168: [number, number] = [R("evaluations", "ts168"), R("completed", "ts168")];
  const t333: [number, number] = [R("funded", "ts333"), R("payout", "ts333")];
  const paper: [number, number, number, number] = [R("brazilian", "paper"), R("futures", "paper"), R("three", "paper"), R("days", "paper")];
  const p97: [number] = [R("lost", "p97")];
  const course: [number] = [R("claim", "course")];
  const who: [number, number, number, number] = [R("viewer", "who"), R("question", "who"), R("too", "who"), R("tested", "who")];
  const plan: [number, number, number, number] = [R("strategies", "plan"), R("accounts", "plan"), R("payouts", "plan"), R("years", "plan")];
  const sim: [number, number, number, number] = [R("almost", "sim"), R("coin-flip", "sim"), R("profit", "sim"), R("fourteen", "sim")];
  const two: [number, number, number, number, number] = [c("c1") - c("two"), W("money", "c1", "two"), c("c2") - c("two"), W("regularly", "c2", "two"), R("two", "two")];
  const g0 = c("guru"); const G = (cue: string) => c(cue) - g0;
  const guru = { course1: G("course1"), guru: W("guru", "course1", "guru"), you: W("you", "course1", "guru"), course: W("course", "course1", "guru"),
    sponsors: W("sponsors", "sponsor", "guru"), pays: G("pays"), teach: W("teach", "pays", "guru"), take: W("take", "pays", "guru"), money: W("money", "pays", "guru"),
    idiots: G("idiots"), course2: G("course2"), notidiots: G("notidiots"), hold: G("hold") };
  const h0 = c("how"); const H = (cue: string) => c(cue) - h0;
  const flow = { fee: H("fee"), sim: W("simulated", "fee", "how"), pass: H("pass"), profit: W("profit", "pass", "how"), lose: W("lose", "pass", "how"), passW: W("pass", "pass", "how"),
    funded: H("funded"), pays: W("pays", "funded", "how"), interview: H("interview"), monthly: W("monthly", "interview", "how"), fail: H("fail"), closed: W("closed", "fail", "how"),
    retry: H("retry"), attempt: W("attempt", "retry", "how"), cap: H("cap"), capped: H("capped"), feeW: W("fee", "capped", "how") };
  const r0 = c("topstep"); const T = (cue: string) => c(cue) - r0;
  const rules = { account: W("fifty-thousand", "topstep", "topstep"), october: W("october", "topstep", "topstep"), r49: T("r49"), r3k: T("r3k"), r2k: T("r2k"),
    trails: W("trails", "r2k", "topstep"), rhalf: T("rhalf"), r5: T("r5"), once: W("once", "r5", "topstep") };
  const d0 = c("road"); const road = { beats: ["t1", "t2", "t3", "t4", "t5"].map((k) => c(k) - d0), hook: c("hook") - d0, insult: W("insulting", "hook", "road"), end: c("coin") - d0 };
  const coin: [number] = [R("paid", "coin")];
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ctx t={t} /> },
    { at: c("bi"), native: true, el: (t) => <BI t={t} b={bi} /> },
    { at: c("fees"), native: true, el: (t) => <Fees t={t} b={fees} /> },
    { at: c("game"), native: true, el: (t) => <Game t={t} b={game} /> },
    { at: c("ts"), native: true, el: (t) => <TSCard t={t} /> },
    { at: c("ts168"), native: true, el: (t) => <TS168 t={t} b={t168} /> },
    { at: c("ts333"), native: true, el: (t) => <TS333 t={t} b={t333} /> },
    { at: c("paper"), native: true, el: (t) => <Paper t={t} b={paper} /> },
    { at: c("p97"), native: true, el: (t) => <P97 t={t} b={p97} /> },
    { at: c("course"), native: true, el: (t) => <Course t={t} b={course} /> },
    { at: c("who"), native: true, el: (t) => <Who t={t} b={who} /> },
    { at: c("plan"), native: true, el: (t) => <Plan t={t} b={plan} /> },
    { at: c("sim"), native: true, el: (t) => <Sim t={t} b={sim} /> },
    { at: c("two"), native: true, el: (t) => <Claims t={t} b={two} /> },
    { at: c("guru"), native: true, el: (t) => <Guru t={t} b={guru} /> },
    { at: c("how"), native: true, el: (t) => <Flow t={t} b={flow} /> },
    { at: c("topstep"), native: true, el: (t) => <Rules t={t} b={rules} /> },
    { at: c("road"), native: true, el: (t) => <Road t={t} {...road} /> },
    { at: c("coin"), native: true, el: (t) => <CoinQ t={t} b={coin} /> },
  ]);
} };
