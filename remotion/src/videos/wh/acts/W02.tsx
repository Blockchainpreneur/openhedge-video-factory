import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder, QMark } from "../story";
import { LogoAt } from "../../gpt2/media";
import { Rings } from "../../orb2/figs/01";
import { Svg, Pill, W, rp } from "../motifs";
import { POS, NEG } from "../../../style/tokens";
import { WhaleCopy } from "../figs/01";
import { PubOrbits, Radar02, Bots02, NoNeed, Follow02, Minus3, Tested, Download02 } from "../figs/02";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["02_setup"].words;
// 02_setup — cues pub every bal plan find copy bots dash need strat follow fund check test dl best watch you five l1..l5 sq (dur 54.8 s). SFX: copy click, five whoosh.
const ID = "02_setup";
export const W02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  const pub = { pub: R("public", "pub"), on: [R("trade", "pub", c("every")), R("position", "pub", c("every")), R("liquidation", "pub", c("every")), R("account", "pub", c("bal"))], live: R("live", "pub", c("bal")), chain: R("blockchain", "pub", c("bal")) }; // 2.02 | 3.21 4.19 5.38 6.88 | 8.15 9.27
  const pl = { plan: R("simple", "plan"), find: R("find", "plan", c("find")), win: R("winning", "plan", c("find")) }; // 2.17 3.29 4.26
  const bt = { tg: R("telegram", "bots"), bots: R("bots", "bots"), dash: R("smart-money", "bots", c("dash")), needle: R("dashboards", "bots", c("dash")) }; // 0.45 0.97 1.57 2.17
  const nn = { s1: R("needed", "need"), g2: R("strategy", "need", c("strat")), s2: R("needed", "need", c("strat")) }; // 0.90 1.72 2.24
  const fo = { fol: R("follow", "follow"), prov: R("proved", "follow"), doit: R("do", "follow", wt("can", c("follow"))) }; // 0.23 1.57 2.17
  const fu = { on: [R("hedge", "fund"), R("fund", "fund"), R("model", "fund")], strike: [R("hedge", "fund", wt("minus", c("fund"))), R("fund", "fund", wt("minus", wt("hedge", wt("minus", c("fund"))))), R("checking", "fund", c("check"))] }; // .30 .60 .75 | 1.84 3.00 4.72
  const ts = R("tested", "test"); // 0.79
  const dl = { dl: R("downloaded", "dl"), hist: R("history", "dl"), every: R("every", "dl"), hl: R("hyperliquids", "dl"), lb: R("leaderboard", "dl"), best: R("best", "dl", c("best")), ex: R("exchange", "dl", c("best")) }; // .29 1.57 2.46 3.58 4.56 6.16 7.17
  const wa = { w: R("watched", "watch"), you: R("anyone", "watch", c("you")), them: R("them", "watch", wt("copying", c("you"))) }; // .23 2.36 3.39
  const five = c("five"); const beats = ["l1", "l2", "l3", "l4", "l5"].map((k) => c(k) - five); const sq = c("sq") - five; const least = R("least", "five", c("sq")); // 1.20 2.25 3.22 4.44 5.39 | 6.68 10.02
  return [
    // pub/every/bal · logo core; broadcast on "public"; rings on trade / position / liquidation / account; "live"; blocks on "blockchain"
    { at: 0, native: true, el: (t) => <><PubOrbits t={t} bPub={pub.pub} on={pub.on} bLive={pub.live} bChain={pub.chain} /><LogoAt slug="hyperliquid" t={t} at={0} x={860} y={460} h={64} /></> },
    // plan/find · field at 0; find → copy pills on "simple"; radar sweep on "find"; gold winners + pill on "winning"
    { at: c("plan"), native: true, el: (t) => <Radar02 t={t} bPlan={pl.plan} bFind={pl.find} bWin={pl.win} /> },
    // copy · CLICK: the copier draws under the whale on "copy"
    { at: c("copy"), native: true, el: (t) => <Svg><WhaleCopy t={t} bCopy={0} dW={-1.2} /><Rings x={360} y={496} t={t} at={0} c={POS} R={200} n={3} /></Svg> },
    // bots/dash · paper plane on "Telegram", message dots on "bots"; gauges on "smart-money", needles on "dashboards"
    { at: c("bots"), native: true, el: (t) => <Bots02 t={t} bTg={bt.tg} bBots={bt.bots} bDash={bt.dash} bNeedle={bt.needle} /> },
    // need/strat · candles struck on "needed"; lattice on "strategy", struck on "needed"
    { at: c("need"), native: true, el: (t) => <NoNeed t={t} bS1={nn.s1} bG2={nn.g2} bS2={nn.s2} /> },
    // follow · leader climbs; followers on "follow"; track ring + check on "proved"; rings on "do"
    { at: c("follow"), native: true, el: (t) => <Follow02 t={t} bFol={fo.fol} bProv={fo.prov} bDo={fo.doit} /> },
    // fund/check · hedge / fund / checks rings land; struck on "hedge", "fund", "checking"
    { at: c("fund"), native: true, el: (t) => <Minus3 t={t} on={fu.on} strike={fu.strike} /> },
    // test · Lissajous scope; "test" pill on "tested"
    { at: c("test"), native: true, el: (t) => <Tested t={t} bTest={ts} /> },
    // dl/best · field fills from "downloaded"; history ring; flash on "every"; logo on "Hyperliquid's"; pill on "leaderboard"; gold on "best"; rings on "exchange"
    { at: c("dl"), native: true, el: (t) => <><Download02 t={t} bDl={dl.dl} bHist={dl.hist} bEvery={dl.every} bLb={dl.lb} bBest={dl.best} bEx={dl.ex} /><LogoAt slug="hyperliquid" t={t} at={dl.hl} x={300} y={460} h={60} /></> },
    // watch/you · the whale draws on "watched"; the copier on "anyone"; rings on "them"
    { at: c("watch"), native: true, el: (t) => <Svg><WhaleCopy t={t} bCopy={wa.you} dW={wa.w} /><Rings x={1560} y={360} t={t} at={wa.them} c={POS} R={160} n={2} /></Svg> },
    // five · WHOOSH: "5 tests" + 5 dots; ladder intro on l1..l5; "?" beside test 5 on "sq"; rings on "least"
    { at: five, native: true, el: (t) => <Ladder t={t} beats={beats}>
        <g opacity={rp(t, 0, 0.3)}><Pill x={960} y={110} s="5 tests" size={32} /></g>
        {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={1080 + k * 40} cy={160} r={6} fill={t >= beats[k] ? "#fff" : W(0.3)} opacity={rp(t, k * 0.1, 0.3)} />)}
        {t >= sq && <QMark t={t} at={sq} x={1470} y={712} size={120} fs={false} />}
        {t >= least && <Rings x={640} y={500} t={t} at={least} c={NEG} R={420} n={3} />}
      </Ladder> },
  ];
} };
