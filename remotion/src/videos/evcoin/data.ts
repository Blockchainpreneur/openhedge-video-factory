// EVCOIN — every number shown on screen. Source = Revelio Trading, "The formula that beats prop trading firms" (youtube Gvp2E_v0nuI):
// transcript + frames. [W] = checked on the web (queue/items/Gvp2E_v0nuI/v1/context.md). [calc] = our arithmetic on his inputs.
export const SRC = {
  example: { p: "10%", payout: "$1,000", fee: "$150", ev: "−$50" },
  // FTMO 2-Step, $200,000 simulated account [W ftmo.com]
  ftmo: { size: "$200,000", maxLoss: "10%", split: "80%", target1: "10%", target2: "5%", feeEur: "€1,080", feeUsd: "$1,257" },
  odds: { s1: "50%", s2: "66.67%", funded: "50%", all: "16.67%" },
  payout: { gross: "$20,000", share: "$16,000", withRefund: "$17,257", ev: 1619.17 },
  twelve: { cost: "$15,084", back: "$34,514", net: "$19,430" },
  // costs: his estimate 5–15 % relative cut; EV 1,188.23 is his figure (rounded inputs; exact maths gives 1,187.74)
  costs: { lo: "5%", hi: "15%", p: "14.17%", ev: 1188 },
  // [calc] (1 − 0.1417)^20 = 0.047 ≈ 1 in 21 · $1,257 / 5 % = $25,140
  calc: { twentyFail: "≈ 1 in 21", bankrollNeeded: "≈ $25,000" },
  bankroll: { total: "$1,000", perAccount: "$50", pct: "5%" },
  offer: { fixed: "$2,500", cut: "7%" },
} as const;
