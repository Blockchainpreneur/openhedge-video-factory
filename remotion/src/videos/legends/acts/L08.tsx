import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder } from "../story";
import { PersonBadge } from "../../gpt2/media";
import { Legends25 } from "../motifs";
import { Split08, Table08, Nobody08, Wood08, Scatter08, Burry08, Stop08 } from "../figs/08";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["08_hindsight"].words;
// 08_hindsight — copy 3, the winners. SFX: r, split, top5 names, guess, y84 crash, y114, nobody slam, x72, m77 glitch_down, n1, n23 drop,
// cor, r007 verdict, coin, exc riser, bur, stop glitch, none.
const ID = "08_hindsight";
export const L08: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: string) => wt(w, c(after ?? from)) - c(from);
  const sp: [number, number] = [R("ten", "split"), R("half", "split")]; // .60 1.27
  const T = c("top5"); const tb = (w: string, cue: string) => wt(w, c(cue)) - T; const cu = (n: string) => c(n) - T;
  const tab: Record<string, number> = { cw: cu("cw"), pl: cu("pl"), cc: cu("cc"), mb: cu("mb"), sm: cu("sm"), aug: cu("aug"), copy: tb("copy", "aug"), guess: cu("guess"),
    y84: cu("y84"), eight: tb("eight", "y84"), four: tb("four", "y84"), y114: tb("eleven", "y114") };
  const nb: [number, number] = [R("lost", "nobody"), R("nobody", "nobody")];
  const W0 = c("wood"); const wb = (w: string, cue: string) => wt(w, c(cue)) - W0;
  const wd: Record<string, number> = { x72: c("x72") - W0, seven: wb("seven", "x72"), feb: wb("february", "x72"), m77: c("m77") - W0, ss: wb("seventy-seven", "m77"),
    one: wb("one", "n1"), n23: wb("twenty-three", "n23"), dip: wb("dip", "career") };
  const S0 = c("cor"); const sb = (w: string, cue: string) => wt(w, c(cue)) - S0;
  const sc: Record<string, number> = { minus: sb("minus", "r007"), zero: c("zero") - S0, coin: c("coin") - S0, exc: c("exc") - S0 };
  const bu: [number, number, number] = [R("four", "bur"), R("two", "bur"), R("winning", "bur", "only")];
  const st: [number, number, number] = [R("november", "stop"), R("stopped", "stop"), c("none") - c("stop")];
  return [
    // r · Ladder step 3 (copy the winners), the field breathing around it
    { at: 0, native: true, el: (t) => <Ladder t={t} step={3}><Legends25 t={t} x={560} y={500} R={400} node={10} o={0.35} /></Ladder> },
    // split · 40 quarter ticks; "10 years" on "ten"; cut on "half" → two halves
    { at: c("split"), native: true, el: (t) => <Split08 t={t} b={sp} /> },
    // top5 → y114 · names land on cw/pl/cc/mb/sm with first-half bars; Aug 2021 divider + copy arrows; "?" on guess; Y84 CRASH: next-5-yr bars + 8.4% coral; S&P 11.4%
    { at: T, native: true, el: (t) => <Table08 t={t} b={tab} /> },
    // nobody · SLAM: index line 11.4%/yr over the top-5 copy 8.4%/yr; "a fund run by nobody"
    { at: c("nobody"), native: true, el: (t) => <Nobody08 t={t} b={nb} /> },
    // wood / x72 / m77 / n1 / n23 · Wood badge + ARK; 7.2× at Feb 2021; −77% (glitch_down); #1 → #23 (drop); "not a dip"
    { at: W0, native: true, el: (t) => <><Wood08 t={t} b={wd} />
      <PersonBadge slug="cathie-wood" name="Cathie Wood" t={t} at={0} x={260} y={330} r={130} logo="ark-invest" /></> },
    // cor / r007 / zero / coin / exc · scatter (neutral cloud), r = −0.07 VERDICT on "minus", ≈ 0, coin; Burry point lights on exc
    { at: S0, native: true, el: (t) => <Scatter08 t={t} b={sc} /> },
    // bur / only · Burry #4 → #2; "kept winning"
    { at: c("bur"), native: true, el: (t) => <><Burry08 t={t} b={bu} /><PersonBadge slug="michael-burry" name="Michael Burry" t={t} at={0} x={400} y={380} r={150} /></> },
    // stop / none · GLITCH: last 13F Nov 3, 2025; node → dashed on "stopped"; "?" on none
    { at: c("stop"), native: true, el: (t) => <Stop08 t={t} b={st} /> },
  ];
} };
