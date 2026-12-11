// 03_bet — Rung 1: can it be taught? (40 s). Cues: r who jobs none accts five others dis audit parker disc notmagic four hook.
import React from "react";
import type { Act } from "./index";
import { mkWt } from "./index";
import CUES from "../cues.json";
import { Rung1, Who, Jobs, NoExp, Accts, Five, Others, Audit, Parker, Disc, NotMagic, FourCards } from "../figs/03";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["03_bet"].words;
const ID = "03_bet";
export const T03: Act = { id: ID, build: (c, dur) => {
  const wt = mkWt(WORDS, ID);
  const R = (w: string, from: string, after?: number) => wt(w, after ?? c(from)) - c(from);
  void dur;
  const who = { men: R("men", "who"), two: R("two", "who"), women: R("women", "who") };
  const jobs = { clerks: R("clerks", "jobs"), music: R("musicians", "jobs"), chess: R("chess", "jobs") };
  const none = { no: 0, trading: R("trading", "none"), exp: R("experience", "none"), source: R("source", "none") };
  const acc = { accts: R("accounts", "accts"), trade: R("trade", "accts") };
  const five = { yrs: R("years", "five"), src: R("source", "five"), one: R("one", "five"), dollars: R("dollars", "five"), total: R("total", "five") };
  const oth = { hundred: R("hundred", "others"), fifty: R("fifty", "others"), dis: R("sources", "dis") + (c("dis") - c("others")) };
  const aud = { audit: R("audit", "audit"), found: R("found", "audit") };
  const par = { parker: R("parker", "parker"), hedge: R("hedge", "parker"), src: R("source", "parker") };
  const dsc = { verdict: R("verdict", "disc"), disc: R("discipline", "disc"), beats: R("beats", "disc"), talent: R("talent", "disc") };
  const mg = { magic: R("magic", "notmagic"), secret: R("secret", "notmagic"), ind: R("indicator", "notmagic") };
  const fo = { four: 0, board: R("board", "four"), hook: c("hook") - c("four") };
  return [
    { at: 0, native: true, el: (t) => <Rung1 t={t} b={{ exp: R("experience", "r") }} /> },
    { at: c("who"), native: true, el: (t) => <Who t={t} b={who} /> },
    { at: c("jobs"), native: true, el: (t) => <Jobs t={t} b={jobs} /> },
    { at: c("none"), native: true, el: (t) => <NoExp t={t} b={none} /> },
    { at: c("accts"), native: true, el: (t) => <Accts t={t} b={acc} /> },
    { at: c("five"), native: true, el: (t) => <Five t={t} b={five} /> },
    { at: c("others"), native: true, el: (t) => <Others t={t} b={oth} /> },
    { at: c("audit"), native: true, el: (t) => <Audit t={t} b={aud} /> },
    { at: c("parker"), native: true, el: (t) => <Parker t={t} b={par} /> },
    { at: c("disc"), native: true, el: (t) => <Disc t={t} b={dsc} /> },
    { at: c("notmagic"), native: true, el: (t) => <NotMagic t={t} b={mg} /> },
    { at: c("four"), native: true, el: (t) => <FourCards t={t} b={fo} /> },
  ];
} };
