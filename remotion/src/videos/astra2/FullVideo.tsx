import React from "react";
import { Composition, Sequence, registerRoot } from "remotion";
import { A01, A02, A03, A04 } from "./acts1";
import { REST } from "./acts2";
import { Act, Brand, CUES, FPS, Stages } from "./kit";
const ACTS: Act[] = [A01, A02, A03, A04, ...REST], fr = (s: number) => Math.round(s * FPS), ids = Object.keys(CUES).sort();
const starts = ids.map((a, i) => (i ? fr(CUES[a].start) : 0)), last = CUES[ids[ids.length - 1]], TOTAL = fr(last.start + last.dur + 2.4);
const One: React.FC<{ a: Act }> = ({ a }) => { const c = CUES[a.id], off = fr(c.start) - starts[ids.indexOf(a.id)]; return <Stages list={a.build((n) => { const v = c.cues[n]; if (v === undefined) throw new Error(`${a.id}: no cue ${n}`); return fr(c.start + v) - fr(c.start) + off; }, fr(c.dur) + off)} />; };
/** Silent picture: voice, music and effects are mixed on the box. */
export const Astra2Full: React.FC = () => <div style={{ position: "absolute", inset: 0, background: "#000", isolation: "isolate" }}>{ACTS.map((a) => { const i = ids.indexOf(a.id); return <Sequence key={a.id} from={starts[i]} durationInFrames={(starts[i + 1] ?? TOTAL) - starts[i]}><One a={a} /></Sequence>; })}<Brand /></div>;
registerRoot(() => <Composition id="Astra2Full" component={Astra2Full} fps={30} width={1920} height={1080} durationInFrames={TOTAL} />);
