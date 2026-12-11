import React from "react";
import type { Act } from "./index";
import { Riddle, Offer } from "../story";
import { SRC } from "../data";
import { mkWt } from "./wt";
import { Gamblers, Impatient, SignDial, Binance30, Lever } from "../../carry2/figs/12";
import { MachineVec } from "../../carry2/figs/13";
import { Paper, FourCarry, PremiumAll, Louder } from "../../carry2/figs/06";
import { Cusp, Strike } from "../../carry2/figs/10";
import { PriceIs, CarryLoad, SmallLoad, HedgeRare, WildCoin, Walls, TagStamp, PaidTwice, MakerSpread, RuleFlip, FeesVsRent } from "../figs/09";
const N = SRC.now;
// 09_finale — cues: answer price carry calm wild extreme whom walls tag twice jane aqr classes louder number binance tb hl rule tenant recap d1 d2 d3 d4
export const K09: Act = { id: "09_finale", build: (c) => {
  const wt = mkWt("09_finale");
  const R = (w: string, cue: string, from = cue) => wt(w, c(cue)) - c(from);
  const gam = wt("gamblers", c("calm")), hed = wt("the", wt("holds", c("calm")) - 0.7), someone = wt("someone", c("jane")), paid = wt("being", c("classes"));
  const eth = wt("ethereum", c("binance")), rc = c("recap");
  const CHECK = ["d1", "d2", "d3", "d4"].map((k) => c(k) + 0.15);
  const offer = (at: number, focus?: number, on = [rc, rc + 0.15, rc + 0.3, rc + 0.45]) => ({ at, native: true, el: (t: number) => <Offer t={t + at} on={on} check={CHECK} focus={focus} /> });
  const lng = wt("long", c("d1")), grd = wt("the", c("d2") + 1), rent = wt("rent", c("d3"));
  return [
    // the answer: the "?" becomes a gold "!" (strong hit on {answer})
    { at: 0, native: true, el: (t) => <Riddle t={t + 0.6} bang={0.7} /> },
    { at: c("price"), native: true, el: (t) => <PriceIs t={t} /> },
    { at: c("carry"), native: true, el: (t) => <CarryLoad t={t} b={[R("paying", "carry"), R("carry", "carry"), R("don't", "carry")]} /> },
    { at: c("calm"), native: true, el: (t) => <SmallLoad t={t} b={[R("bitcoin", "calm"), R("ethereum", "calm"), R("small", "calm")]} /> },
    { at: gam, native: true, el: (t) => <Gamblers t={t} b={[wt("leverage", gam) - gam, wt("lend", gam) - gam]} /> },
    { at: hed, native: true, el: (t) => <HedgeRare t={t} b={[wt("trading", hed) - hed, wt("rare", hed) - hed]} /> },
    { at: c("wild"), native: true, el: (t) => <WildCoin t={t} b={[R("hundred", "wild"), R("carry", "wild"), R("itself", "wild")]} /> },
    { at: c("extreme"), native: true, el: (t) => <Cusp t={t} b={[R("extreme", "extreme")]} /> },
    { at: c("whom"), native: true, el: (t) => <Strike t={t} b={[R("collecting", "whom")]} /> },
    { at: c("walls"), native: true, el: (t) => <Walls t={t} b={[R("stranger", "walls"), R("triple", "walls"), R("cash", "walls"), R("asks", "walls"), R("walls", "walls")]} /> },
    // the callback: 23.2 % slams in as a price tag (strong hit on {tag}), then PRICE is stamped
    { at: c("tag"), native: true, el: (t) => <TagStamp t={t} b={[R("yield", "tag"), R("price", "tag")]} /> },
    { at: c("twice"), native: true, el: (t) => <PaidTwice t={t} b={[R("twice", "twice"), R("fees", "twice"), R("hedges", "twice"), R("broke", "twice")]} /> },
    { at: c("jane"), native: true, el: (t) => <MakerSpread t={t} b={[R("jane", "jane"), R("optiver", "jane")]} /> },
    { at: someone, native: true, el: (t) => <Impatient t={t} b={wt("privilege", someone) - someone} /> },
    { at: c("aqr"), native: true, el: (t) => <Paper t={t} b={[R("aqr", "aqr"), R("university", "aqr"), R("paper", "aqr"), R("carry", "aqr")]} /> },
    { at: c("classes"), native: true, el: (t) => <FourCarry t={t} b={[0.05, R("bonds", "classes"), R("commodities", "classes"), R("stock", "classes")]} /> },
    { at: paid, native: true, el: (t) => <PremiumAll t={t} b={wt("all", paid) - paid} /> },
    { at: c("louder"), native: true, el: (t) => <Louder t={t} b={R("louder", "louder")} /> },
    { at: c("number"), native: true, el: (t) => <Offer t={t + 5} on={[0, 0, 0, 0]} focus={2} /> },
    { at: wt("is", c("number")), native: true, el: (t) => <SignDial t={t} /> },
    { at: c("binance"), native: true, el: (t) => <Binance30 t={t} b={[R("bitcoin", "binance"), R("thirty", "binance"), R("three", "binance")]} /> },
    { at: eth, native: true, el: (t) => <Lever t={t} L={[N.binanceBTC, N.binanceETH]} on={[0.05, wt("four", eth) - eth, wt("four", c("tb")) - eth]} lab={["BTC", "ETH"]} logo="binance" /> },
    { at: c("hl"), native: true, el: (t) => <Lever t={t} L={[N.hlBTC, N.hlETH]} on={[R("eight", "hl"), R("nine", "hl"), 0.05]} lab={["BTC", "ETH"]} logo="hyperliquid" col="#A6EBC5" verdict={R("nine", "hl") + 0.35} /> },
    { at: c("rule"), native: true, el: (t) => <RuleFlip t={t} b={[R("if", "tenant", "rule"), R("who's", "tenant", "rule"), R("why", "tenant", "rule"), R("landlord", "tenant", "rule"), wt("you're", wt("landlord", c("tenant"))) - c("rule"), wt("tenant", wt("landlord", c("tenant"))) - c("rule")]} /> },
    offer(rc),
    offer(c("d1"), 0),
    { at: lng, native: true, el: (t) => <MachineVec t={t} b={[wt("short", lng) - lng, wt("perpetual", lng) - lng + 0.3, wt("collect", lng) - lng]} /> },
    offer(c("d2"), 1),
    { at: grd, native: true, el: (t) => <FeesVsRent t={t} b={[wt("fees", grd) - grd, wt("collected", grd) - grd]} /> },
    offer(c("d3"), 2),
    { at: rent, native: true, el: (t) => <Lever t={t} L={[N.binanceBTC, N.binanceETH]} on={[0.05, 0.25, 0.45]} lab={["BTC", "ETH"]} logo="binance" /> },
    offer(c("d4"), 3, [rc, rc, rc, c("d4")]),
  ];
} };
