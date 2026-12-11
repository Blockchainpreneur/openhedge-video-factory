# ORB v2 — script (video-script skill)

**Impossible question:** same strategy, same rules, same 8 years: $25,000 → $6.6M, or $18,587 after a −96% crash. The difference: two cents. **Answer (finale):** the stop size was the edge (2¢+2¢ = 27% of a 15¢ stop vs 7% of a 60¢ stop).

**Self-score (bored-viewer pass done):** hook 9 · curiosity slope 9 · humor density 9 (≈1 per 45 s) · mechanism clarity 9 · finale payoff 9 · CTA fit 9 · accuracy 10.

**Closing order:** finale → product CTA (Lab / .xyz + public Hyperliquid account) → part 2 → like & follow (last).

## 01_cold
Same strategy. Same rules. Same eight years. Twenty-five thousand dollars became six point six million. Or into eighteen thousand, after a ninety-six percent crash. The difference was two cents. Not two percent. Two cents.

By the end you'll have the exact rules, the coin-flip test that exposes fake edges, the two-cent check for any backtest, and a plug-and-play option for people who'd rather not code at all. But first: one version refuses to die.

## 02_paper
It started with a paper called Can Day Trading Really Be Profitable? When a paper asks a question in its title, the answer is usually no. These two said yes. Bold. Carlo Zarattini, from Concretum Research, and Andrew Aziz, from Peak Capital Trading and Bear Bull Traders.

One trade a day on QQQ, the Nasdaq one hundred. Twenty-five thousand dollars became a hundred and ninety-two thousand. Buy and hold ended at sixty-seven thousand. On TQQQ, the three-times leveraged version: plus one thousand four hundred and eighty-five percent. And in a footnote near the end, a tighter stop: plus nine thousand three hundred and fifty percent.

So I did what I always do with a number like that. I tried to kill it. Five attacks. Can I reproduce it? Is it luck? Is the giant number even possible? What do two cents do? And what's left standing? My money was on it dying at attack two.

## 03_rules
The rules fit on a napkin. The market opens at nine thirty. You watch one five-minute candle on QQQ. Green, you buy at nine thirty-five. Red, you sell short. Flat, you go back to bed. Your stop sits at the other edge of that candle. Your target is ten times what you risked, and if nothing happens, you close at four. One percent of the account at risk, up to four times leverage, because that's what brokers give day traders.

The idea isn't new. Toby Crabel wrote about opening range breakouts in nineteen ninety. The logic: the open is when all of last night's news finally gets a price, and the first candle shows which side showed up with more conviction.

Rules this simple usually mean one thing. The edge is fake. Let's find out.

## 04_reproduce
Attack one. Can I reproduce it? My data: every minute of Nasdaq trading, from May twenty eighteen to October twenty twenty-six. I'm missing their first two years, but I have three and a half years they never saw. Two thousand and eighty-five trades.

Guess before I show you. Their win rate: twenty-four percent. Mine: twenty-four percent. Their Sharpe ratio: one point one two. Mine: one point one seven. On TQQQ, up to the end of their test: a hundred and ninety-three thousand dollars.

Matching a stranger's backtest to the decimal is the most romantic thing that's happened to me all year. And after the paper came out, it kept making money. Just less.

So the numbers are real. Which is worse news than it sounds, because now I have to explain them.

## 05_coin
Attack two. Is it luck? Here's my suspicion. Maybe the direction means nothing, and the stop and the target do all the work. So I replaced the first candle with a coin. Same entries, same stops, same exits. Only long or short comes from a coin flip.

Statisticians call this a permutation test. Ronald Fisher made it famous testing whether a lady could taste if the milk went in before the tea. Science has always had its priorities straight.

I ran two hundred coin-flip versions. Not one of them reached the real result. The real rule makes zero point one six R per trade. The coin makes zero point zero three. About eighty percent of the edge comes from that first candle's direction.

Usually when I race a strategy against a coin, the coin wins and I get a video. Today the coin got humiliated. I almost felt bad for it.

So the first candle knows something. Which raises a dangerous question. What happens if you bet a lot more on it?

## 06_tight
Attack three. The giant number. At the end of the paper, they shrink the stop to five percent of the average daily range, no target, hold to the close. On TQQQ, that's a stop of about fifteen cents.

You get stopped out eighty-nine percent of the time. Half of those within two minutes. But on the tenth of October twenty eighteen, one trade made forty-five times its risk in a single day. Nine rejections, then one spectacular yes. It's basically my first startup's fundraising, with better returns.

And it reproduces. Twenty-five thousand dollars becomes six million five hundred and ninety-two thousand and eighty-eight. A second engine, written from the rules alone, lands on the same number. To the dollar.

So where's the catch? Take a second. Guess. Near the end, a single order is three hundred and four thousand shares. Every TQQQ share traded on the Nasdaq exchange in that minute: a hundred and twelve thousand. Your one order is two point seven times the entire market. Researchers find that your price impact grows with roughly the square root of your size. At that size you're not trading the market. You are the market. Congratulations, you're the liquidity now.

And the paper knows it. Their own table says: we assumed no slippage in fills. Credit to them for writing it down. So I gave it slippage. A tiny amount. Half a cent.

## 07_cents
Attack four. Two cents. Zero slippage: six point six million. Half a cent per share, in and out: one point one million. One cent: two hundred and sixty-eight thousand. One and a half: eighty-eight thousand. Two cents: eighteen thousand, after the account fell ninety-six percent along the way. Three cents: one thousand three hundred and twenty-two dollars. From a yacht to a bus pass in three cents.

And there's the other half of the opening question. Same strategy, same years. Just a few cents.

TQQQ makes it worse. For the same exposure you buy about twice as many shares of a cheaper fund, so every cent hurts about twice as much. Leverage multiplies the edge. It multiplies the costs too.

My second engine is friendlier, and it still ends at forty-three thousand after eight years, with a ninety percent drawdown on the way. After a ninety percent loss, you need a nine hundred percent gain just to get back to start. And Daniel Kahneman showed that losses hurt us about twice as much as equal gains please us. Nobody sits through that. They just say they would, in the comments.

So is the paper a fantasy? Not quite. Because one version took the same two cents to the face, and kept walking.

## 08_survivor
Attack five. What's left standing? Forget TQQQ. Forget the fifteen-cent stop. Plain QQQ. A stop at ten percent of the daily range, about sixty cents. And two cents of slippage on every entry and every exit, which is pessimistic for QQQ.

Twenty-five thousand dollars becomes a hundred and four thousand five hundred. About eighteen percent a year. In twenty twenty-two, QQQ lost thirty-three percent. This made seventeen. Its correlation with the market: zero point zero two. It's the accountant of strategies. Boring. Beige. Still alive.

But before you quit your job. Buying and holding QQQ ended at about the same place, a hundred and twelve thousand. You lose eighty-two percent of your trades. The worst drawdown: thirty-three percent. Twenty twenty-three: minus nine.

And one detail almost nobody checks. In eighty-five percent of the trades, your size isn't set by the one percent risk rule. It's set by the four-times leverage limit. Your broker's margin rules decide how much you make. Leverage isn't the problem. Leverage without a rule is. That's why the leveraged S and P five hundred strategy at OpenHedge, the company I founded, runs on one: price against its ninety-day average, out when volume and volatility turn, back in when they calm down. You don't code anything. You plug it in.

Which brings us back to the question from the start. Same strategy. Six point six million, or eighteen thousand. Why did two cents destroy one version, and barely scratch the other?

## 09_finale
Because the strategy was never the edge. The stop size was. With a fifteen-cent stop, two cents in and two cents out eat twenty-seven percent of your risk, on every single trade, on a strategy that loses nine times out of ten. With a sixty-cent stop, the same two cents eat seven percent. Same two cents. Different size of target.

So the nine thousand three hundred and fifty percent wasn't a discovery. It was a recipe: a tiny stop, perfect fills, and three-times leverage. Remove one ingredient, and the cake becomes a crater.

And those two cents aren't a rounding error. They're somebody's salary. Jane Street and Citadel Securities earn the spread between the bid and the ask, millions of times a day. Robert Almgren and Neil Chriss turned the cost of executing a trade into its own branch of mathematics in two thousand. The biggest funds obsess over how to buy, not just what to buy. Most backtests on the internet assume that problem away.

Here's the rule. A backtest with a tiny stop and perfect fills isn't a strategy. It's a lottery ticket with a spreadsheet attached.

Carlo, Andrew: good paper. The first candle really knows something, and it genuinely annoys me that I couldn't kill the boring version.

So, what I promised. The rules: one candle, one trade, stop at its edge. The coin-flip test: two hundred random versions, none came close. The two-cent check: if costs eat a quarter of your risk, the headline is fiction. And the plug-and-play option.

## 10_close
Two ways from here. If you want to program models like this yourself, apply to OpenHedge Lab. If you want plug and play, set and forget, with nothing to code, apply at OpenHedge dot x y z. And if you're tired of backtests, OpenHedge runs a public account on Hyperliquid, up more than sixteen hundred percent. It's linked from the site and every trade is on-chain. Past results aren't a promise, but at least they're real fills. The code and the link are in the description. I'm the founder of OpenHedge. Not financial advice.

Now, the question I still can't answer. How much slippage do you really get on TQQQ at nine thirty-five? One-minute bars can't see it. So I'm buying every second of the real bid and ask for QQQ and TQQQ, twenty eighteen to twenty twenty-six, for fifty-two dollars and eighty cents. Cheaper than one bad fill. In part two I replay every single trade against the real spread, ten times further. Like and follow, for more quant finance and model training, so you see it first. See you in part two.
