// 11_taco — Q6 "The TACO trade" (dur 83.8 s). SFX hits:
// s6 big_reveal (ladder rung 6, peach rings+rays) · ft card (FT card slides in + shutter flash) · dip drop_bass (coral shock rings + shake at the dip bottom)
// · n48 pop_bubble_multi (48 neutral slots spring in, "48" counts) · p114 riser_1s(end)+cash (5 day cells charge for 1 s → mint rings + gold rays, bar grows)
// · p77 pill_up ("positive" rises, ring fills) · luck4 verdict ("luck 4%" slams) · luck11 pill_down ("luck 11%" drops) · surv stamp (seal slams + shake)
// · h1 pill_up ("2025 H1" rises) · h4 drop_tapestop (bars sink+wobble, coral arrow down) · hook riser_2s(end) (peach rings converge 2 s → "?" bursts).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Q11, Name11, Idea11, Rule11, N4811, Bars11, D2011, Some11, Meme11, Wear11, Used11, Hook11 } from "../figs/11";

const ID = "11_taco";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const T11: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const name = rel("name", [["always", "name"], ["chickens", "name"], ["out", "name"], "ft", ["acronym", "ft"]]);
  const idea = rel("idea", [["tariff", "idea"], ["post", "idea"], ["knocks", "idea"], ["down", "idea"], "dip", ["buy", "dip"], "walk", ["walked", "walk"]]);
  const rule = rel("test", [["tested", "test"], ["tariff", "rule"], ["china", "rule"], ["drop", "rule"], ["twice", "rule"], ["hour", "rule"]]);
  const n48 = rel("n48", [["them", "n48"], "close", ["close", "close"], "pred", ["five", "pred"], "p114"]);
  const bars = rel("p114", [["four", "p114"], ["average", "p114"], "p045", ["plus", "p045"], ["five", "p045"], "p77", ["seventy-seven", "p77"], "luck4", ["four", "luck4"], ["well", "luck4"]]);
  const d20 = rel("d20", [["later", "d20"], ["edge", "d20"], ["shrinks", "d20"], "luck11", ["match", "luck11"]]);
  const some = rel("some", [["taco", "some"], ["something", "some"], "small", ["short-lived", "small"], ["forty-eight", "small"], ["strong", "small"], ["bull", "small"]]);
  const meme = rel("meme", [["named", "meme"], ["tested", "meme"], "surv", ["survived", "surv"], ["barely", "surv"]]);
  const wear = rel("wear", ["h1", ["tariff", "h1"], ["china", "h1"], ["nasdaq", "h1"], ["thirty-five", "h1"], ["normal", "h1"], "h2", ["eighteen", "h2"], "h3", ["twenty-three", "h3"], "h4", ["thirteen", "h4"], ["twenty-five", "h1"]]);
  const used = rel("used", [["used", "used"], ["first", "joke"], ["empties", "joke"], ["twentieth", "joke"], ["finish", "joke"], ["coffee", "joke"], "hook"]);
  const hook = rel("hook", [["listen", "hook"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Q11 t={t} /> },
    { at: c("name"), native: true, el: (t) => <Name11 t={t} b={name} /> },
    { at: c("idea"), native: true, el: (t) => <Idea11 t={t} b={idea} /> },
    { at: c("test"), native: true, el: (t) => <Rule11 t={t} b={rule} /> },
    { at: c("n48"), native: true, el: (t) => <N4811 t={t} b={n48} /> },
    { at: c("p114"), native: true, el: (t) => <Bars11 t={t} b={bars} /> },
    { at: c("d20"), native: true, el: (t) => <D2011 t={t} b={d20} /> },
    { at: c("some"), native: true, el: (t) => <Some11 t={t} b={some} /> },
    { at: c("meme"), native: true, el: (t) => <Meme11 t={t} b={meme} /> },
    { at: c("wear"), native: true, el: (t) => <Wear11 t={t} b={wear} /> },
    { at: c("used"), native: true, el: (t) => <Used11 t={t} b={used} /> },
    { at: c("hook"), native: true, el: (t) => <Hook11 t={t} b={hook} /> },
  ]);
} };
