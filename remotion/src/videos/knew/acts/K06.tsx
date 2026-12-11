// 06_why — mid CTA (dur 31.4 s). SFX: pos zap_link (white zap crowd ⚡ futures + hits), bridge gavel (gavel strikes the balance pivot),
// agent big_reveal (OpenHedge logo ALONE + mint tick ring + rays), plug layers (Plug slides in, "</>" struck, plug clicks on "plug"),
// almost riser_1s (lilac "?" spark lands on "Because").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Plug } from "../../exits1/figs/01";
import { Pos06, Bridge06, Agent06, Back06 } from "../figs/06";
const ID = "06_why";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const K06: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (from: string, xs: (string | [string, string])[]) => xs.map((x) => (typeof x === "string" ? c(x) : wt(x[0], c(x[1]))) - c(from));
  const po = rel("money", ["pos", ["opinion", "pos"], ["position", "pos"], ["moved", "pos"], ["first", "pos"]]);
  const br = rel("bridge", [["cheap", "bridge"], ["positions", "bridge"], ["cost", "bridge"]]);
  const ag = rel("agent", [["founded", "agent"], ["read", "agent"], ["odds", "agent"], "top", ["hundred", "top"], "filter", "asym", ["asymmetric", "asym"], ["hard", "asym"]]);
  const [click, code] = rel("plug", [["plug", "plug"], ["code", "plug"]]);
  const bk = rel("back", [["crowd", "back"], "almost", ["worked", "almost"]]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Pos06 t={t} b={po} /> },
    { at: c("bridge"), native: true, el: (t) => <Bridge06 t={t} b={br} /> },
    { at: c("agent"), native: true, el: (t) => <Agent06 t={t} b={ag} /> },
    { at: c("plug"), native: true, el: (t) => <Plug t={t} click={click} bRun={click + 0.4} bCode={code} /> },
    { at: c("back"), native: true, el: (t) => <Back06 t={t} b={bk} /> },
  ]);
} };
