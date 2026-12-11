import React from "react";
import { Act } from "./index";
import { VaultTie, DecLens, Rescale, Annulus, SlopeDecay, Curves, Overfit, Plateau } from "../figs/A06";
import { DataGap } from "../figs/A05";
import { Roadmap } from "../story";
import { LogoAt } from "../media";
import { wordT } from "../figs/A12";
const w = wordT("07_vault");
// 07_vault — cues: step open tie dec better barely med lg worse inside train test pass6 mem chinback plateau
export const A07: Act = { id: "07_vault", build: (c) => { const d = (a: string, b: string) => c(b) - c(a); return [
  { at: 0, native: true, el: (t) => <Roadmap t={t} step={5} /> },
  { at: c("open"), native: true, el: (t) => <VaultTie t={t} b={[d("open", "tie")]} /> },
  { at: c("dec"), native: true, el: (t) => <DecLens t={t * 1.3} /> },
  { at: c("better"), native: true, el: (t) => <Rescale t={t * 1.2} b={[d("better", "barely") * 1.2]} /> },
  { at: c("med"), native: true, el: (t) => <Annulus t={t} /> },
  { at: c("lg"), native: true, el: (t) => <SlopeDecay t={t} b={[d("lg", "worse")]} /> },
  { at: c("inside"), native: true, el: (t) => <Curves t={t} b={[d("inside", "train"), d("inside", "test")]} /> },
  { at: c("pass6"), native: true, el: (t) => <Overfit t={t} b={[d("pass6", "mem")]} /> },
  { at: c("chinback"), native: true, el: (t) => { const k = 1.5; return <>
    <DataGap t={t * k} b={[(w("eighty", c("chinback")) - c("chinback")) * k]} />
    <LogoAt slug="google-deepmind" t={t} at={w("chinchilla", c("chinback")) - c("chinback")} x={1580} y={200} h={60} label="Chinchilla" />
  </>; } },
  { at: c("plateau"), native: true, el: (t) => <Plateau t={t} /> },
]; } };
