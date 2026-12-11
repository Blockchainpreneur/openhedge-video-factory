import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { QMark, Roadmap5 } from "../story";
import { Merkle, Descent, Choose, Sealed, LightCone, RandomInit, Disjoint, TwoCones } from "../../gpt2/figs/A03";
import { WindowsFast } from "../../gpt2/figs/V6_A04";
import { Genius } from "../../gpt2/figs/A04";
import { LogoAt } from "../../gpt2/media";
import { April9v7, Hit, HalfWeb } from "../figs/03";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["03_vault"].words;
// 03_vault — cues: rules fixed learn choose lock once closed random nonews whynot read remember post paused nq12 knows mine fair aced
export const P03: Act = { id: "03_vault", build: (c) => {
  const wt = mkWt(WORDS, "03_vault");
  const R = (w: string, after: string, from = after) => wt(w, c(after)) - c(from);
  const fixedW = wt("fixed", c("fixed")), chat = wt("chatgpt", c("whynot")), truth = wt("truth", c("post")), tariffs = wt("tariffs", c("paused"));
  const acedW = wt("aced", c("aced"));
  return [
    { at: 0, native: true, el: (t) => <Roadmap5 t={t} step={1} /> },
    { at: c("fixed"), native: true, el: (t) => <Merkle t={t} b={fixedW - c("fixed")} /> },
    { at: c("learn"), native: true, el: (t) => <Descent t={t} /> },
    { at: c("choose"), native: true, el: (t) => <Choose t={t} /> },
    // HARD HIT on "lock": the vault seals + rings burst
    { at: c("lock"), native: true, el: (t) => <><Sealed t={t} b={c("once") - c("lock")} /><Hit t={t} at={0.05} /></> },
    { at: c("closed"), native: true, el: (t) => <LightCone t={t} mode="causal" /> },
    { at: c("random"), native: true, el: (t) => <RandomInit t={t} /> },
    { at: c("nonews"), native: true, el: (t) => <Disjoint t={t} b={[R("headline", "nonews"), R("date", "nonews"), wt("word", c("nonews") + 2) - c("nonews")]} /> },
    { at: c("whynot"), native: true, el: (t) => <><WindowsFast t={t} /><LogoAt slug="openai" t={t} at={chat - c("whynot")} x={560} y={500} h={48} /></> },
    { at: c("read"), native: true, el: (t) => <HalfWeb t={t} /> },
    { at: c("remember"), native: true, el: (t) => <LightCone t={t} mode="leak" /> },
    // April 9 2025: post (truth-social) → tariffs paused → +12 %
    { at: c("post"), native: true, el: (t) => <><April9v7 t={t} bPost={R("post", "post")} b={tariffs - c("post")} /><LogoAt slug="truth-social" t={t} at={truth - c("post")} x={390} y={395} h={44} /></> },
    { at: c("knows"), native: true, el: (t) => <><TwoCones t={t} b={[c("mine") - c("knows"), c("fair") - c("knows")]} /><LogoAt slug="openai" t={t} at={0.1} x={330} y={450} h={56} /></> },
    // aced → the genius preview (act 04 continues it) + the "?" overlay
    { at: c("aced"), native: true, el: (t) => <><Genius t={t * 1.3} /><QMark t={t} at={acedW - c("aced")} x={1700} y={520} size={200} /></> },
  ];
} };
