import React from "react";
import R6 from "../rounds/round6.json";
import { Dyn } from "./style/motion";
import type { BgMode } from "./style/Bg";
import { UnitGrid100, UnitGrid1000, CoinFlips, LuckyMonkeys, GaltonBoard, SampleSize, EVTree, BayesArea, KellyCurve, VolDrag, Compounding, RuinProb } from "./scenes/Pack6A";
import { FibSpiral, FibRetracement, GoldenRatio, MAWindow, EMAWeights, SigmaBands, FourierSum, CorrMorph, LeastSquares, MeanReversion, Fractal3TF, SharpeSlope } from "./scenes/Pack6B";
import { DecisionTree, KMeans, NeuralNet, GradientDescent, GridSearch, Overfit, OrderMatching, LookAhead, SortBars, Genetic, MarkovRegimes, BacktestFlow } from "./scenes/Pack6C";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const REG: Record<string, React.FC<any>> = { UnitGrid100, UnitGrid1000, CoinFlips, LuckyMonkeys, GaltonBoard, SampleSize, EVTree, BayesArea, KellyCurve, VolDrag, Compounding, RuinProb, FibSpiral, FibRetracement, GoldenRatio, MAWindow, EMAWeights, SigmaBands, FourierSum, CorrMorph, LeastSquares, MeanReversion, Fractal3TF, SharpeSlope, DecisionTree, KMeans, NeuralNet, GradientDescent, GridSearch, Overfit, OrderMatching, LookAhead, SortBars, Genetic, MarkovRegimes, BacktestFlow };
type Item = { n: number; comp: string; name: string; bg: string; props?: Record<string, unknown> };
export const ROUND6 = (R6 as Item[]).map((it) => {
  const C = REG[it.comp];
  if (!C) throw new Error(`round6: unknown comp ${it.comp}`);
  const Wrapped: React.FC = () => <Dyn seed={it.n}><C {...(it.props ?? {})} bg={it.bg as BgMode} /></Dyn>;
  return { id: `R6S${String(it.n).padStart(2, "0")}`, comp: Wrapped };
});
