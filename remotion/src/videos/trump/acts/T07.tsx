// 07_podium — Q4 "the biggest posts" (dur 78.3 s). Cues s4 n3 iran p14 n2 p35 p69 n1 oct t100 closed nine k4675 joke sun fine p21 twist pattern loud num adj dec trem p125 hook.
// SFX hits: s4 big_reveal (ladder rings) · p14 / p35 pill_up (the move rises) · p69 cash (gold halo + rings, +6.9%) · n1 riser_2s (empty #1 step charges 2 s) + slam ("#1")
// · nine drop_bass (9-min coral wedge slams, frame drops) · k4675 ROLL 1.4 s "−$4,675" (lands: glitch-down shake + split copies) · fine swell_air (mint swells)
// · p21 pill_up (+2.1%) · twist record_scratch (scratch zig-zag + shake, twist path) · adj blip_error (glitch + ✕) · dec verdict (stamp ring) · p125 impact_heavy ("125%" slam).
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { ordered } from "../../bots/figs/10";
import { N0Ladder, N3, N2, N1, N1b, N1c, N1d, N1e, N4, N5, N6, N7, B } from "../figs/07";

const ID = "07_podium";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const T07: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const rel = (o: Record<string, number>, from: number): B => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v - from]));
  const b0 = { big: wt("biggest", 0) };
  const b3 = rel({ three: wt("three", c("n3")), june: wt("june", c("n3")), iran: c("iran"), p14: c("p14"), four: wt("four", c("p14")), five: wt("five", c("p14")), min: wt("minutes", c("p14")) }, c("n3"));
  const b2 = rel({ two: wt("two", c("n2")), april: wt("april", c("n2")), pause: wt("pause", c("n2")), p35: c("p35"), five: wt("five", c("p35")), min5: wt("minutes", c("p35")),
    p69: c("p69"), nine: wt("nine", c("p69")), hour: wt("hour", c("p69")), n1: c("n1") }, c("n2"));
  const b1 = rel({ oct: c("oct"), four: wt("four", c("oct")), fri: wt("friday", c("oct")), t100: c("t100") }, c("n1"));
  const bc = rel({ stocks: c("closed"), closed: wt("closed", c("closed")), fut: wt("futures", c("closed")), nine: c("nine"), min: wt("minutes", c("nine")),
    nasdaq: wt("nasdaq", c("nine")), fell: wt("fell", c("nine")), almost: wt("almost", c("nine")), one: wt("one", c("nine")) }, c("closed"));
  const bk = rel({ per: wt("per", c("k4675")) }, c("k4675"));
  const bj = rel({ worst: wt("worst", c("joke")), phone: wt("phone", c("joke")), exp: wt("expensive", c("joke")), not: wt("not", c("joke")) }, c("joke"));
  const bs = rel({ twelve: wt("twelve", c("sun")), fine: c("fine"), fineEnd: wt("fine", c("fine")), p21: c("p21"), opened: wt("opened", c("p21")), two: wt("two", c("p21")),
    twist: c("twist"), plot: wt("plot", c("twist")) }, c("sun"));
  const bp = rel({ patw: wt("pattern", c("pattern")), loud: c("loud"), loudW: wt("loud", c("loud")), num: c("num"), number: wt("number", c("num")),
    tariff: wt("tariff", c("num")), deadline: wt("deadline", c("num")), deal: wt("deal", c("num")) }, c("pattern"));
  const ba = rel({ adjW: wt("adjectives", c("adj")), dec: c("dec"), trade: wt("trade", c("dec")), decW: wt("decimals", c("dec")) }, c("adj"));
  const bt = rel({ trem: c("trem"), beaut: wt("beautiful", c("trem")), like: wt("like", c("trem")), nothing: wt("nothing", c("trem")), p125: c("p125"), every: wt("everything", c("p125")) }, c("trem"));
  const bh = rel({ q: wt("question", c("hook")), asks: wt("asks", c("hook")) }, c("hook"));
  return ordered(ID, [
    { at: 0, native: true, el: (t) => <N0Ladder t={t} b={b0} /> },
    { at: c("n3"), native: true, el: (t) => <N3 t={t} b={b3} /> },
    { at: c("n2"), native: true, el: (t) => <N2 t={t} b={b2} /> },
    { at: c("n1"), native: true, el: (t) => <N1 t={t} b={b1} /> },
    { at: c("closed"), native: true, el: (t) => <N1b t={t} b={bc} /> },
    { at: c("k4675"), native: true, el: (t) => <N1c t={t} b={bk} /> },
    { at: c("joke"), native: true, el: (t) => <N1d t={t} b={bj} /> },
    { at: c("sun"), native: true, el: (t) => <N1e t={t} b={bs} /> },
    { at: c("pattern"), native: true, el: (t) => <N4 t={t} b={bp} /> },
    { at: c("adj"), native: true, el: (t) => <N5 t={t} b={ba} /> },
    { at: c("trem"), native: true, el: (t) => <N6 t={t} b={bt} /> },
    { at: c("hook"), native: true, el: (t) => <N7 t={t} b={bh} /> },
  ]);
} };
