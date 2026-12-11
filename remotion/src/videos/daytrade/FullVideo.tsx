// DAYTRADE v1 — full video (9 day-trading strategies, 1,000 settings, 3.58M trades; the survivor is a rectangle). One FULL-SCREEN geometric figure at a time on one constant sky.
// Each act (narration section) is a list of hook specs keyed to word-level cues (cues.json, from voice/tts.py {markers}).
import React from "react";
import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Bg } from "../../style/Bg";
import { C } from "../../style/tokens";
import CUES from "./cues.json";
import { HW, HH } from "../gpt2/hooks";
import { ACTS, Spec } from "./acts";

export const FPS = 30;
const GAP = 0.5;
type CueFile = Record<string, { dur: number; cues: Record<string, number> }>;
const CU = CUES as unknown as CueFile;
const EZ = Easing.bezier(0.22, 1, 0.36, 1);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SC = 1.47, OX = (1920 - HW * SC) / 2, OY = 78;

export const planActs = (only?: string) => { let t = 0.3; return ACTS.filter((a) => CU[a.id] && (!only || a.id === only)).map((a) => { const s = t; t += CU[a.id].dur + GAP; return { ...a, start: s, dur: CU[a.id].dur }; }); };
export const framesFor = (only?: string) => { const P = planActs(only); const l = P[P.length - 1]; return Math.ceil((l.start + l.dur + 1.2) * FPS); };

const Stage: React.FC<{ specs: Spec[]; T: number }> = ({ specs, T }) => {
  const r = (t0: number, d = 0.6) => interpolate(T, [t0, t0 + d], [0, 1], { ...cl, easing: EZ });
  return <>{specs.map((h, i) => { const end = i + 1 < specs.length ? specs[i + 1].at : h.until ?? 1e9; if (T < h.at - 0.05 || T > end + 0.45) return null;
    const tin = r(h.at, 0.55), tout = r(end, 0.4); const o = r(h.at, 0.22) * (1 - tout); const k = (h.k ?? 1) * (0.93 + 0.07 * tin + 0.08 * tout);
    const filter = undefined; // render cost (box CPU, no GPU): no full-frame blur/drop-shadow filters; crossfade = opacity + scale only
    if (h.native) return <div key={i} style={{ position: "absolute", inset: 0, opacity: o, transform: `scale(${k})`, filter }}>{h.el(Math.max(0, T - h.at))}</div>;
    return <div key={i} style={{ position: "absolute", left: OX, top: OY, width: HW, height: HH, transformOrigin: "0 0", transform: `scale(${SC}) translate(${HW / 2 + (h.dx ?? 0)}px, ${HH / 2 + (h.dy ?? 0)}px) scale(${k}) translate(${-HW / 2}px, ${-HH / 2}px)`, opacity: o, filter }}>{h.el(Math.max(0, T - h.at))}</div>; })}</>;
};

export const DaytradeFull: React.FC<{ only?: string }> = ({ only }) => {
  const f = useCurrentFrame(); const T = f / FPS; const P = planActs(only); const total = framesFor(only);
  return (
    <AbsoluteFill style={{ background: "#04090D" }}>
      <Bg mode="mixHorizon" />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 62% 56% at 50% 46%, rgba(4,9,13,0.62) 0%, rgba(4,9,13,0.34) 55%, rgba(4,9,13,0) 100%)" }} />
      {P.map((a, ai) => { const cues = CU[a.id].cues; const cue = (n: string) => { const v = cues[n]; if (v === undefined) throw new Error(`${a.id}: cue ${n} missing`); return v; };
        const specs = a.build(cue, CU[a.id].dur); const lt = T - a.start; const nextStart = ai + 1 < P.length ? P[ai + 1].start - a.start : 1e9;
        if (lt < -0.6 || lt > nextStart + 0.6) return null;
        const last = specs[specs.length - 1]; if (last && last.until === undefined) last.until = nextStart;
        return <Stage key={a.id} specs={specs} T={lt} />; })}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 4, background: "rgba(255,255,255,0.10)" }}><div style={{ width: `${(f / total) * 100}%`, height: "100%", background: C.peach }} /></div>
      {P.map((a) => <Sequence key={a.id} from={Math.round(a.start * FPS)} durationInFrames={Math.ceil(a.dur * FPS) + 2}><Audio src={staticFile(`daytrade/${a.id}.wav`)} /></Sequence>)}
    </AbsoluteFill>
  );
};
