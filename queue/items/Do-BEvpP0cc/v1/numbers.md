# READ FIRST: null result. The rule does NOT hold as an edge
On the sealed years (2015-2026) it beat 86% of random-entry copies in money and 75% in Sharpe. The bar, fixed before any data, was 95%. It made far less than holding QQQ ($20,631 against $71,442) with a lower Sharpe (0.43 against 0.77). Its fall was smaller (-14.4% against -36.7%), but 15% in QQQ and 85% in bills with no rule fell only -5.3%. **Never say "there is an edge", "it works" or "safer thanks to the rule".**

**Method.** QQQ daily, Yahoo, adjusted for dividends. Learning 1999-03-10 to 2014-12-31, sealed 2015-01-02 to 2026-12-23. Decide at the close, trade at the next open, 0.02% per side, idle money in 13-week bills. $10,000 at the start of each period. Simulated, before taxes. Sharpe is over bills.
**Tries.** 21 versions for the rule (6 ideas, 12 neighbours, 3 more). Separately: 1,296 rules only to demonstrate over-tuning, and 6 mistake variants (stop x3, waiting, late, 3x).

## Main table (step1.log, step3.log, sealed.log)
| | Learning: end | Sharpe | Worst fall | Sealed: end | A year | Sharpe | Worst fall |
|---|---|---|---|---|---|---|---|
| Rule | $162,776 | 0.99 | -25.9% | $20,631 | 6.3% | 0.43 | -14.4% |
| Holding QQQ | $22,143 | 0.26 | -83.1% | $71,442 | 17.9% | 0.77 | -36.7% |
| Bills | $13,545 | | | $12,821 | 2.1% | | |
| 15.1% QQQ, rest bills, always | not run | | | $17,240 | 4.7% | 0.77 | -5.3% |
- Trades (detail.log): learning 197, 149 won, +1.35% each after fees. Sealed 135, 92 won (68%), +0.40% each; any stretch of the same length averaged +0.25% before fees. Average win +1.44%, loss -1.82%. Without the five best: x1.37 instead of x1.67 (trades only).
- Random entries, 10,000 copies: learning median $13,547, best 5% from $27,418, none above the rule. Sealed median $15,830, best 5% from $23,660.
- Year by year, rule / holding: 2015 6.2/6.6, 2016 -4.5/10.2, 2017 7.2/32.5, 2018 7.7/-2.7, 2019 -1.0/43.2, 2020 0.6/47.8, 2021 5.7/27.2, 2022 **24.3/-32.2**, 2023 10.1/52.1, 2024 19.0/27.5, 2025 9.3/21.2, 2026 -6.0/10.1. Ahead of holding in 2 of 12.
- Fees 0.05 / 0.10 / 0.20% a side, sealed: $19,026 / $16,621 / $12,683 (the last is below bills).
- Reshuffled sealed years, 2,000 histories, 63-day blocks: beats holding in 2.2%, loses money in 0.2%.
- Eleven other funds, sealed: none reaches 95% of random entries (best XLK 90%). Learning: 6 of 11.

## The forecast, written before opening (ai_log.md Entry 5)
| | Forecast | Real |
|---|---|---|
| Rule, end | about $22,000 | $20,631 |
| Sharpe | 0.5 | 0.43 |
| Worst fall | -20% | -14.4% |
| Trades won | 70% | 68% |
| Holding, end | about $60,000 | $71,442 |
| Passes "it works" | 65% likely | it did not |
| Under half of holding's fall | 60% likely | yes |
Limits: one forecast, not proof of skill. Claude's knowledge reaches about October 2026, so it is **not blind** to these years; the holding figure in particular leans on memory. Halving the Sharpe was a deliberate discount for having searched.

## Typical mistakes, defined before opening, same engine
| | Learning (rule $162,776) | Sealed (rule $20,631) |
|---|---|---|
| Stop loss 2 / 3 / 5% | $31,742 / $36,861 / $50,768 | $13,225 / $10,328 / $11,890 |
| Wait for a green day to buy | $38,460 | $12,944 |
| Fill one close late | $44,337 | $13,728 |
| Sell at the first green day (one of the 21) | $64,772 | $17,392 |
| Best of 1,296 rules on 2013-2014 | Sharpe 2.69 on those two years | 0.34 after, fall -32.7% |
| Tripled | $6.4M, -63.4%, simulated fund | $38,677, -43.3%, real TQQQ; holding TQQQ $277,848, -81.6% |
- The 3% stop hit 37 of 135 sealed trades; in 32 the rule without it ended better. Resampling trades: the stop costs money in over 99.9%.
- Waiting and being late cost in 97% and 96% of sealed block resamples; first green day only 82%, so call that one weak.
- Over-tuning repeated on 12 two-year windows inside the learning years: average Sharpe 1.80 on the window, 0.45 on the next two years. The locked rule's 1.22 on those next years is flattered (it was chosen on them): don't use it.
- "Late" means the next close instead of the next open.

## Examples (real QQQ prices, detail.log)
- Typical winner: third red close 2024-02-21, buy 02-22 at $434.49, sell 02-23 at $439.65: +1.15% after fees, $115 on $10,000.
- Worst: buy 2025-02-25 at $519.24, sell 03-17 at $479.61: -7.67%, $767.

## Checks
- verify.py, plain Python, shares and dollars, no shared code: $162,776 and -25.9% on learning, $20,631 and -14.4% on sealed. Same prices, so it checks the code and not the data.
- Cutting the file at 99 dates changed no decision.
- "2 red days" ended at $44,662 on the sealed years (Sharpe 0.79). It was rejected on the learning years (0.58). Picking it now would be choosing with the answers in hand.
- The stop variants pay one exit fee twice (0.02% per stopped trade), too small to matter.
