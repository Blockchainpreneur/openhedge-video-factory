// v3 reuses the exact source numbers of the cash-and-carry video (see ../carry/data.ts). Read-only.
// Series marked ILLUSTRATIVE in ../carry/data.ts are shapes only: never label a value on them that is not in SRC.
export { SRC, EQUITY_YE, EQUITY_PATH, FUNDING90, PAYMENTS, rng } from "../carry/data";
import { SRC } from "../carry/data";
/** The impossible question, exact: greedy (coral) vs boring (mint). Derived: out = fees + hedge = 38.3 ("thirty-eight out"). */
export const RIDDLE = { gIn: SRC.gFunding, gFees: SRC.gFees, gHedge: SRC.gHedge, gOut: -(SRC.gFees + SRC.gHedge), gNet: SRC.gNet, bNet: SRC.cagr, bYears: 8 };
