// EVCOIN — "The formula that beats prop trading firms" (source Gvp2E_v0nuI, Revelio Trading). One sky, one SVG stage, cues from voice TTS.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Bg } from "../../style/Bg";
import { C } from "../../style/tokens";
import CUES from "./cues.json";
import { ActDef, Hud, Svg, rp } from "./kit";
import { A01, A02, A03, A04, A05 } from "./acts1";
import { A06, A07, A08, A09 } from "./acts2";
import { A10, A11, A12, A13, A14 } from "./acts3";

export const FPS = 30;
const GAP = 0.5;
const ACTS: ActDef[] = [A01, A02, A03, A04, A05, A06, A07, A08, A09, A10, A11, A12, A13, A14];
type CueFile = Record<string, { dur: number; cues: Record<string, number> }>;
const CU = CUES as unknown as CueFile;

export const planActs = (only?: string) => { let t = 0.3; return ACTS.filter((a) => CU[a.id] && (!only || a.id === only)).map((a) => { const s = t; t += CU[a.id].dur + GAP; return { ...a, start: s, dur: CU[a.id].dur }; }); };
export const framesFor = (only?: string) => { const P = planActs(only); const l = P[P.length - 1]; return Math.ceil((l.start + l.dur + 1.2) * FPS); };

export const EvcoinFull: React.FC<{ only?: string }> = ({ only }) => {
  const f = useCurrentFrame(); const T = f / FPS; const P = planActs(only); const total = framesFor(only);
  let cur = 0; P.forEach((a, i) => { if (T >= a.start - 0.2) cur = i; });
  const idx = ACTS.findIndex((a) => a.id === P[cur].id);
  return (
    <AbsoluteFill style={{ background: "#04090D" }}>
      <Bg mode="mixHorizon" />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 66% 62% at 50% 48%, rgba(4,9,13,0.70) 0%, rgba(4,9,13,0.46) 58%, rgba(4,9,13,0.06) 100%)" }} />
      <Svg>
        <Hud T={T} chapter={P[cur].chapter} n={idx + 1} total={ACTS.length} solved={idx >= 12} />
        {P.map((a, i) => {
          const lt = T - a.start; const next = i + 1 < P.length ? P[i + 1].start - a.start : 1e9;
          if (lt < -0.3 || lt > next + 0.4) return null;
          const cues = CU[a.id].cues; const q = (n: string) => { const v = cues[n]; if (v === undefined) throw new Error(`${a.id}: cue ${n} missing`); return v; };
          const o = (i === 0 ? 1 : rp(lt, -0.2, 0.35)) * (1 - rp(lt, next - 0.15, 0.35));
          return <g key={a.id} opacity={o}>{a.el(Math.max(0, lt), q, a.dur)}</g>;
        })}
      </Svg>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 4, background: "rgba(255,255,255,0.10)" }}><div style={{ width: `${(f / total) * 100}%`, height: "100%", background: C.peach }} /></div>
      {P.map((a) => <Sequence key={a.id} from={Math.round(a.start * FPS)} durationInFrames={Math.ceil(a.dur * FPS) + 2}><Audio src={staticFile(`evcoin/${a.id}.wav`)} /></Sequence>)}
    </AbsoluteFill>
  );
};
