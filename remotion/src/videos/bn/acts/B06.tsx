import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Tests5 } from "../story";
import { LogoAt } from "../../gpt2/media";
import { Twins06, K2000, Need5, Predict06, Three06, Joke06, Grid10, Port06, P300, Raffle06, Btc06, Eleven06, Interest06, Where06 } from "../figs/06";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["06_luck"].words;
// 06_luck — cues: t3 twin same rnd k2 know five predict nq sp gold joke ten zero port k300 med nine one10 raffle btc b48 but half interest where.
// SFX hits: rnd (dice → the button is pressed on "random", twins fan out), zero (crash → "0 / 10" lands), b48 (ding → Bitcoin's dots rise).
const ID = "06_luck";
export const B06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const twin = c("twin"), same = c("same"), rnd = c("rnd"), k2 = c("k2"), know = c("know"), five = c("five"), predict = c("predict");
  const nq = c("nq"), sp = c("sp"), gold = c("gold"), joke = c("joke"), ten = c("ten"), zero = c("zero"), port = c("port"), k300 = c("k300"), med = c("med");
  const nine = c("nine"), one10 = c("one10"), raffle = c("raffle"), btc = c("btc"), b48 = c("b48"), but = c("but"), half = c("half"), interest = c("interest"), where = c("where");
  return [
    // t3 · the ladder, test 3 lit
    { at: 0, native: true, el: (t) => <Tests5 t={t} step={3} /> },
    // twin · the real trade + its random twin; same ×4 pills; rnd · the button pressed on "random", twins fan out; "breakout"
    { at: twin, native: true, el: (t) => <Twins06 t={t} b={[wt("trade", twin) - twin, wt("twin", twin) - twin, wt("market", same) - twin, wt("direction", same) - twin,
      wt("holding", same) - twin, wt("costs", same) - twin, rnd - twin, wt("random", rnd) - twin, wt("breakout", rnd) - twin]} /> },
    // k2 · 2,000 twins (lands on "thousand"), per market
    { at: k2, native: true, el: (t) => <K2000 t={t} b={[wt("thousand", k2) - k2, wt("twins", k2) - k2, wt("market", k2) - k2]} /> },
    // know · bell of twins, breakout far right; five · "< 5%" threshold + coral tail
    { at: know, native: true, el: (t) => <Need5 t={t} b={[wt("knows", know) - know, wt("almost", know) - know, five - know, wt("five", five) - know]} /> },
    // predict · "?" + three empty slots
    { at: predict, native: true, el: (t) => <Predict06 t={t} b={[wt("often", predict) - predict]} /> },
    // nq / sp / gold · 61 % / 49 % / 84 % on the spoken numbers
    { at: nq, native: true, el: (t) => <Three06 t={t} b={[0, wt("sixty-one", nq) - nq, sp - nq, wt("forty-nine", sp) - nq, gold - nq, wt("eighty-four", gold) - nq]} /> },
    // joke · the button doesn't know what gold is
    { at: joke, native: true, el: (t) => <Joke06 t={t} b={[wt("button", joke) - joke, wt("know", joke) - joke, wt("gold", joke) - joke]} /> },
    // ten · ten dot plots, all coral; zero · "0 / 10" (crash)
    { at: ten, native: true, el: (t) => <Grid10 t={t} b={[wt("markets", ten) - ten, zero - ten, wt("beat", zero) - ten]} /> },
    // port · the whole account, his sizing, random entries
    { at: port, native: true, el: (t) => <Port06 t={t} b={[wt("account", port) - port, wt("sizing", port) - port, wt("random", port) - port]} /> },
    // k300 · 300 portfolios → median 24.2 % → breakout 33.5 %, +9 pts → 9.7 % did better
    { at: k300, native: true, el: (t) => <P300 t={t} b={[wt("hundred", k300) - k300, wt("portfolios", k300) - k300, wt("median", med) - k300, wt("two", med) - k300,
      wt("breakout", nine) - k300, wt("nine", nine) - k300, wt("nine", one10) - k300, wt("seven", one10) - k300, wt("better", one10) - k300]} /> },
    // raffle · not proof, a raffle
    { at: raffle, native: true, el: (t) => <Raffle06 t={t} b={[wt("proof", raffle) - raffle, wt("raffle", raffle) - raffle]} /> },
    // btc · Bitcoin logo; b48 · dots rise (ding), 4.8 % on "four", passes on "runs"
    { at: btc, native: true, el: (t) => <><Btc06 t={t} b={[0, b48 - btc, wt("breakout", b48) - btc, wt("four", b48) - btc, wt("runs", b48) - btc]} />
      <LogoAt slug="bitcoin" t={t} at={wt("bitcoin", btc) - btc} x={960} y={170} h={100} /></> },
    // but / half · 11 markets × 5 % = 0.55
    { at: but, native: true, el: (t) => <Eleven06 t={t} b={[wt("eleven", but) - but, wt("luck", half) - but, wt("half", half) - but]} /> },
    // interest · Bitcoin: interesting, not proven
    { at: interest, native: true, el: (t) => <><Interest06 t={t} b={[wt("interesting", interest) - interest, wt("not", interest) - interest]} />
      <LogoAt slug="bitcoin" t={t} at={wt("bitcoin", interest) - interest} x={960} y={380} h={170} /></> },
    // where · "?" with the drift rising behind it on "money"
    { at: where, native: true, el: (t) => <Where06 t={t} b={[wt("money", where) - where]} /> },
  ];
} };
