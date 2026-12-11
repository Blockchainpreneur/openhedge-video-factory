import React from "react";
import type { Act } from "./index";
import { mkWt } from "./wt";
import { Roadmap, Riddle } from "../story";
import { BothFall, PowersTen, Spreads98, NobelBS, Shatter, FedNet, Steamroller } from "../../carry2/figs/07";
import { OneNode3, FtxCrack, Organized, NotCollateral, TailPrice, BackToStart, RiddleMarks } from "../figs/08";

const wt = mkWt("08_ftx");
// 08_ftx — cues: step assume nov both organized wall y98 nobel loss banks cred nickels price back q q2 whyq
// Strong hits: nov (FTX flash, cue + 0.3), loss (the disc shatters, cue + 0.3), whyq (the "?" burst, cue + 0.2). The Riddle is ONE spec from q to the end.
export const K08: Act = { id: "08_ftx", build: (c) => {
  const R = (w: string, cue: string, from = cue) => wt(w, c(cue)) - c(from);
  const Q = (w: string, cue: string) => wt(w, c(cue)) - c("q");
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={6} /> },
    // the trade assumes one thing: the exchange pays you
    { at: c("assume"), native: true, el: (t) => <OneNode3 t={t} b={[R("exchange", "assume"), R("pays", "assume")]} /> },
    // Nov 2022: FTX stopped paying anyone (strong hit)
    { at: c("nov"), native: true, el: (t) => <FtxCrack t={t} b={[0.3, R("stopped", "nov"), R("anyone", "nov")]} /> },
    // perfectly hedged, lost both halves
    { at: c("both"), native: true, el: (t) => <BothFall t={t} b={[R("perfectly", "both"), R("lost", "both")]} /> },
    // a very organized way to lose everything
    { at: c("organized"), native: true, el: (t) => <Organized t={t} b={[R("not", "organized"), R("organized", "organized"), R("everything", "organized")]} /> },
    // Wall Street, more zeros
    { at: c("wall"), native: true, el: (t) => <PowersTen t={t} /> },
    // 1998: LTCM, small steady spreads
    { at: c("y98"), native: true, el: (t) => <Spreads98 t={t} b={[R("long-term", "y98"), R("small", "y98")]} /> },
    // Myron Scholes and Robert Merton, Nobel 1997
    { at: c("nobel"), native: true, el: (t) => <NobelBS t={t} b={[R("myron", "nobel"), R("robert", "nobel"), R("nobel", "nobel"), R("before", "nobel")]} /> },
    // ~$4.6 billion in a few months (strong hit: the disc shatters at cue + 0.3, the counter lands on 4.6 and holds)
    { at: c("loss"), native: true, el: (t) => <Shatter t={t} b={[0.55, R("few", "loss")]} /> },
    // the New York Fed + 14 banks
    { at: c("banks"), native: true, el: (t) => <FedNet t={t} b={[R("fed", "banks"), R("fourteen", "banks")]} /> },
    // credentials are not collateral
    { at: c("cred"), native: true, el: (t) => <NotCollateral t={t} b={[R("not", "cred")]} /> },
    // nickels in front of a steamroller
    { at: c("nickels"), native: true, el: (t) => <Steamroller t={t} b={R("steamroller", "nickels")} /> },
    // a backtest can't price that risk. You have to.
    { at: c("price"), native: true, el: (t) => <TailPrice t={t} b={[R("can't", "price"), R("you", "price")]} /> },
    // back to the start
    { at: c("back"), native: true, el: (t) => <BackToStart t={t} b={[R("start", "back")]} /> },
    // the impossible question, held through q, q2, whyq (no bang)
    { at: c("q"), native: true, el: (t) => <><Riddle t={t} /><RiddleMarks t={t} b={[Q("collected", "q"), Q("lost", "q"), c("q2") - c("q") + 0.2, Q("never", "q2"), c("whyq") - c("q") + 0.2]} /></> },
  ];
} };
