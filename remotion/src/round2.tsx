import React from "react";
import R2 from "../rounds/round2.json";
import { Dyn } from "./style/motion";
import type { BgMode } from "./style/Bg";
import { LightStatement } from "./scenes/LightStatement";
import { KPITriad } from "./scenes/KPITriad";
import { EquityCurve2D } from "./scenes/EquityCurve2D";
import { Formula } from "./scenes/Formula";
import { CodePanel } from "./scenes/CodePanel";
import { ChapterCard } from "./scenes/ChapterCard";
import { Outro } from "./scenes/Outro";
import { Ranking } from "./scenes/Ranking";
import { YearBars, Scatter, Heatmap, TierList } from "./scenes/Pack1";
import { ClaimReality, Rings, Candles, Underwater, Timeline, CostWaterfall } from "./scenes/Pack2";
import { HeroV2, ChecklistV2, VersusV2, TakeawaysV2 } from "./scenes/Pack3";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const REG: Record<string, React.FC<any>> = { LightStatement, KPITriad, EquityCurve2D, Formula, CodePanel, ChapterCard, Outro, Ranking, YearBars, Scatter, Heatmap, TierList, ClaimReality, Rings, Candles, Underwater, Timeline, CostWaterfall, HeroV2, ChecklistV2, VersusV2, TakeawaysV2 };
type Item = { n: number; comp: string; name: string; bg: string; focus?: number[]; props?: Record<string, unknown> };

export const ROUND2 = (R2 as Item[]).map((it) => {
  const C = REG[it.comp];
  const Wrapped: React.FC = () => <Dyn focus={it.focus as [number, number, number]} seed={it.n}><C {...(it.props ?? {})} bg={it.bg as BgMode} /></Dyn>;
  return { id: `R2S${String(it.n).padStart(2, "0")}`, comp: Wrapped };
});
