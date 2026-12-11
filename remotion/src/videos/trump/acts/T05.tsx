// 05_words — Q2 "Which words?" (dur 72.1 s).
// SFX: s2 big_reveal (Ladder Q2 + rings) · kw type_burst (keyword chips type in) · tar/chi/fed pill_up (column + name pill pop; bar lands on the spoken number)
// · ext tension_pulse (XMeter swings to 10, coral pulses) · r56 impact_punch (tariff column + rings + shake) · r71 slam (China column slams)
// · luck data_stream (draws stream into the field) · p014 riser_1s(end)+verdict (gold marker charges → "0.14%" + rings/rays) · joke pop (TARIFF pill springs)
// · s118 pill_up ("stock-market posts" + needle to 1.18×) · nsig blip_error ("NOT SIGNIFICANT" stamp + coral rays) · compl gavel (gavel slams) · apr whoosh_reverse (cards slide back).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { Ladder } from "../story";
import { Rings } from "../../orb2/figs/01";
import { Pulse, XMeter, POS } from "../motifs";
import { W5Tag, W5Topics, W5Extreme, W5Luck, W5Joke, W5Stock, W5Policy, W5Apr, W5Hook } from "../figs/05";

const ID = "05_words";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const T05: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (o: number) => (w: string, from: string) => wt(w, c(from)) - o;
  const tg = c("tag"); const tw = rel(tg); const tag = [tw("every", "tag"), c("kw") - tg, tw("china", "kw"), tw("fed", "kw"), tw("oil", "kw"), tw("stock", "kw")];
  const a0 = c("tar") - 0.25; const aw = rel(a0); const top = [c("tar") - a0, aw("twenty-four", "tar"), c("chi") - a0, aw("thirty-five", "chi"), c("fed") - a0, aw("thirty-three", "fed")];
  const e0 = c("ext") - 0.25; const ew = rel(e0);
  const ext = [c("ext") - e0, ew("ten", "ext"), c("r08") - e0, ew("eight", "r08"), c("r56") - e0, ew("six", "r56"), c("r71") - e0, ew("one", "r71"), c("x79") - e0, ew("nine", "x79")];
  const l0 = c("luck") - 0.25; const lw = rel(l0); const luck = [c("luck") - l0, lw("thousand", "luck"), c("p014") - l0, lw("four", "p014"), c("real") - l0];
  const j0 = c("joke") - 0.25; const jw = rel(j0); const joke = [c("joke") - j0, jw("two", "joke"), jw("decks", "joke"), jw("less", "joke")];
  const fv = c("fav"); const fw = rel(fv);
  const stock = [c("stock") - fv, fw("record", "stock"), fw("buy", "stock"), fw("four-oh", "stock"), c("s118") - fv, fw("eight", "s118"), c("s12") - fv, fw("twelve", "s12"), c("nsig") - fv, fw("significant", "nsig")];
  const pl = c("policy"); const pw = rel(pl); const pol = [pw("policy", "policy"), pw("cheerleading", "policy"), c("compl") - pl, pw("catalyst", "compl")];
  const ap = c("apr"); const apw = rel(ap); const apr = [apw("jump", "apr"), apw("eighteen", "apr"), apw("pause", "apr")];
  const h0 = c("hook") - 0.25; const hook = [0.25, wt("listening", c("hook")) - h0];
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <Ladder t={t} step={2}>
      <Rings x={560} y={500} t={t} at={0.05} c={POS} R={600} n={4} />
      <Pulse x={560} y={500} t={t} at={0.3} c={POS} R={260} n={3} />
      <g opacity={0.4}><XMeter t={t} x={560} y={500} r={340} v={1.24} from={1} at={0.6} d={0.8} c={POS} showVal={false} e={Math.min(1, t / 1.2)} /></g>
    </Ladder> },
    { at: tg, native: true, el: (t) => <W5Tag t={t} b={tag} /> },
    { at: a0, native: true, el: (t) => <W5Topics t={t} b={top} /> },
    { at: e0, native: true, el: (t) => <W5Extreme t={t} b={ext} /> },
    { at: l0, native: true, el: (t) => <W5Luck t={t} b={luck} /> },
    { at: j0, native: true, el: (t) => <W5Joke t={t} b={joke} /> },
    { at: fv, native: true, el: (t) => <W5Stock t={t} b={stock} /> },
    { at: pl, native: true, el: (t) => <W5Policy t={t} b={pol} /> },
    { at: ap, native: true, el: (t) => <W5Apr t={t} b={apr} /> },
    { at: h0, native: true, el: (t) => <W5Hook t={t} b={hook} /> },
  ]);
} };
