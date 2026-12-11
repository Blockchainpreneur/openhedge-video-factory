// 03_turtles (32.1 s) — scan → 23 (21 + 2) → clerk / musician / chess player cards → empty slots → training → THE TURTLE TRADERS → 5 years → $175,000,000 (story) → Parker → Dennis won → "?".
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Turtles03 } from "../figs/03";

const ID = "03_turtles";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const B = {
    total1: wt("total", 0), beginners: wt("beginners", 0),
    picked: wt("picked", c("count")), tw1: wt("twenty-one", c("count")), men: wt("men", c("count")), two: wt("two", c("count")), women: wt("women", c("count")),
    clerk: c("clerk"), clerkW: wt("clerk", c("clerk")), music: c("music"), musicW: wt("musician", c("music")), chess: c("chess"), chessW: wt("chess", c("chess")),
    none: c("none"), no: wt("no", c("none")), idea: wt("idea", c("none")), trade1: wt("trade", c("none")),
    train: c("train"), trained: wt("trained", c("train")), then: wt("then", c("train")), trade2: wt("trade", c("train")),
    name: c("name"), world: wt("world", c("name")), turtle: wt("turtle", c("name")), traders: wt("traders", c("name")),
    five: c("five"), years: wt("years", c("five")), ended: wt("ended", c("five")),
    total: c("total"), story: wt("story", c("total")), those: wt("those", c("total")), one: wt("one", c("total")), sev: wt("seventy-five", c("total")), mil: wt("million", c("total")), dollars: wt("dollars", c("total")),
    parker: c("parker"), jerry: wt("jerry", c("parker")), run: wt("run", c("parker")), fund: wt("fund", c("parker")),
    won: c("won"), dennis2: wt("dennis", c("won")), wonW: wt("won", c("won")), bet: wt("bet", c("won")),
    how: c("how"), earth: wt("earth", c("how")), teach: wt("teach", c("how")),
  };
  return [{ at: 0, native: true, el: (t) => <Turtles03 t={t} B={B} /> }];
} };
