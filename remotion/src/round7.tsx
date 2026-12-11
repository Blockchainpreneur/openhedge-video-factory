import React from "react";
import R7 from "../rounds/round7.json";
import { Dyn } from "./style/motion";
import type { BgMode } from "./style/Bg";
import { DerivativeSlope, IntegralArea, LimitPi, EulerE, Doubling, LogScale, PowerLaw, KochFractal } from "./scenes/Pack7A";
import { StdDevSquares, SqrtN, CLTDice, RandomWalkSqrtT, RegressionToMean, EVSeesaw, BayesAreas, PascalBinomial, MonteCarloPi } from "./scenes/Pack7B";
import { UnitCircleWave, Epicycles, CorrelationAngle, RiskPythagoras, MatrixTransform, Eigenvectors, CovarianceEllipse, GeoVsArith } from "./scenes/Pack7C";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const REG: Record<string, React.FC<any>> = { DerivativeSlope, IntegralArea, LimitPi, EulerE, Doubling, LogScale, PowerLaw, KochFractal, StdDevSquares, SqrtN, CLTDice, RandomWalkSqrtT, RegressionToMean, EVSeesaw, BayesAreas, PascalBinomial, MonteCarloPi, UnitCircleWave, Epicycles, CorrelationAngle, RiskPythagoras, MatrixTransform, Eigenvectors, CovarianceEllipse, GeoVsArith };
type Item = { n: number; comp: string; name: string; bg: string; props?: Record<string, unknown> };
export const ROUND7 = (R7 as Item[]).map((it) => {
  const C = REG[it.comp];
  if (!C) throw new Error(`round7: unknown comp ${it.comp}`);
  const Wrapped: React.FC = () => <Dyn seed={it.n}><C {...(it.props ?? {})} bg={it.bg as BgMode} /></Dyn>;
  return { id: `R7S${String(it.n).padStart(2, "0")}`, comp: Wrapped };
});
