// v2 reuses the exact source numbers of the cash-and-carry video (see ../carry/data.ts). Read-only.
export { SRC, EQUITY_YE, EQUITY_PATH, FUNDING90, PAYMENTS, rng } from "../carry/data";
import { EQUITY_YE } from "../carry/data";
/** The dollar's balance at the START of each chapter of the v2 timeline (exact, compounded from SRC.years). Final shown = SRC.final 1.875. */
export const CHAPTERS = [
  { year: "2019", name: "The bill", bal: 1.0 },
  { year: "2020", name: "The crash", bal: EQUITY_YE[1] },
  { year: "2021", name: "The mania", bal: EQUITY_YE[2] },
  { year: "2022", name: "The collapse", bal: EQUITY_YE[3] },
  { year: "2024", name: "Wall Street", bal: EQUITY_YE[5] },
  { year: "2025", name: "The crowd", bal: EQUITY_YE[6] },
  { year: "2026", name: "The verdict", bal: EQUITY_YE[7] },
];
