import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Timeline } from "../story";
import { CHAPTERS } from "../data";
import { YearCoin } from "../figs/05";
import { Btc64, FtxStop, ThirdAxis, OneNode, BothFall, PowersTen, Spreads98, NobelBS, Shatter, FedNet, Steamroller, StairsElevator, CashWon, Liq100, RuleDial, LeverSP, PriceMA, Hysteresis, PlugRule } from "../figs/07";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["07_collapse"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 07_collapse — cues: step btc64 ftx nobt assume hedged both zeros ltcm nobel loss banks steam elevator y2022 cash22 liq rule ma90 out in plug
export const D07: Act = { id: "07_collapse", build: (c) => {
  const R = (w: string, after: string, from = after) => wt(w, c(after)) - c(from);
  const runs = wt("runs", c("ma90")); const Rr = (w: string) => wt(w, runs) - runs;
  return [
    { at: 0, native: true, el: (t) => <Timeline t={t} chapter={4} /> },
    { at: c("btc64"), native: true, el: (t) => <Btc64 t={t} b={R("sixty-four", "btc64")} /> },
    { at: c("ftx"), native: true, el: (t) => <FtxStop t={t} b={[R("november", "ftx"), R("ftx", "ftx"), R("stops", "ftx")]} /> },
    { at: c("nobt"), native: true, el: (t) => <ThirdAxis t={t} b={[R("backtest", "nobt"), R("show", "nobt")]} /> },
    { at: c("assume"), native: true, el: (t) => <OneNode t={t} b={R("pays", "assume")} /> },
    { at: c("hedged"), native: true, el: (t) => <BothFall t={t} b={[R("perfectly", "hedged"), R("lost", "both", "hedged")]} /> },
    { at: c("zeros"), native: true, el: (t) => <PowersTen t={t} /> },
    { at: c("ltcm"), native: true, el: (t) => <Spreads98 t={t} b={[R("long-term", "ltcm"), R("small", "ltcm")]} /> },
    { at: c("nobel"), native: true, el: (t) => <NobelBS t={t} b={[R("myron", "nobel"), R("robert", "nobel"), R("nobel", "nobel"), R("year", "nobel")]} /> },
    { at: c("loss"), native: true, el: (t) => <Shatter t={t} b={[R("four", "loss"), R("few", "loss")]} /> },
    { at: c("banks"), native: true, el: (t) => <FedNet t={t} b={[R("fed", "banks"), R("fourteen", "banks")]} /> },
    { at: c("steam"), native: true, el: (t) => <Steamroller t={t} b={R("steamroller", "steam")} /> },
    { at: c("elevator"), native: true, el: (t) => <StairsElevator t={t} b={R("down", "elevator")} /> },
    { at: c("y2022"), native: true, el: (t) => <YearCoin t={t} year="2022" from={CHAPTERS[3].bal} to={CHAPTERS[3].bal * 1.012} p={1.2} b={[R("one", "y2022"), R("percent", "y2022")]} logo="binance" logoAt={R("binance", "y2022")} /> },
    { at: c("cash22"), native: true, el: (t) => <CashWon t={t} b={[R("two", "cash22"), R("cash", "cash22"), R("first", "cash22")]} /> },
    { at: c("liq"), native: true, el: (t) => <Liq100 t={t} b={R("hundred", "liq")} /> },
    { at: c("rule"), native: true, el: (t) => <RuleDial t={t} b={[R("without", "rule"), R("rule", "rule")]} /> },
    { at: c("ma90"), native: true, el: (t) => <LeverSP t={t} b={[R("s", "ma90"), R("openhedge", "ma90")]} /> },
    { at: runs, native: true, el: (t) => <PriceMA t={t} b={[Rr("price"), Rr("ninety-day")]} /> },
    { at: c("out"), native: true, el: (t) => <Hysteresis t={t} b={[R("turn", "out"), R("back", "in", "out"), R("calm", "in", "out")]} /> },
    { at: c("plug"), native: true, el: (t) => <PlugRule t={t} b={[R("code", "plug"), R("plug", "plug"), R("rule", "plug")]} /> },
  ];
} };
