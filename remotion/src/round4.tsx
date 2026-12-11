import React from "react";
import R4 from "../rounds/round4.json";
import { Dyn } from "./style/motion";
import type { BgMode } from "./style/Bg";
import { KPITriad } from "./scenes/KPITriad";
import { EquityCurve2D } from "./scenes/EquityCurve2D";
import { Formula } from "./scenes/Formula";
import { ChapterCard } from "./scenes/ChapterCard";
import { YearBars, Scatter, Heatmap, TierList } from "./scenes/Pack1";
import { ClaimReality, Rings, Underwater, Timeline, CostWaterfall } from "./scenes/Pack2";
import { HeroV2, ChecklistV2, VersusV2 } from "./scenes/Pack3";
import { MonthlyHeatmap, ReturnDist, Gauge, StrategyCards, BarRank, CorrMatrix, Notifications, WalkForward, Radar, Dumbbell, MultiEquity, DepthChart, Bubbles, KPIGrid, DualPanel, Exposure, QuoteVerdict, FeeCurve, VolumeProfile, PositionTool } from "./scenes/Pack5";
import { CandlesV2, CandlesRSI, BigStat, CodePanelV2, OutroV2, TakeawaysV3, MonteCarlo, RollingSharpe, TradeLog, GrossVsNet, Bollinger, Pipeline } from "./scenes/Pack4";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const REG: Record<string, React.FC<any>> = { KPITriad, EquityCurve2D, Formula, ChapterCard, YearBars, Scatter, Heatmap, TierList, ClaimReality, Rings, Underwater, Timeline, CostWaterfall, HeroV2, ChecklistV2, VersusV2, CandlesV2, CandlesRSI, BigStat, CodePanelV2, OutroV2, TakeawaysV3, MonteCarlo, RollingSharpe, TradeLog, GrossVsNet, Bollinger, Pipeline, MonthlyHeatmap, ReturnDist, Gauge, StrategyCards, BarRank, CorrMatrix, Notifications, WalkForward, Radar, Dumbbell, MultiEquity, DepthChart, Bubbles, KPIGrid, DualPanel, Exposure, QuoteVerdict, FeeCurve, VolumeProfile, PositionTool };
type Item = { n: number; comp: string; name: string; bg: string; props?: Record<string, unknown> };

export const ROUND4 = (R4 as Item[]).map((it) => {
  const C = REG[it.comp];
  if (!C) throw new Error(`round4: unknown comp ${it.comp}`);
  const Wrapped: React.FC = () => <Dyn seed={it.n}><C {...(it.props ?? {})} bg={it.bg as BgMode} /></Dyn>;
  return { id: `R4S${String(it.n).padStart(2, "0")}`, comp: Wrapped };
});
