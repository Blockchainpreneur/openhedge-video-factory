import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Bang11, Option11, BSM11, Vol11, CoinMix11, Sold11, Kahneman11, Ticket11, CheapExp11, Guru11, Stamp11, Proms11 } from "../figs/11";
// 11_finale — cues answer option premium down up bs vol coin mixflat sold free | kahneman ticket price cheap expensive |
//   callback idiots arith rule stamp create edge | prom p1 p2 p3 p4 next (dur 73.0 s).
// SFX hits: answer ("?" → "!" + rings), option ("option" + rings), bs (1973 slams), vol (gold link draws into the bell), sold (coral link + rings),
//   kahneman (badge rises), cheap (cheap column), expensive (coral column slams + shake + rings), arith ("arithmetic" + rings on the firm),
//   stamp (seal press + rings), p1–p3 (check + promise rings), p4 (plug check + rings).
// Hit on the cue; the number/label lands on its spoken word (−$66,267 counts on "sixty-six" and holds until callback).
const ID = "11_finale";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const P11: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = c(from)) => wt(w, after) - c(from);
  const D = (cue: string, from: string) => c(cue) - c(from);
  const ans: [number] = [R("job", "answer")];
  const opt: [number, number, number, number, number, number] = [R("option", "option"), R("premium", "option"), R("fee", "option"), R("capped", "option"), R("upside", "option"), R("open", "option")];
  const bs: [number, number, number, number, number, number] = [R("nineteen", "bs"), R("black", "bs"), R("scholes", "bs"), R("merton", "bs"), R("option", "bs"), R("more", "bs")];
  const vol: [number, number] = [R("underneath", "vol"), R("swings", "vol")];
  const cm: [number, number, number] = [R("swings", "coin"), wt("mix", c("mixflat")) - c("coin"), wt("doesnt", c("mixflat")) - c("coin")];
  const sold: [number, number, number, number] = [R("sold", "sold"), R("volatility", "sold"), D("free", "sold"), wt("nothing", c("free")) - c("sold")];
  const kah: [number, number, number, number] = [R("nobel", "kahneman"), R("overweight", "kahneman"), R("small", "kahneman"), R("big", "kahneman")];
  const tk: [number, number, number] = [R("ticket", "ticket"), wt("price", c("price")) - c("ticket"), wt("decides", c("price")) - c("ticket")];
  const ce: [number, number, number, number] = [R("paid", "cheap"), D("expensive", "cheap"), wt("same", c("expensive")) - c("cheap"), wt("sixty-six", c("expensive")) - c("cheap")];
  const gu: [number, number, number, number] = [R("guru", "callback"), wt("firms", c("idiots")) - c("callback"), wt("idiots", c("idiots")) - c("callback"), D("arith", "callback")];
  const st: [number, number, number, number, number] = [D("stamp", "rule"), wt("predictable", c("stamp")) - c("rule"), wt("cant", c("create")) - c("rule"), D("edge", "rule"), wt("mixing", c("edge")) - c("rule")];
  const pc: [number, number, number, number, number] = [D("p1", "prom"), D("p2", "prom"), D("p3", "prom"), D("p4", "prom"), D("next", "prom")];
  const pw: [number, number, number, number, number] = [wt("option", c("p1")) - c("prom"), wt("reset", c("p2")) - c("prom"), wt("nasdaq", c("p3")) - c("prom"), wt("twenty-six", c("p3")) - c("prom"), wt("plug", c("p4")) - c("prom")];
  return ordered(ID, [
    // answer · BIG REVEAL: "?" → "!" on the cue; coin + wild prop path; "a job" struck on "job"
    { at: 0, native: true, el: (t) => <Bang11 t={t} b={ans} /> },
    // option · ding: the hockey stick + "option"; premium = fee (Reset → floor); loss capped; upside open
    { at: c("option"), native: true, el: (t) => <Option11 t={t} b={opt} /> },
    // bs · paper slide: 1973 slams; Fischer Black (pill), Scholes, Merton badges; links into the option: "worth more"
    { at: c("bs"), native: true, el: (t) => <BSM11 t={t} b={bs} /> },
    // vol · zap link: the swing feeds the bell under the option; bell widens on "swings", mint tail grows
    { at: c("vol"), native: true, el: (t) => <Vol11 t={t} b={vol} /> },
    // coin swings (wide) · the mix doesn't (narrow)
    { at: c("coin"), native: true, el: (t) => <CoinMix11 t={t} b={cm} /> },
    // sold · drop: the wide swing flows out on a coral link: "sold" · "your volatility" → "for nothing"
    { at: c("sold"), native: true, el: (t) => <Sold11 t={t} b={sold} /> },
    // kahneman · paper slide: badge + "Nobel 2002"; small chance / big win sliver, its inflated "felt" outline on "overweight"
    { at: c("kahneman"), native: true, el: (t) => <Kahneman11 t={t} b={kah} /> },
    // ticket → price: the ticket flies firm → you; the Reset grows on "price"; "decides everything"
    { at: c("ticket"), native: true, el: (t) => <Ticket11 t={t} b={tk} /> },
    // cheap (pill up) $49 / mo → +$887 / yr · expensive (CRASH) $490 → −$66,267 / yr on "sixty-six"
    { at: c("cheap"), native: true, el: (t) => <CheapExp11 t={t} b={ce} /> },
    // callback · guru triangle; "run by idiots?" struck; IMPACT "arithmetic"
    { at: c("callback"), native: true, el: (t) => <Guru11 t={t} b={gu} /> },
    // rule · stamp (riser + seal press): predictable ≠ profitable → edge first · mix second
    { at: c("rule"), native: true, el: (t) => <Stamp11 t={t} b={st} /> },
    // prom … next · promises checked on p1–p4, answers on the words; "next" pulses on the plug
    { at: c("prom"), native: true, el: (t) => <Proms11 t={t} cue={pc} word={pw} /> },
  ]);
} };
