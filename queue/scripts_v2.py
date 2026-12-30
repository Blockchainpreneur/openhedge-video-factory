"""One-time pass (2026-12-24): funny hook, plan of the video, rule in numbered steps with an example, no CTA in the middle, recap act 09b_rules. Edit the .txt files directly from now on."""
import pathlib,re
SP='\n\nNext, we\'re adding an algorithmic S and P five hundred model, with variable leverage and a forty-two percent target. A target, not a promise.'
PP=" And at the end, the whole rule again, nice and slow, and a plug and play option if you'd rather not do any of this yourself."
def ed(v,f,*rs):
    p=pathlib.Path(v)/"v1"/f"{f}.txt";s=p.read_text()
    for a,b in rs:
        assert s.count(a)==1,(v,f,a[:50],s.count(a));s=s.replace(a,b)
    p.write_text(s)
def cutfrom(v,f,a,b=None):
    p=pathlib.Path(v)/"v1"/f"{f}.txt";s=p.read_text();i=s.index(a);j=s.index(b) if b else len(s);p.write_text((s[:i].rstrip()+("\n\n"+s[j:] if b else "\n")))
A,B,C="Sz27IEzQN00","VFZqUStxmH8","kv3Q4T-XoeE"
ed(A,"01_cold",("Ten thousand dollars, in nineteen eighty-five. One lazy rule, that looks at the market four times a year.","Still trying to beat the market, or already looking for a real job? I found something in between: a job with four days of work a year.\n\nTen thousand dollars, in nineteen eighty-five. One lazy rule, that looks at the market four times a year."),
 ("You'll get the exact rule, every crash, and a plug and play option if you'd rather not do any of this yourself.","Here's the plan. First, the fund. Then, the rule, in four steps. Then, every crash, one by one. Then, I try to break it."+PP))
ed(A,"03_monday",("The rule starts with sixty percent in the fund, and forty in short-term government bills. Then it draws a line that climbs nine percent every quarter. Four times a year, it looks. If the fund is above the line, it sells the extra. If it's below, it buys back, for as long as there are bills left.",
"""Here's the rule, in four steps.

Step one: split the money. Six thousand in the fund, and four thousand in short-term government bills.

Step two: write down a target. It starts at those six thousand, and it grows nine percent every quarter. So after three months, the target is six thousand, five hundred and forty.

Step three: four times a year, compare. Say the fund is worth seven thousand. That's above the target, so you sell the extra, four hundred and sixty dollars, and put it in bills. If the fund is below the target, you do the opposite: you buy what's missing, with the bills.

Step four: if the bills run out, you do nothing, and you wait."""))
cutfrom(A,"08_histories","That's why, at OpenHedge")
B4="""So here's the trade, in five steps. I wrote them down before I saw a single result.

Step one: wait for the notice. It comes out at night, and it says the locked shares can be sold.

Step two: check the stock. At least a dollar a share, and enough people trading it.

Step three: the next morning, when the market opens, short it, with five percent of the account. That means you borrow shares, you sell them, and you hope to buy them back cheaper.

Step four: wait twenty trading days, about a month.

Step five: buy them back, whatever the price is.

Let's do one with numbers. You short five hundred dollars of a stock, at ten dollars a share. A month later, it's at nine. You buy it back, and you keep fifty dollars, minus the costs.

And the costs matter. Half a percent to get in, half a percent to get out, and fifteen percent a year to whoever lends you the shares. Remember that last one.

That leaves two thousand, three hundred and two trades, since two thousand seven.
"""
(pathlib.Path(B)/"v1/04_rule.txt").write_text(B4)
ed(B,"01_cold",("Ten thousand dollars, one research paper","Still trying to trade like the big guys, or already updating your résumé? I went for the third option: I copied somebody's homework.\n\nTen thousand dollars, one research paper"),
 ("You'll get the exact rule, every year since the paper came out, and a plug and play option if you'd rather not do any of this yourself.","Here's the plan. First, how the discount works. Then, the trade, in five steps. Then, nine years of results. Then, the catch, hidden in a footnote."+PP))
cutfrom(B,"08_borrow","That's why I like results","So maybe I was holding")
ed(C,"01_cold",("I trained an AI to trade, and it turned ten thousand dollars","Still trading on your own, or did you hire an AI, and start looking for a real job? I hired one.\n\nI trained an AI to trade, and it turned ten thousand dollars"),
 ("You'll get all hundred accounts, one simple rule to compare them with, and a plug and play option if you'd rather not do any of this yourself.","Here's the plan. First, two jobs for an AI. Then, one rule, in three steps. Then, a hundred copies of the same trader. Then, who wins, and why."+PP.replace("the whole rule again","both models again")))
ed(C,"03_writer",("Here's the rule. On the last day of the month, look at the price. Compare it with the average of the last ten months. If it's above, own the market. If it's below, go to bills, and come back next month to look again.",
"""Here's the rule, in three steps.

Step one: on the last day of the month, look at the price of the S and P five hundred.

Step two: compare it with its average of the last ten months.

Step three: decide. If the price is above the average, own the market. If it's below, go to bills. And next month, look again.

Say the average is five hundred dollars. The month ends at five twenty: you stay in. The next one ends at four ninety: you get out, and you wait."""))
cutfrom(C,"08_rule","That's why, at OpenHedge")
R={A:"""So let's go over the rule one last time, nice and slow.

One. Split the money. Sixty percent in the fund, forty percent in short-term government bills.

Two. Set a target. It starts at what you put in the fund, and it grows nine percent every quarter.

Three. Four times a year, compare. Above the target, sell the extra, and put it in bills. Below the target, buy what's missing, with the bills.

Four. No bills left? Do nothing, and wait for the next quarter.

That's the whole thing. No news, no predictions, four days of work a year. And one warning: if you start at the top, no step on this list saves you.
""",B:"""So let's go over the trade one last time, nice and slow.

One. Wait for the notice. That's the date the locked shares open.

Two. Check the stock. At least a dollar a share, and enough people trading it.

Three. The next morning, short it, with five percent of the account.

Four. Wait twenty trading days.

Five. Buy it back, whatever the price is, and pay the lender.

That's the whole trade. And there's a version with no broker, and no lender: before you buy a small stock, look for that notice. If it just came out, there's no hurry.
""",C:"""So let's go over both models one last time, nice and slow.

The trader. Every evening, it reads sixteen clues, and guesses if the next session goes up. If it says yes, it owns the market. If it says no, it waits in bills. And every January, it studies again.

Now, the rule. One. On the last day of the month, look at the price.

Two. Compare it with the average of the last ten months.

Three. Above the average, own the market. Below it, go to bills.

That's the whole thing. One look a month, thirty-three trades in twenty years, and the same answer every time you ask.
"""}
for v,t in R.items():
    (pathlib.Path(v)/"v1/09b_rules.txt").write_text(t)
    ed(v,"10_close",("trade by trade. Past results aren't a promise.","trade by trade. Past results aren't a promise."+SP))
