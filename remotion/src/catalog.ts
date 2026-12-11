import React from "react";
import type { BgMode } from "./style/Bg";
import { NegHero } from "./scenes/NegHero";
import { LightStatement } from "./scenes/LightStatement";
import { KPITriad } from "./scenes/KPITriad";
import { EquityCurve2D } from "./scenes/EquityCurve2D";
import { EquityCurve3D } from "./scenes/EquityCurve3D";
import { Formula } from "./scenes/Formula";
import { CodePanel } from "./scenes/CodePanel";
import { ChapterCard } from "./scenes/ChapterCard";
import { Outro } from "./scenes/Outro";
import { Ranking } from "./scenes/Ranking";
import { YearBars, Histogram, Scatter, Heatmap, Funnel, TierList, Checklist, Versus } from "./scenes/Pack1";
import { ClaimReality, Rings, Candles, Underwater, Takeaways, Timeline, CostWaterfall } from "./scenes/Pack2";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Entry = [React.FC<any>, string, [BgMode, BgMode], Record<string, unknown>?];
const T: Entry[] = [
  [NegHero, "Opening keynote", ["light", "splitV"]],
  [LightStatement, "Big statement", ["light", "mixFade"]],
  [KPITriad, "3 metrics", ["neg", "lightGrain"]],
  [EquityCurve2D, "2D curve", ["neg", "splitH"]],
  [EquityCurve3D, "3D curve", ["neg", "mixFade"]],
  [Formula, "Formula", ["light", "splitV"]],
  [CodePanel, "Code on glass", ["neg", "lightGrain"]],
  [ChapterCard, "Chapter card", ["light", "splitV"], { n: 3, title: "Adding real fees" }],
  [Outro, "Close + CTA", ["neg", "light"]],
  [Ranking, "Claimed vs tested ranking", ["neg", "lightGrain"]],
  [YearBars, "Year-by-year bars", ["neg", "light"]],
  [Histogram, "Histogram vs random", ["neg", "mixFade"]],
  [Scatter, "Scatter + correlation", ["neg", "splitV"]],
  [Heatmap, "Parameter heatmap", ["neg", "lightGrain"]],
  [Funnel, "Selection funnel", ["light", "neg"]],
  [TierList, "Tier list", ["neg", "splitV"]],
  [Checklist, "Quality checklist", ["neg", "light"]],
  [Versus, "A ≈ B comparison", ["splitV", "diagonal"]],
  [ClaimReality, "Claim vs reality", ["splitV", "lightCardOnNeg"]],
  [Rings, "iOS rings", ["light", "neg"]],
  [Candles, "Annotated candles", ["neg", "mixFade"]],
  [Underwater, "Drawdown chart", ["neg", "splitH"]],
  [Takeaways, "Numbered takeaways", ["light", "neg"]],
  [Timeline, "Timeline", ["mixFade", "diagonal"]],
  [CostWaterfall, "Cost waterfall", ["neg", "lightGrain"]],
];
export const BG_LABEL: Record<BgMode, string> = { neg: "Negative", light: "Light", lightGrain: "Light + negative texture", splitV: "Half & half (vertical)", splitH: "Half & half (horizontal)", mixFade: "Mixed (light → negative fade)", diagonal: "Mixed (diagonal)", lightCardOnNeg: "Mixed (light card on negative)", mixDeep: "Mixed deep (thin sky, more negative)", mixHorizon: "Mixed horizon (negative sky, light horizon)", mixHorizonLow: "Horizon low", mixFadeDim: "mixFade dimmed", horizonThin: "Horizon thin (white last 8%)", nightTeal: "Night teal", lavender: "Lavender dusk", horizonClean: "Horizon clean (no clouds)", ink: "Deep ink" };
export const CATALOG = T.flatMap(([comp, name, bgs, props], i) => bgs.map((bg, j) => ({ id: `S${String(i * 2 + j + 1).padStart(2, "0")}`, comp, name, bg, props: { ...(props ?? {}), bg } })));
