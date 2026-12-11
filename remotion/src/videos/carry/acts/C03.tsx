import React from "react";
import type { Act } from "./index";
import CUES from "../cues.json";
import { Roadmap } from "../story";
import { PersonHero, LogoAt } from "../../gpt2/media";
import { TwoLegs, VolumeDiscs, Contract, Converge, Parity, Century, NeverExpires, Timeline, Lemniscate, Constellation, Leash, EightClock, SignFlip, Spring } from "../figs/03";
const WORDS = (CUES as unknown as Record<string, { words: [number, string][] }>)["03_machine"].words;
const wt = (w: string, after: number) => (WORDS.find((x) => x[0] >= after - 0.01 && x[1].toLowerCase().startsWith(w)) ?? [after])[0];
// 03_machine — cues: step name funding product notbtc perp future expiry settle glue parity carry classic never shiller nobel nobel2 bitmex copied leash pay eight above longs below shorts spring pull
export const C03: Act = { id: "03_machine", build: (c) => {
  const r = (from: number, ...at: number[]) => at.map((x) => x - from);
  const tl = wt("nineteen", c("nobel")) - 0.2;
  return [
    { at: 0, native: true, el: (t) => <Roadmap t={t} step={2} /> },
    { at: c("name"), native: true, el: (t) => <TwoLegs t={t} b={r(c("name"), wt("carry", c("name")), wt("funding", c("funding"))) as [number, number]} /> },
    { at: c("product"), native: true, el: (t) => <VolumeDiscs t={t} b={r(c("product"), wt("isn't", c("notbtc")), wt("perpetual", c("perp"))) as [number, number]} /> },
    { at: c("future"), native: true, el: (t) => <Contract t={t} b={r(c("future"), wt("contract", c("future")), wt("expiry", c("expiry"))) as [number, number]} /> },
    { at: c("settle"), native: true, el: (t) => <Converge t={t} b={r(c("settle"), wt("real", c("settle")), wt("drift", c("glue"))) as [number, number]} /> },
    { at: c("parity"), native: true, el: (t) => <Parity t={t} b={r(c("parity"), wt("gap", c("parity")), wt("interest", c("carry")), wt("delivery", c("carry"))) as [number, number, number]} /> },
    { at: c("classic"), native: true, el: (t) => <Century t={t} b={r(c("classic"), wt("commodity", c("classic")), wt("century", c("classic"))) as [number, number]} /> },
    { at: c("never"), native: true, el: (t) => <NeverExpires t={t} b={wt("never", c("never")) - c("never")} /> },
    { at: c("shiller"), native: true, el: (t) => <PersonHero slug="robert-shiller" name="Robert Shiller" role="perpetual futures · Nobel 2013" year="1993" logo="nobel-prize" t={t} /> },
    { at: tl, native: true, el: (t) => <><Timeline t={t} b={[c("nobel2") - tl, 99]} /><LogoAt slug="nobel-prize" t={t} at={c("nobel2") - tl + 0.9} x={1180} y={250} h={70} /></> },
    { at: c("bitmex"), native: true, el: (t) => <><Lemniscate t={t} b={wt("crypto", c("bitmex")) - c("bitmex")} /><LogoAt slug="bitmex" t={t} at={wt("bitmex", c("bitmex")) - c("bitmex") - 0.2} x={960} y={190} h={90} /></> },
    { at: c("copied"), native: true, el: (t) => <><Constellation t={t} b={wt("every", c("copied")) - c("copied")} />
      <LogoAt slug="binance" t={t} at={0.3} x={330} y={170} h={56} /><LogoAt slug="hyperliquid" t={t} at={0.6} x={1590} y={170} h={56} /><LogoAt slug="bitmex" t={t} at={0.9} x={1590} y={860} h={50} /></> },
    { at: c("leash"), native: true, el: (t) => <Leash t={t} b={r(c("leash"), wt("leash", c("leash")), wt("funding", c("pay"))) as [number, number]} /> },
    { at: c("eight"), native: true, el: (t) => <EightClock t={t} b={wt("one", c("eight")) - c("eight")} /> },
    { at: c("above"), native: true, el: (t) => <SignFlip t={t} b={r(c("above"), wt("longs", c("longs")), wt("below", c("below")), wt("shorts", c("shorts"))) as [number, number, number]} /> },
    { at: c("spring"), native: true, el: (t) => <Spring t={t} b={r(c("spring"), wt("further", c("pull")), wt("harder", c("pull"))) as [number, number]} /> },
  ];
} };
