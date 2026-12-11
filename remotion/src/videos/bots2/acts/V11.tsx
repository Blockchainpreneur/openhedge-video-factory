// 11_forward — Upgrade 8, a frozen calendar (dur 48.8 s).
// SFX cues: r (ladder), y26 metal (padlock slams on the v1 vault), open (lock swings open), dev pill_down ("v2" drops), ahm paper (card),
// quote ding_low (quote lands), write (sheet + pen), freeze ice (hex ice over code), end metal (flag plants), log roll (empty month slots roll in),
// pubf stamp (first seal slams), hook riser ("?").
// v2 not run: forward months are EMPTY dashed slots, never filled; no dates, no counts, no counters. Quote shortened to 9 words on the card.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Ladder8 } from "../story";
import { ordered } from "../../bots/figs/10";
import { Vault11, Dev11, Ahm11, Prereg11, Freeze11, Publish11, Clock11, Hook11 } from "../figs/11";

const ID = "11_forward";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)[ID].words;
export const V11: Act = { id: ID, build: (c) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after = from) => wt(w, c(after)) - c(from);
  const P = "prob";
  return ordered(ID, [
    // r · Ladder8, upgrade 8 lit
    { at: 0, native: true, el: (t) => <Ladder8 t={t} step={8} /> },
    // prob → after · "the problem"; METAL on y26: padlock slams; Jan→Sep light; "Jan–Sep 2026" on "twenty-six"; lock opens on "opened"; blueprint stack lands on it ("designed after")
    { at: c(P), native: true, el: (t) => <Vault11 t={t} b={[c("y26") - c(P), R("january", P, "y26"), R("september", P, "y26"), R("twenty-six", P, "y26"), R("locked", P, "y26"),
      c("open") - c(P), R("opened", P, "open"), c("after") - c(P), R("designed", P, "after"), R("after", P, "after")]} /> },
    // dev · PILL_DOWN: "v2" drops; "development data" slaps on "development"; empty dashed "forward" frame
    { at: c("dev"), native: true, el: (t) => <Dev11 t={t} b={[R("version", "dev"), R("development", "dev")]} /> },
    // ahm/quote · card on the cue; dots on "Harvey"/"Markowitz"; DING_LOW: quote line 1 on quote, line 2 + "live" slots on "live"; a dot runs on "experience"
    { at: c("ahm"), native: true, el: (t) => <Ahm11 t={t} b={[R("harvey", "ahm"), R("markowitz", "ahm"), c("quote") - c("ahm"), R("live", "ahm", "quote"), R("experience", "ahm", "quote")]} /> },
    // write/list · sheet + pen on "write"; "every rule"; scribbles until "down"; 5 lines tick on markets / conditions / costs / fitness / pass
    { at: c("write"), native: true, el: (t) => <Prereg11 t={t} b={[R("write", "write"), R("rule", "write"), R("down", "write"), c("list") - c("write"),
      R("conditions", "write", "list"), R("costs", "write", "list"), R("fitness", "write", "list"), R("pass", "write", "list")]} /> },
    // freeze/end/log · ICE over "{ }" on the cue; "code frozen"; METAL: flag plants on end; "end date"; ROLL: empty month slots from log; "month by month"; "?" on "exist"
    { at: c("freeze"), native: true, el: (t) => <Freeze11 t={t} b={[R("code", "freeze"), c("end") - c("freeze"), R("end", "freeze", "end"), c("log") - c("freeze"), R("month", "freeze", "log"), R("exist", "freeze", "log")]} /> },
    // pubf/count · STAMP: "failures · published" on the cue; second seal "versions tried · published" on count (no counter)
    { at: c("pubf"), native: true, el: (t) => <Publish11 t={t} b={[R("failures", "pubf"), c("count") - c("pubf"), R("versions", "pubf", "count"), R("tried", "pubf", "count")]} /> },
    // joke/joke2 · clock: "1 test" on "test", "can't cheat" on "cheat"; future half dashed on joke2; "?" on "answer"; hands slow on "yet"
    { at: c("joke"), native: true, el: (t) => <Clock11 t={t} b={[R("test", "joke"), R("cheat", "joke"), c("joke2") - c("joke"), R("answer", "joke", "joke2"), R("yet", "joke", "joke2")]} /> },
    // hook · RISER: "?" over the faint blueprint rings
    { at: c("hook"), native: true, el: (t) => <Hook11 t={t} /> },
  ]);
} };
