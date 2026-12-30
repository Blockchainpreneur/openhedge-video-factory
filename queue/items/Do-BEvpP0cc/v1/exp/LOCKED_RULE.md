# Locked 2026-12-26 23:52:01 UTC, before opening the sealed years
QQQ, daily prices adjusted for dividends. Decide after the close, act at the next open.
1. Count red days: a close lower than the close before.
2. After three red days in a row, buy QQQ with the whole account at the next open.
3. Hold until a day closes above the previous day's high. Sell at the next open.
4. The rest of the time, wait in 13-week Treasury bills.
Cost 0.02% per side. No stop, no leverage, no shorting. A fourth or fifth red day changes nothing. If three red days are standing on the day of a sale, it can't happen: a close above yesterday's high is a green day.
Code: RULE() in mistakes.py, with lib.py. Sealed run: open_seal.py, run once.
