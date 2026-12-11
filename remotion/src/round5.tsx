import React from "react";
import R5 from "../rounds/round5.json";
import { Bg, BgMode, Sky, SkySpec } from "./style/Bg";
type Item = { n: number; name: string; mode?: string; spec?: SkySpec };
export const ROUND5 = (R5 as unknown as Item[]).map((it) => {
  const Comp: React.FC = () => (it.spec ? <Sky spec={it.spec} /> : <Bg mode={it.mode as BgMode} />);
  return { id: `R5S${String(it.n).padStart(2, "0")}`, comp: Comp };
});
