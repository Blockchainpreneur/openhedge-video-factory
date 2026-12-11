// 02_setup — version one in twenty seconds, what the pros read, honesty (v2 not run), the blueprint, the 8-upgrade ladder (74.0 s).
// SFX: rec whoosh, cond roll, die glitch, vault metal, avg cash, twin pill_down, top riser+big reveal, months blip, world whoosh,
// aqr/fed/cftc paper, honest tapestop, blue laser, l1/l4/l8 punch, lq riser.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder8 } from "../story";
import { RecV1, TenCond, DieKids, Vault9, AvgTwin, Top100, World, AqrCard, FedCard, CftcCard, NotRun, Blueprint, Sources, MapPre, FirstOne } from "../figs/02";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["02_setup"].words;
const ID = "02_setup";
export const V02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const rec = { v: R("version", "rec"), tw: R("twenty", "rec") }; // 0.82 2.09
  const tc = { cond: c("cond") - c("ten"), land: R("thirty-six", "ten", c("cond")) + 0.3, pt: R("price-and-time", "ten", c("cond")) };
  const D = "die";
  const dk = { month: R("month", D), worst: R("worst", D), half: R("half", D), died: R("died", D), kids: c("kids") - c(D), ten: R("ten", D, c("kids")), child: R("children", D, c("kids")) };
  const vt = { surv: R("survivors", "vault"), nine: R("nine", "vault"), months: R("months", "vault"), year: R("twenty-six", "vault"), frozen: R("frozen", "vault") };
  const A = "avg";
  const av = { plus: R("plus", A), land: R("twenty-six", A), twin: c("twin") - c(A), twinLand: R("ninety-three", A, c("twin")) };
  const T = "top";
  const tp = { thirteen: R("thirteen", T), land: R("two", T, wt("thirteen", c(T))), months: c("months") - c(T), eight: R("eight", T, c("months")), nine: R("nine", T, c("months")) };
  const wd = { pros: R("pros", "world"), read: R("read", "world"), never: R("never", "world") };
  const Q = "aqr";
  const aq = { b67: R("trends", Q), land67: R("sixty-seven", Q) + 0.35, yrs: c("yrs") - c(Q), land137: R("thirty-seven", Q, c("yrs")) + 0.35 };
  const fd = { drift: R("drift", "fed"), ann: R("announcements", "fed") };
  const cf = { pos: R("positioning", "cftc"), year: R("nineteen", "cftc"), land: R("eighty-six", "cftc") + 0.25 };
  const hn = { run: R("run", "honest"), nobody: c("nobody") - c("honest") };
  const bl = R("blueprint", "blue");
  const rl = { num: R("number", "real"), bots: R("bots", "real"), paper: R("paper", "real"), open: R("open", "real") };
  const L = ["l1", "l2", "l3", "l4", "l5", "l6", "l7", "l8"].map((k) => c(k) - c("map"));
  const mp = { order: R("order", "map") };
  const lq = { first: R("first", "lq"), champ: R("champion", "lq") };
  return [
    // rec · WHOOSH: v1 swarm; "v1" on "version"; stopwatch + "20 s" on "twenty"
    { at: 0, native: true, el: (t) => <RecV1 t={t} bV={rec.v} bTw={rec.tw} /> },
    // ten/cond · 10 futures orbit + CME logo; ROLL: 136-tick ring, counter lands on "thirty-six"; "price & time conditions"
    { at: c("ten"), native: true, el: (t) => <TenCond t={t} bCond={tc.cond} bLand={tc.land} bPt={tc.pt} /> },
    // die/kids · GLITCH at 0; worst half coral → "50%" on "half"; best 10% mint on "ten"; children bud on "children"
    { at: c(D), native: true, el: (t) => <DieKids t={t} bMonth={dk.month} bWorst={dk.worst} bHalf={dk.half} bDied={dk.died} bKids={dk.kids} bTen={dk.ten} bChild={dk.child} /> },
    // vault · METAL: padlock slams at 0; survivors flow in; 9 months light from "nine"; "2026" on "twenty-six"; ice on "frozen"
    { at: c("vault"), native: true, el: (t) => <Vault9 t={t} bSurv={vt.surv} bNine={vt.nine} bMonths={vt.months} bYear={vt.year} bFrozen={vt.frozen} /> },
    // avg/twin · CASH: "$5,726" lands on "twenty-six"; PILL DOWN: twin "$93" on "ninety-three" (v1 · 2026)
    { at: c(A), native: true, el: (t) => <AvgTwin t={t} bPlus={av.plus} bLand={av.land} bTwin={av.twin} bTwinLand={av.twinLand} /> },
    // top/months · BIG REVEAL: top 100 gold ring; "$13,302" lands on "two"; 8 of 9 ring (blip) on "eight"
    { at: c(T), native: true, el: (t) => <Top100 t={t} bThirteen={tp.thirteen} bLand={tp.land} bMonths={tp.months} bEight={tp.eight} bNine={tp.nine} /> },
    // world · WHOOSH: three blank card outlines on "pros"/"read"; swarm dims + coral wall on "never"; "?"
    { at: c("world"), native: true, el: (t) => <World t={t} bPros={wd.pros} bRead={wd.read} bNever={wd.never} /> },
    // aqr/yrs · PAPER: AQR card, 67 on "sixty-seven" (+67-tick ring), "137 years" on "thirty-seven" (1880 → 2016 axis)
    { at: c(Q), native: true, el: (t) => <AqrCard t={t} b67={aq.b67} bLand67={aq.land67} bYrs={aq.yrs} bLand137={aq.land137} /> },
    // fed · PAPER: Fed logo + 8-tick year ring; 24 h window; drift arrow on "drift"; FOMC tick on "announcements"; +49 bp card
    { at: c("fed"), native: true, el: (t) => <FedCard t={t} bDrift={fd.drift} bAnn={fd.ann} /> },
    // cftc · PAPER: long/short half-rings, weekly ticks; card value rolls to 1986 on "eighty-six"
    { at: c("cftc"), native: true, el: (t) => <CftcCard t={t} bPos={cf.pos} bYear={cf.year} bLand={cf.land} /> },
    // honest/nobody · TAPESTOP: EMPTY dashed result frame; "v2: not run" on "run"; ghost frames + "nobody has"
    { at: c("honest"), native: true, el: (t) => <NotRun t={t} bRun={hn.run} bNobody={hn.nobody} /> },
    // blue · LASER: blueprint lattice draws across; 8 empty nodes; "blueprint" on "blueprint"
    { at: c("blue"), native: true, el: (t) => <Blueprint t={t} bBlue={bl} /> },
    // real · "v1 data" on "bots", "published papers" on "paper", flap opens on "open"
    { at: c("real"), native: true, el: (t) => <Sources t={t} bNum={rl.num} bBots={rl.bots} bPaper={rl.paper} bOpen={rl.open} /> },
    // map + l1…l8 · 8 dashed rings + "8"; order 1→8 on "order"; Ladder8 intro, one upgrade per cue (punches on l1/l4/l8)
    { at: c("map"), native: true, el: (t) => <><MapPre t={t} bOrder={mp.order} bL1={L[0]} beats={L} /><Ladder8 t={t} beats={L} /></> },
    // lq · RISER: ring 1 glows gold; crown on "champion"; "?"
    { at: c("lq"), native: true, el: (t) => <FirstOne t={t} bFirst={lq.first} bChamp={lq.champ} /> },
  ];
} };
