// 02_setup — cues ctx…hook (dur 95.5 s). Montage of dated artifacts on a persistent paper-trail timeline, then the data build, 3 questions, 6 rounds.
// SFX: ctx transition ("?" → sheet flies to the trail) · zio paper_slide (2004 card) · bp85 ROLL 1.4 s off 0.4 (+85 bp/month) · deb blip ("?" + "argued ever since")
// · stock paper+gavel (card + gavel strike on "STOCK") · d45 ticking (45-day clock + counter) · bi paper_slide · nanc ding+pop (NANC ring) · nick pop
// · vote gavel · v232 verdict (232–198 bars to scale) · apps whoosh_digital (phone) · joke pop · n3878 ROLL 1.6 s off 0.5 · scan glitch (shake + dashed sheets)
// · y2026 record_scratch (2026 wobble) · n616 pill_down · senate impact_metal (gate) · denied stamp+error · range whoosh_tick · mid confirm (mint midpoint tick)
// · total ROLL 2.0 s (33,286) · bn cash (≈$2.5B ring) · price data_stream · three transition · qa/qb/qc punch · road whoosh · r1…r6 pop (Ladder) · hook riser.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { Pill, Svg, rp, lerp, C } from "../motifs";
import { Rings } from "../../orb2/figs/01";
import { ordered } from "../../bots/figs/10";
import { P1Study, P2Stock, P3Bi, P4Nanc, P5Vote, P6Apps, P7Reports, P8Senate, P9Range, P10Total, P11Three, P12Hook } from "../figs/02";

const ID = "02_setup";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const C02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  /** local beats for a spec starting at cue `s0`: items are "cue" names (prefixed ':') or [word, after-cue] pairs. */
  const B = (s0: string, items: (string | [string, string])[]) => items.map((x) => (typeof x === "string" ? c(x.slice(1)) : wt(x[0], c(x[1]))) - c(s0));
  const bA = B("ctx", [["question", "ctx"], ["paper", "ctx"], ["trail", "ctx"], ":zio", ["two", "zio"], ["study", "zio"], ":bp85", ["senators", "bp85"], ["beat", "bp85"], ["eighty-five", "bp85"], ["month", "bp85"], ":deb", ["argued", "deb"], ["ever", "deb"]]);
  const bB = B("stock", [["twelve", "stock"], ["obama", "stock"], ["signed", "stock"], ["stock", "stock"], ":d45", ["every", "d45"], ["forty-five", "d45"], ["days", "d45"]]);
  const bC = B("bi", [["twenty-three", "bi"], ["business", "bi"], ["counted", "bi"], ["seventy-eight", "bi"], ["members", "bi"], ["broke", "bi"], ["rules", "bi"]]);
  const bD = B("nanc", [["same", "nanc"], ["etf", "nanc"], ["launched", "nanc"], ["copies", "nanc"], ["congress", "nanc"], ":nick", ["nicknamed", "nick"], ["pelosi", "nick"]]);
  const bE = B("vote", [["july", "vote"], ["house", "vote"], ["voted", "vote"], ["ban", "vote"], ["buying", "vote"], ":v232", ["thirty-two", "v232"], ["ninety-eight", "v232"]]);
  const bF = B("apps", [["apps", "apps"], ["charge", "apps"], ["monthly", "apps"], ["fee", "apps"], ["send", "apps"], ["paperwork", "apps"], ":joke", ["subscription", "joke"], ["content", "joke"], ["government", "joke"], ["pdf", "joke"]]);
  const bG = B("n3878", [["downloaded", "n3878"], ["seventy-eight", "n3878"], ["reports", "n3878"], ["since", "n3878"], ":scan", ["scans", "scan"], ":y2026", ":n616", ["unreadable", "n616"], ["out", "n616"]]);
  const bH = B("senate", [["website", "senate"], ["blocked", "senate"], ["downloader", "senate"], ":denied"]);
  const bI = B("range", [["ranges", "range"], ["one", "range"], ["fifteen", "range"], ["dollars", "range"], ":mid", ["middle", "mid"]]);
  const bJ = B("total", [["trades", "total"], ":bn", ["half", "bn"], ["billion", "bn"], ":price", ["priced", "price"], ["s", "price"], ["hundred", "price"], ":hor", ["year", "hor"], ["later", "hor"]]);
  const bK = B("three", [["questions", "three"], ":qa", ["market", "qa"], ":qb", ["crashes", "qb"], ":qc", ["copy", "qc"], ["delay", "qc"]]);
  const bR = B("road", [":r1", ":r2", ":r3", ":r4", ":r5", ":r6"]);
  const bL = B("hook", [["one", "hook"], ["starts", "hook"], ["forty-five-day", "hook"], ["clock", "hook"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <P1Study t={t} b={bA} /> },
    { at: c("stock"), native: true, el: (t) => <P2Stock t={t} b={bB} /> },
    { at: c("bi"), native: true, el: (t) => <P3Bi t={t} b={bC} /> },
    { at: c("nanc"), native: true, el: (t) => <P4Nanc t={t} b={bD} /> },
    { at: c("vote"), native: true, el: (t) => <P5Vote t={t} b={bE} /> },
    { at: c("apps"), native: true, el: (t) => <P6Apps t={t} b={bF} /> },
    { at: c("n3878"), native: true, el: (t) => <P7Reports t={t} b={bG} /> },
    { at: c("senate"), native: true, el: (t) => <P8Senate t={t} b={bH} /> },
    { at: c("range"), native: true, el: (t) => <P9Range t={t} b={bI} /> },
    { at: c("total"), native: true, el: (t) => <P10Total t={t} b={bJ} /> },
    { at: c("three"), native: true, el: (t) => <P11Three t={t} b={bK} /> },
    { at: c("road"), native: true, el: (t) => <Ladder t={t} beats={bR}>
      <Rings x={600} y={500} t={t} at={0} c={C.peach} R={420} n={3} />
      <g opacity={rp(t, 0.25, 0.3)}><Pill x={1440} y={lerp(160, 110, rp(t, 0.25, 0.4))} s="6 rounds" bg={C.peach} size={40} /></g>
    </Ladder> },
    { at: c("hook"), native: true, el: (t) => <P12Hook t={t} b={bL} /> },
  ]);
} };
void Svg;
