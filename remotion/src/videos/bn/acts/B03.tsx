import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Tests5, QMark } from "../story";
import { Napkin03, Rules03, Risk03, Revelio03, Markets03, Claim03, Ask03, Five03 } from "../figs/03";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["03_rules"].words;
// 03_rules — cues napkin high atr two trail up exit long risk rev mk claim ask road r1..r5. SFX: high ding, road whoosh.
const ID = "03_rules";
export const B03: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string) => wt(w, c(from)) - c(from);
  const hi = c("high"); const H = (w: string, from: string) => wt(w, c(from)) - hi;
  const road = c("road"); const beats = ["r1", "r2", "r3", "r4", "r5"].map((k) => c(k) - road);
  return [
    // napkin · the rules fit on a napkin
    { at: 0, native: true, el: (t) => <Napkin03 t={t} /> },
    // high → long · DING on "high": BUY on "breaks", band on "highest", "20 days" on "twenty"; stop on "stop", 2-ATR bracket on "two"; day brackets on "two"/"days";
    // trail on "trailing", "10 days" on "ten", arrows on "moving"; EXIT on "out", max() on "higher"; LONG ONLY on "long"
    { at: hi, native: true, el: (t) => <Rules03 t={t} bBuy={H("breaks", "high")} bBand={H("highest", "high")} b20={H("twenty", "high")}
        bStop={H("stop", "atr")} bAtr={H("two", "atr")} bD1={H("two", "two")} bD2={H("days", "two")}
        bTrail={H("trailing", "trail")} b10={H("ten", "trail")} bUp={H("moving", "up")} bExit={H("out", "exit")} bHi={H("higher", "exit")} bLong={H("long", "long")} /> },
    // risk · "2%" on "two", high-water line on "high-water", slice on "risk", ticks on "every"
    { at: c("risk"), native: true, el: (t) => <Risk03 t={t} b2={R("two", "risk")} bHW={R("high-water", "risk")} bRisk={R("risk", "risk")} bEvery={R("every", "risk")} /> },
    // rev · RT on "Revelio", indicator on "published", pill on "free", </> on "open"
    { at: c("rev"), native: true, el: (t) => <Revelio03 t={t} bPub={R("published", "rev")} bFree={R("free", "rev")} bOpen={R("open", "rev")} /> },
    // mk · five market rings on their words
    { at: c("mk"), native: true, el: (t) => <Markets03 t={t} on={[R("s", "mk"), R("nasdaq", "mk"), R("gold", "mk"), R("silver", "mk"), R("bitcoin", "mk")]} /> },
    // claim · $100,000 on "hundred", count on "into", lands on "million"
    { at: c("claim"), native: true, el: (t) => <Claim03 t={t} bHun={R("hundred", "claim")} bInto={R("into", "claim")} bLand={R("three", "claim") + 0.2} /> },
    // ask · three comments on "three", test ring on "test"
    { at: c("ask"), native: true, el: (t) => <Ask03 t={t} b3={R("three", "ask")} bTest={R("test", "ask")} /> },
    // road · WHOOSH: "5 tests" on "five", then the ladder nodes on r1..r5; "?" on "candles"
    { at: road, native: true, el: (t) => { const q = wt("candles", c("r5")) - road; return <Tests5 t={t} beats={beats}>
        <Five03 t={t} bFive={R("five", "road")} out={beats[0]} />
        {t > q && <QMark t={t} at={q} x={960} y={690} size={180} fs={false} />}
      </Tests5>; } },
  ];
} };
