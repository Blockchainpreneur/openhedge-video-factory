// 12_close — the CTA close (dur 43.2 s), wired like ../../win90/acts/W10.tsx. SFX hits: lab type_burst (the terminal types from 0) · xyz switch + confirm
// (the plug clicks at +0.1, "set and forget" switch on "set") · real data_stream (ledger streams from the cue; Hyperliquid logo on "Hyperliquid"; "+1,600%" rolls
// from "sixteen", lands on "percent") · part2 swell_cinematic (gold ring burst; "10×" on "ten") · like pop (ring burst; heart traces, fills on "like and follow").
// Closing order (= narration): Lab → .xyz (nothing to code) → Hyperliquid +1,600% (own public account) → on-chain → past results aren't a promise
// → link in the description (NO code) → founder + not financial advice → part 2 (10× settings, live forward test) → comments → like & follow LAST.
// No third-party name/logo next to the OpenHedge mark except Hyperliquid (OpenHedge's own public account, per BRIEF). No referral code anywhere.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { XyzPlug } from "../../carry2/figs/13";
import { LikeFollow } from "../../gpt2/figs/A13";
import { LabBuild11, XyzNoCode11, TwoPaths11, Founder11 } from "../../exits1/figs/11";
import { Chain10, NoPromise10, Part2Ten } from "../../opt/figs/10";
import { HitRings } from "../../prop/figs/12";
import { GOLD, POS, NEG, C, LILAC } from "../motifs";
import { ordered } from "../../bots/figs/10";
import { Real12, Part2Live12, Cmt12, LikePills12 } from "../figs/12";

const ID = "12_close";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const D12: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = c(from)) => wt(w, after) - c(from);
  const noth = wt("nothing", c("xyz"));
  const L = c("like"); const r = (w: string) => wt(w, L) - L;
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <><LabBuild11 t={t} b={[R("program", "lab"), R("yourself", "lab"), R("openhedge", "lab")]} /><HitRings t={t} x={640} y={465} c={LILAC} R={420} /></> },
    { at: c("xyz"), native: true, el: (t) => <><XyzPlug t={t} b={[0.02, R("set", "xyz")]} /><HitRings t={Math.max(0, t - 0.12)} x={720} y={470} c={POS} R={300} /></> },
    { at: noth, native: true, el: (t) => <XyzNoCode11 t={t} b={wt("openhedge", noth) - noth} /> },
    { at: c("real"), native: true, el: (t) => <Real12 t={t} b={[R("public", "real"), R("hyperliquid", "real"), R("sixteen", "real"), R("percent", "real")]} /> },
    { at: c("chain"), native: true, el: (t) => <Chain10 t={t} b={[R("on-chain", "chain"), R("trust", "chain")]} /> },
    { at: c("promise"), native: true, el: (t) => <NoPromise10 t={t} /> },
    // "the code and the link are in the description": the LINK pill only — never a code on screen
    { at: c("desc"), native: true, el: (t) => <TwoPaths11 t={t} /> },
    { at: c("founder"), native: true, el: (t) => <><Founder11 t={t} b={[R("not", "founder")]} /><HitRings t={t} x={960} y={400} /></> },
    { at: c("part2"), native: true, el: (t) => <><Part2Ten t={t} b={[R("ten", "part2"), R("further", "part2")]} /><HitRings t={t} x={960} y={450} c={GOLD} R={420} /></> },
    { at: c("p2a"), native: true, el: (t) => <Part2Live12 t={t} b={[0, R("settings", "p2a"), c("p2b") - c("p2a"), R("rectangle", "p2b") + c("p2b") - c("p2a"), R("live", "p2b") + c("p2b") - c("p2a"), R("test", "p2b") + c("p2b") - c("p2a")]} /> },
    { at: c("cmt"), native: true, el: (t) => <Cmt12 t={t} b={[R("comments", "cmt"), c("cmt2") - c("cmt"), R("fight", "cmt2") + c("cmt2") - c("cmt"), R("next", "cmt2") + c("cmt2") - c("cmt")]} /> },
    { at: L, native: true, el: (t) => <><LikeFollow t={t} bL={c("like2") - L} bF={wt("follow", c("like2")) - L} /><HitRings t={t} x={760} y={470} c={NEG} R={300} />
      {t >= c("like2") - L && <HitRings t={t - (c("like2") - L)} x={760} y={470} c={NEG} R={260} />}
      {t >= wt("follow", c("like2")) - L && <HitRings t={t - (wt("follow", c("like2")) - L)} x={1280} y={470} c={C.peach} R={300} />}
      <LikePills12 t={t} b={[r("built"), r("broken"), r("measured"), wt("quant", c("like2")) - L, wt("model", c("like2")) - L]} out={c("like2") - L} /></> },
  ]);
} };
