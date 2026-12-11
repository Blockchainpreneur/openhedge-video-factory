// 05_fake (37.1 s) — three ways to trade the box; the fake breakout (his favorite); risk a little for 3×, sometimes 8×.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ways, W1, W2, W3, Fake, Risk } from "../figs/05";

const ID = "05_fake";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const W05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const RC = (w: string, base: string, after: string) => wt(w, c(after)) - c(base);
  const ways = { three: RC("three", "ways", "ways"), ways: RC("ways", "ways", "ways"), to: RC("to", "ways", "ways"), box: RC("box", "ways", "ways") };
  const w1 = { buy: RC("buy", "w1", "w1"), bottom: RC("bottom", "w1", "w1"), sell: RC("sell", "w1", "w1"), top: RC("top", "w1", "w1") };
  const w2 = { real: RC("real", "w2", "w2"), breakout: RC("breakout", "w2", "w2"), close: RC("close", "w2", "w2"), outside: RC("outside", "w2", "w2"), retest: RC("retest", "w2", "w2"), go: RC("go", "w2", "w2") };
  const w3 = { three: RC("three", "w3", "w3"), favorite: RC("favorite", "w3", "w3"), world: RC("world", "w3", "w3") };
  const fk = {
    breaks: RC("breaks", "watch", "watch"), below: RC("below", "watch", "watch"), panics: RC("panics", "watch", "sell"), sells: RC("sells", "watch", "sell"),
    wait: c("wait") - c("watch"), sellers: RC("sellers", "watch", "back"), power: RC("power", "watch", "back"), climbs: RC("climbs", "watch", "back"), inside: RC("inside", "watch", "back"),
    trap: c("trap") - c("watch"), trapped: RC("trapped", "watch", "trap"), buys: RC("buys", "watch", "buy"),
    stopw: RC("stop", "watch", "stop"), fake: RC("fake", "watch", "stop"), tiny: RC("tiny", "watch", "stop"), up: c("up") - c("watch"), huge: RC("huge", "watch", "up"),
  };
  const risk = { risk: RC("risk", "risk", "risk"), little: RC("little", "risk", "risk"), three: RC("three", "risk", "risk"), sometimes: RC("sometimes", "risk", "risk"), eight: RC("eight", "risk", "risk") };
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ways t={t} b={ways} /> },
    { at: c("w1"), native: true, el: (t) => <W1 t={t} b={w1} /> },
    { at: c("w2"), native: true, el: (t) => <W2 t={t} b={w2} /> },
    { at: c("w3"), native: true, el: (t) => <W3 t={t} b={w3} /> },
    { at: c("watch"), native: true, el: (t) => <Fake t={t} b={fk} /> },
    { at: c("risk"), native: true, el: (t) => <Risk t={t} b={risk} /> },
  ]);
} };
