import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Timeline } from "../story";
import { mkWt } from "../figs/08";
import { Percolate, EthenaStack, RentDown, StillPaying, LongQueue, Beam, SixYears, CrowdWell, NextMove, FundsRing, ConvexRails, PlugAgent, TwinDive } from "../figs/09";
const wt = mkWt((CUES as unknown as Record<string, { words: [number, string][] }>)["09_crowd"].words);
// 09_crowd — cues: step secret funds ethena down tenants line y2025 t25 won seeing agent top100 filter asym noc good twin
export const D09: Act = { id: "09_crowd", build: (c) => {
  const sn = wt("seeing", c("seeing")); const tw = wt("twin", c("good"));
  return [
    { at: 0, native: true, el: (t) => <Timeline t={t} chapter={6} /> },
    { at: c("secret"), native: true, el: (t) => <Percolate t={t} b={[c("funds") - c("secret")]} /> },
    { at: c("ethena"), native: true, el: (t) => <EthenaStack t={t} b={[wt("ethena", c("ethena")) - c("ethena"), wt("built", c("ethena")) - c("ethena")]} /> },
    { at: c("down"), native: true, el: (t) => <RentDown t={t} b={[wt("landlord", c("down")) - c("down"), wt("down", c("down") + 1) - c("down")]} /> },
    { at: c("tenants"), native: true, el: (t) => <StillPaying t={t} /> },
    { at: c("line"), native: true, el: (t) => <LongQueue t={t} /> },
    { at: c("y2025"), native: true, el: (t) => <Beam t={t} b={[c("t25") - c("y2025")]} /> },
    { at: c("won"), native: true, el: (t) => <SixYears t={t} b={[wt("six", c("won")) - c("won"), wt("won", c("won")) - c("won")]} /> },
    { at: c("seeing"), native: true, el: (t) => <CrowdWell t={t} b={[wt("edge", c("seeing")) - c("seeing")]} /> },
    { at: sn, native: true, el: (t) => <NextMove t={t} b={[c("agent") - sn, wt("openhedge", c("agent")) - sn]} /> },
    { at: c("top100"), native: true, el: (t) => <FundsRing t={t} b={[wt("hundred", c("top100")) - c("top100"), c("filter") - c("top100"), wt("noise", c("filter")) - c("top100")]} /> },
    { at: c("asym"), native: true, el: (t) => <ConvexRails t={t} b={[wt("asymmetric", c("asym")) - c("asym"), wt("hard", c("asym")) - c("asym")]} /> },
    { at: c("noc"), native: true, el: (t) => <PlugAgent t={t} at={0.05} /> },
    { at: tw, native: true, el: (t) => <TwinDive t={t} b={[wt("lost", c("twin")) - tw, wt("forty", c("twin")) - tw]} /> },
  ];
} };
