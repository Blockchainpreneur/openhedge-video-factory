# Video 15, script v1. Title (locked): Claude Opus 5.6 vs the Nasdaq: Who Won?
Thumbnail: queue/thumbs_7to16/15_2.png. Voice not generated. 10276 characters in 11 acts.

Blocks: 01 opening | HELD (green): 02 how I asked, 03 rule, 04 origin, 05 forecast, 06 who won | LOSES (red): 07, 08 | 09 finale, 09b recap, 10 close. No alternation.
Self-score: hook 9, first minute 9, slope 9, clarity 9, person 9, can move 9, finale 9, CTA 9, accuracy 9.

## Required small on-screen text
- All acts with results: "Simulated. QQQ, dividends included (Yahoo data). 0.02% per side, idle money in T-bills, before taxes."
- 01: "$10,000" on screen within 3 s; account limits from brand/openhedge.md ("Public Hyperliquid account, Dec 2025 to Dec 2026, before profit fees. Deepest fall along the way: 60%.").
- 02: "Sealed from the code, not from the model's memory. Seal = a rule in the code." / "arXiv 2504.14765, preprint; studied other models" / Anthropic launch page: "cited, no endorsement".
- 04: "Study years 1999-2014: the rule was chosen on them".
- 05: "One forecast. Not proof of skill." / "Sharpe ratio: return above T-bills per unit of swings".
- 06: "Sealed years 2015-01-02 to 2026-12-23".
- 08: "TQQQ: real fund, daily 3x" / "Bailey, Borwein, López de Prado, Zhu, 2015" / "15% QQQ + 85% bills: $17,240, worst fall -5.3%, Sharpe 0.77 (rule: $20,631, -14.4%, 0.43)".
- 10: "Conditions apply. Leveraged trading can lose everything you deposit." / "Coming soon" on the S&P 500 model.

## Doubts
- Block 1 is a way of working plus one close forecast. The rule is not proven and did not beat holding; the script says both.
- Log times: forecast 23:52:01, seal opened 23:52:05, whole run about four minutes. The order is right, but anyone reading the published log will see how fast it was.
- The close says the code is in the description: it has to be published (exp/) or the line cut.
- Part two promises a "how much to own" test that has not been run.
- One run of one model gave this rule. Another run could give another.
- Re-check the +1,600% account before voice (brand/openhedge.md).

## 01_cold.txt
You have ten thousand dollars and two choices. Buy the Nasdaq and take a nap, or stay up until two in the morning asking an AI for something smarter. I'm not a great napper.

So I asked Claude Opus five point six, Anthropic's new model, to invent one trading rule for the Nasdaq. It could learn on sixteen years of prices. Twelve more stayed sealed in a file. And before opening it, Claude had to write down how its own rule would do.

Claude's rule against buying the Nasdaq and never touching it. Same ten thousand dollars, same twelve years, all simulated. So, who won?

And can an AI tell how good its own idea is, before anybody checks?

Here's the plan. First, what I asked for, and the rule in four steps. Then, where it came from. Then, what Claude predicted, and who won. After that, the mistakes people make with it. And at the end, it all again.

I build trading models at OpenHedge. One of our public accounts is up more than sixteen hundred percent in a year, and anyone can audit it on Hyperliquid, trade by trade. Past results aren't a promise.

## 02_prompt.txt
Let's start with what held up. It isn't a money machine. It's a way of asking, and a prediction that came close.

I didn't ask for a winner. I asked for reasons. For each idea, who's on the other side of the trade, and why would they keep paying me?

Then, it could learn only from nineteen ninety-nine to the end of twenty fourteen. Forty versions at most. And a written forecast before opening the rest.

The market is QQQ, one fund holding a hundred of the biggest companies on the Nasdaq exchange. Every buy and sell costs two cents per hundred dollars.

Now, a big catch. The file was sealed by a rule my code followed. Claude's memory wasn't. Its knowledge reaches about October, twenty twenty-six, so it was not blind to those years. University of Florida researchers found that telling a model to ignore what came later doesn't stop it remembering. They tested other models. You can seal a file, not a memory.

## 03_rule.txt
What survived fits on a napkin, in four steps.

Step one: every evening, check if the fund closed lower than the day before. That's a red day.

Step two: after three red days in a row, buy the next morning, with the whole account.

Step three: hold until a day closes above the highest price of the day before. Then sell the next morning.

Step four: the rest of the time, wait in Treasury bills, which are short loans to the US government that pay a little interest.

On February twenty-first, twenty twenty-four, the third red day closes. Next morning, buy at four hundred thirty-four forty-nine. That same day closes above the previous high, so the morning after, sell at four hundred thirty-nine sixty-five. On ten thousand dollars, that's a hundred and fifteen, after fees.

It can also go wrong. In February twenty twenty-five, it bought at five hundred nineteen and sold three weeks later at under four hundred eighty. Seven hundred sixty-seven dollars gone.

## 04_origin.txt
So where did those steps come from? Claude started with six ideas. Own less when the market gets wild. Buy after an ugly close. Buy after three red days. Buy around payday. Buy new highs. And buy ugly closes, only in scary weeks.

Why three red days? The idea is that somebody is selling in a hurry, and whoever buys from them gets paid for waiting. Two red days happen all the time. Four or five barely happen, and they made less money.

Why sell above yesterday's high? Because buyers are back, so the hurried seller is probably gone. Claude had already written that exit for another of its ideas. I still kept it because it tested best, and that flatters it.

In total, twenty-one versions. On the years it studied, ten thousand dollars became almost a hundred sixty-three thousand. Just holding the fund ended at twenty-two thousand.

Don't get excited. That's an exam with the answers on the desk.

## 05_envelope.txt
Claude locked the rule, wrote its forecast, and only then did the code open the sealed years. Here's the envelope.

Ten thousand dollars would become about twenty-two thousand. Not a hundred and sixty. About seventy winning trades out of a hundred. Worst fall, about twenty percent. And its score, half of what it got while studying. That score is the Sharpe ratio: what you earn for each bit of bumpiness.

Guess how close it got.

Twenty thousand, six hundred thirty-one dollars. About fourteen hundred short of its own guess. It won sixty-eight trades out of a hundred, but the average loss was bigger than the average win. The score: zero point four three, against zero point five. The worst fall: fourteen percent. Remember that fourteen. It isn't what it looks like.

It also had a miss. It gave itself a sixty-five percent chance of passing my luck test, and it didn't. And this is one forecast, not proof of skill, especially from someone who has heard how the story ends.

## 06_winner.txt
So, Claude against the Nasdaq. Who won?

The Nasdaq. By a lot. Buying on the first day and never touching it turned ten thousand into seventy-one thousand, four hundred forty-two. Claude's rule made twenty thousand, six hundred thirty-one.

The envelope saw that too, with help from memory. It said holding would make about sixty thousand, and gave the rule a five percent chance of beating it.

The rule finished ahead in only two years out of twelve. Its best was twenty twenty-two, up twenty-four percent while holding lost thirty-two.

Then the luck test. Ten thousand copies buy on random days, as often as the rule, and stay as long. The rule beat eighty-six out of a hundred. Before any data, the bar was set at ninety-five. So I can't tell this apart from luck. I tried eleven other funds, and none cleared it. With ten times my fee, it ends below money left in bills.

One more against me. Two red days instead of three would have made about forty-five thousand. I had rejected it, so switching now would be cheating.

## 07_stops.txt
That's what held up. Now, the mistakes that make people lose. Same rule, same twelve years.

Mistake one: the safety net. A stop loss sells for you when the price drops too far. You've heard you should always have one. So guess what a three percent stop does to a rule that buys falling prices.

Ten thousand, three hundred twenty-eight. Twelve years to make barely three hundred dollars. Two or five percent stops ended far behind too. The three percent one fired thirty-seven times, and in thirty-two, you'd have done better without it. It sells right where the rule says wait.

Mistake two: waiting for proof. You see three red days, but you want a green one before buying. Twelve thousand, nine hundred forty-four. Much of the bounce is already gone.

Mistake three: arriving late. You buy at the end of the next day instead of the morning. Thirteen thousand, seven hundred twenty-eight. A few hours each time, and almost seven thousand dollars missing.

## 08_greed.txt
Mistake four: tripling it. A real fund, TQQQ, moves about three times as much each day. With it, the rule ends near thirty-eight thousand, seven hundred. Still far under the plain Nasdaq, with a forty-three percent fall on the way. Yes, just holding that fund ended near two hundred seventy-eight thousand, after falling almost eighty-two percent.

Mistake five: letting the computer try everything. It tested twelve hundred ninety-six rules on just two years, and kept the best. Score: two point six nine. Genius. On the sealed years, zero point three four, and a fall of almost a third, to end about where mine did. Bailey, López de Prado and others warned that with enough tries, something will always look brilliant.

Mistake six: judging a rule with nothing beside it. Remember the fourteen? Holding fell almost thirty-seven, so the rule looks like the careful choice. But put fifteen percent in the fund, the rest in bills, and never touch it. Its worst fall was just over five percent. It ended with less than the rule, seventeen thousand, but paid better for each bit of bumpiness. The small fall came from staying out, not from being clever.

## 09_finale.txt
So, Claude against the Nasdaq. Who won?

The Nasdaq. Seventy-one thousand against not quite twenty-one. The nap beat staying up.

And can an AI tell how good its own idea is? On the rule's money, this time, it came close. Once, and with a memory that had peeked.

So here's what I'd keep, and it isn't the trading rule. Before you trust an AI's strategy, make it write the answer before anybody opens the envelope. Then put plain holding right next to it. If it can't beat a nap, you just saved yourself a lot of late nights.

## 09b_rules.txt
Once more, slowly.

The rule, as tested. One: check for red days. Two: after three in a row, buy the next morning. Three: after a close above the previous day's high, sell the next morning. Four: the rest of the time, wait in bills. And remember, it did not beat holding.

The part I'd use again. Ask for a reason. Limit the tries. Seal some years. Get the forecast in writing. Compare with holding.

The mistakes to avoid: a tight stop, waiting for proof, arriving late, tripling it, trying everything, and judging it alone.

One warning: the nap isn't free. From two thousand to two thousand two, holding that fund meant watching eighty-three percent disappear. All these numbers are before taxes.

## 10_close.txt
Now, your turn.

If you want to code models like this yourself, apply to OpenHedge Lab.

If you'd rather plug and play, OpenHedge has different edges: algorithmic models, tested and documented, running on autopilot. You create your account in under a minute, and you can get a starting bonus of up to twenty-five hundred USDC.

And you don't have to take my word for it. Our public account on Hyperliquid, the one that's up more than sixteen hundred percent, is open. Anyone can audit it, trade by trade. Past results aren't a promise.

Next, we're adding an algorithmic S and P five hundred model, with variable leverage and a forty-two percent target. A target, not a promise.

The code and the link are in the description. I'm the founder of OpenHedge, and this is not financial advice.

In part two, I ask Claude a different question: not when to buy the Nasdaq, but how much of it to own. Because fifteen percent of it, with no rule at all, never fell much more than five percent.

Follow for more quant finance and model training. And if you'd have picked the nap, leave a like.
