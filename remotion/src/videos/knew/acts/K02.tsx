// 02_setup — cues ctx hayek sw s16 fedp mo m143 stake how yes pays c70 price always joke data fed elec war fut mk who road r1…r5 hook (dur 104.6 s).
// SFX: hayek/sw/fedp/mo layers (card frame → line 1 → line 2 springs in) · m143 ROLL 1.40 ("$143M" counts, lands, holds) · how transition (ring wipe)
// · c70 pill_up ("yes = 70¢" rises) · joke pop (terminal pops) · data data_stream (packets stream into the rings) · who zap_link (zap between lanes)
// · road transition ("5 rounds" + rings) · hook riser_1s (aligned to END on hook: the ring-1 halo builds in the last second of road).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { S0Fight, S1Hayek, S2Snow, S3Plus, S4Fed, S5Mo, S6Profit, S7Stake, S8How, S9Shares, S10Seventy, S11Always, S12Joke, S13Data, S14Futures, S15Who, S16Road, S17Hook } from "../figs/02";

const ID = "02_setup";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const K02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const ctx: [number, number] = [R("older", "ctx"), R("crypto", "ctx")]; // 0.52 1.36
  const hy: [number, number, number, number, number] = [R("forty-five", "hayek"), R("hayek", "hayek"), R("prices", "hayek"), R("mechanism", "hayek"), R("information", "hayek")]; // 1.00 2.45 3.33 3.96 5.63
  const sw: [number, number, number, number, number] = [R("seven", "sw"), R("three", "sw"), R("election", "sw"), R("betting", "sw"), R("futures", "sw")]; // 1.00 1.44 3.05 4.70 6.55
  const s16: [number, number, number, number, number] = [R("estimate", "s16"), R("hundred", "s16"), R("one", "s16"), R("six", "s16"), R("bush", "s16")]; // 0.61 2.28 3.21 3.81 5.15
  const fd: [number, number, number, number, number, number] = [R("federal", "fedp"), R("kalshi", "fedp"), R("polymarket", "fedp"), R("rival", "fedp"), R("perfect", "fedp"), R("meetings", "fedp")]; // 1.12 3.36 3.96 4.61 5.58 7.78
  const mo: [number, number, number, number, number, number] = [R("harvard", "mo"), R("flagged", "mo"), R("polymarket", "mo"), R("sixty-nine", "mo"), R("nine", "mo"), R("win", "mo")]; // 1.42 2.66 3.07 4.45 5.42 6.09
  const m143: [number] = [R("anomalous", "m143")]; // 2.58
  const st: [number, number] = [R("know", "stake"), R("trade", "stake")]; // 1.05 2.88
  const how: [number] = [R("breath", "how")]; // 2.10
  const yes = c("yes"); const ys = [wt("question", yes), wt("yes", yes), wt("no", yes), wt("right", yes), wt("dollar", yes), wt("wrong", yes), wt("nothing", yes)].map((x) => x - yes); // 0.30 1.12 2.17 3.59 4.37 5.23 6.54
  const c70 = c("c70"); const sv: [number, number, number, number] = [R("seventy", "c70"), R("crowd", "c70"), wt("seventy", wt("crowd", c70)) - c70, wt("price", c("price")) - c70]; // 1.02 2.29 3.12 4.76
  const al: [number, number, number] = [R("every", "always"), R("second", "always"), R("weekends", "always")]; // 0.77 1.14 2.30
  const jk: [number, number, number, number] = [R("terminals", "joke"), R("polymarket", "joke"), R("phones", "joke"), R("insomnia", "joke")]; // 1.35 2.17 3.59 4.41
  const d0 = c("data"); const D = (w: string, from: string) => wt(w, c(from)) - d0;
  const da = [D("downloaded", "data"), D("three", "data"), c("fed") - d0, D("billion", "fed"), c("elec") - d0, D("twenty-four", "elec"), D("minute", "elec"), c("war") - d0, D("fifty-four", "war"), 0,
    D("iran", "war"), D("venezuela", "war"), D("russia", "war"), D("ukraine", "war")]; // 0.37 1.04 2.84 5.16 7.10 8.22 8.97 10.47 11.51 12.26 13.83 14.40 15.25 15.85
  da[9] = wt("war", wt("fifty-four", c("war"))) - d0; // the word "war" after "fifty-four" (12.26)
  const f0 = c("fut"); const fu = [wt("next", f0), wt("one-minute", f0), c("mk"), wt("gold", c("mk")), wt("nasdaq", c("mk")), wt("treasury", c("mk")), wt("euro", c("mk")), wt("yen", c("mk"))].map((x) => x - f0); // 1.35 1.87 3.22 3.82 4.49 5.26 6.28 6.96
  const wh: [number, number, number] = [R("question", "who"), R("news", "who"), R("who", "who")]; // 0.22 1.42 2.34
  const road = c("road"); const beats = ["r1", "r2", "r3", "r4", "r5"].map((k) => c(k) - road); // 1.27 2.09 3.48 4.19 5.08
  const hk: [number] = [R("easy", "hook")]; // 1.05
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <S0Fight t={t} b={ctx} /> },
    { at: c("hayek"), native: true, el: (t) => <S1Hayek t={t} b={hy} /> },
    { at: c("sw"), native: true, el: (t) => <S2Snow t={t} b={sw} /> },
    { at: c("s16"), native: true, el: (t) => <S3Plus t={t} b={s16} /> },
    { at: c("fedp"), native: true, el: (t) => <S4Fed t={t} b={fd} /> },
    { at: c("mo"), native: true, el: (t) => <S5Mo t={t} b={mo} /> },
    { at: c("m143"), native: true, el: (t) => <S6Profit t={t} b={m143} /> },
    { at: c("stake"), native: true, el: (t) => <S7Stake t={t} b={st} /> },
    { at: c("how"), native: true, el: (t) => <S8How t={t} b={how} /> },
    { at: yes, native: true, el: (t) => <S9Shares t={t} b={ys} /> },
    { at: c70, native: true, el: (t) => <S10Seventy t={t} b={sv} /> },
    { at: c("always"), native: true, el: (t) => <S11Always t={t} b={al} /> },
    { at: c("joke"), native: true, el: (t) => <S12Joke t={t} b={jk} /> },
    { at: d0, native: true, el: (t) => <S13Data t={t} b={da} /> },
    { at: f0, native: true, el: (t) => <S14Futures t={t} b={fu} /> },
    { at: c("who"), native: true, el: (t) => <S15Who t={t} b={wh} /> },
    { at: road, native: true, el: (t) => <S16Road t={t} beats={beats} end={c("hook") - road} /> },
    { at: c("hook"), native: true, el: (t) => <S17Hook t={t} b={hk} /> },
  ]);
} };
