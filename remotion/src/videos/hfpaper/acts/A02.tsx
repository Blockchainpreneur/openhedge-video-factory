// 02_context — the paper trail (dur 63.8 s; the first ~33 s are THE FIRST MINUTE: an event every ~0.7–1 s, ≥ 4 live elements, zero hint of failure).
// Persistent motif: a to-scale year trail 1998 · 2001 · 2004 · 2009 · 2024 · 2025 (+ "now") at the top; each artifact lights its year (a packet travels between years).
// SFX → visual: ctx transition (rings, papers fan, trail draws) · hv paper_slide (INSEAD card slides) · hv2 camera_shutter (shutter + author pills) · k487 ROLL 0.9 s 487 (ding: GOLD halo)
// · k85b pill_down (85% of the dots turn coral, "85%") · k34b impact_punch ("−34%" slams + shake) · jfe stamp ("JFE 71(2), 2004" stamp) · bos paper_slide (RFS card)
// · bos3 big_reveal ("investors of last resort" + halo + rays) · k72b ROLL 0.8 s 72% (ding_reveal: rings + rays) · ct gavel (gavel strikes, court card slams, shake)
// · k85bn2 ROLL 1.0 s 8.5B (impact_heavy: shake + coral halo) · bl2 slam (Bloomberg card punches, coral halo + underline) · q riser(end) (charge → "?").
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { X0Ctx, X1Hv, X2Bos, X3Ct, X4Sec, X5Now } from "../figs/02";

const ID = "02_context";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const A02: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (S: number, xs: number[]) => xs.map((x) => x - S);
  const S1 = c("hv") - 0.25, S2 = c("bos") - 0.25, S3 = c("ct") - 0.25, S4 = c("sec") - 0.2, S5 = c("now") - 0.25;
  const b0 = [wt("trick", 0), wt("paper", 0), wt("trail", 0)];
  const th = wt("thousand", c("hv")); const one = wt("one", th);
  const strong = wt("strongest", c("bull")); const jour = wt("journal", c("jfe")); const two = wt("two", c("jfe2"));
  const b1 = rel(S1, [c("hv"), th, one, c("hv2"), wt("hillion", c("hv2")), wt("theo", c("hv2")), wt("vermaelen", c("hv2")), wt("insead", c("hv2")),
    c("k487"), wt("deals", c("k487")), c("k85"), wt("year", c("k85")), wt("later", c("k85")), c("k85b"), wt("stocks", c("k85b")), wt("lower", c("k85b")),
    c("k34"), wt("average", c("k34")), wt("buyer", c("k34")), wt("shares", c("k34")), c("k34b"), c("bull"), strong, wt("bull", strong), wt("markets", strong), wt("history", strong),
    c("jfe"), jour, wt("financial", jour), wt("economics", jour), c("jfe2"), two, wt("four", two)]);
  const calls = wt("calls", c("bos2")); const hedge = wt("hedge", calls); const same = wt("same", c("bos6"));
  const b2 = rel(S2, [c("bos"), wt("nine", c("bos")), c("bos2"), wt("review", c("bos2")), wt("studies", c("bos2")), calls, hedge, wt("funds", hedge), c("bos3"), wt("last", c("bos3")), wt("resort", c("bos3")),
    c("bos4"), wt("discounts", c("bos4")), c("bos5"), wt("rights", c("bos5")), c("bos6"), wt("short", c("bos6")), wt("positions", c("bos6")), same, wt("stock", same),
    c("k72"), wt("structured", c("k72")), c("k72b"), wt("money", c("k72b"))]);
  const b3 = rel(S3, [c("ct"), wt("twenty-four", c("ct")), c("ct2"), wt("appeals", c("ct2")), wt("court", c("ct2")), wt("writes", c("ct2")), wt("name", c("ct2")), wt("down", c("ct2")),
    c("ct3"), wt("spiral", c("ct3")), wt("financing", c("ct3")), c("k85bn"), wt("lender", c("k85bn")), c("k85bn2"), wt("shares", c("k85bn2"))]);
  const s = wt("s", c("sec2")); const e = wt("e", s); const cc = wt("c", e);
  const b4 = rel(S4, [c("sec"), wt("twenty-five", c("sec")), c("sec2"), s, e, cc, wt("dropped", c("sec2")), wt("several", c("sec2")), wt("dealer", c("sec2")), wt("cases", c("sec2")),
    c("bl"), wt("headline", c("bl")), c("bl2"), wt("open", c("bl2")), wt("door", c("bl2")), wt("toxic", c("bl2")), wt("loans", c("bl2"))]);
  const b5 = rel(S5, [c("now"), wt("deals", c("now")), wt("keep", c("now")), wt("coming", c("now")), c("q"), wt("someone", c("q")), wt("outside", c("q")), c("q2"), wt("them", c("q2"))]);
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <X0Ctx t={t} b={b0} /> },
    { at: S1, native: true, el: (t) => <X1Hv t={t} b={b1} /> },
    { at: S2, native: true, el: (t) => <X2Bos t={t} b={b2} /> },
    { at: S3, native: true, el: (t) => <X3Ct t={t} b={b3} /> },
    { at: S4, native: true, el: (t) => <X4Sec t={t} b={b4} /> },
    { at: S5, native: true, el: (t) => <X5Now t={t} b={b5} /> },
  ]);
} };
