// Full video: act 01 is the approved test (Seda4); acts 02 to 10 are the scenes of Scenes.tsx on the timeline of tl.json.
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Wrap, flips } from "../mini/kit";
import { SS, Seda4, useF } from "../mini/Seda4";
import { FR, SC } from "./Scenes";
import TL from "./tl.json";
const cuts = TL.sc.flatMap((s) => [s.a, ...s.cut]);
export const Full: React.FC = () => { const f = useF(); if (f < TL.sc[0].a) return <Seda4 />; const s = [...TL.sc].reverse().find((x) => f >= x.a)!, w = flips(f, cuts, 1), S = SC[s.id], zm = 1 + (0.02 * (f - s.a)) / (s.z - s.a); FR.f = f; return <Wrap w={w} z={zm}><S key={s.id} f={f} fi={Math.floor(f)} a={s.a} z={s.z} k={s.k} ink={w ? "#000" : "#fff"} bg={w ? "#fff" : "#000"} /></Wrap>; };
registerRoot(() => <Composition id="Full" component={Full} fps={30 * SS} width={1920} height={1080} durationInFrames={TL.D * SS} />);
