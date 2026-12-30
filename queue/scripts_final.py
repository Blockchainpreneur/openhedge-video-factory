"""Final scripts of videos 3-6 from the locked pairs. Drafts stay in v1/drafts/."""
import pathlib,shutil
def go(v,new,rep):
    d=pathlib.Path(v)/"v1";o=d/"drafts";o.mkdir(exist_ok=True)
    for f in sorted(d.glob("[01][0-9]_*.txt")):
        if not (o/f.name).exists():shutil.copy(f,o/f.name)
    for f in sorted(o.glob("*.txt")):
        s=f.read_text();n=f.name.replace("_DRAFT","")
        if n in new:s=new[n].strip()+"\n"
        for a,b in rep.get(n,[]):
            assert s.count(a)==1,(v,n,s.count(a),a);s=s.replace(a,b)
        (d/n).write_text(s)
    (d/"01_cold_DRAFT.txt").unlink(missing_ok=True)
ME="""

I build trading models at OpenHedge. One of our public accounts is up more than sixteen hundred percent in a year, and anyone can audit it on Hyperliquid, trade by trade. Past results aren't a promise."""
go("Sz27IEzQN00",{"01_cold.txt":"""Ten thousand dollars, in nineteen eighty-five. One lazy rule, that looks at the market four times a year. Today, the typical result is more than twenty-four million.

And on the way there, it loses ninety-nine percent.

The rule buys TQQQ, a fund that moves three times as much as the Nasdaq, every single day. But the real one was born in twenty ten, when the worst was over. So I rebuilt it, day by day, back to nineteen eighty-five. And I sent the rule through Black Monday, the dot-com crash, two thousand eight, and twenty twenty-two.

So did a lazy rule really survive forty-one years of crashes, or did it just get lucky?

You'll get the exact rule, every crash, and a plug and play option if you'd rather not do any of this yourself."""+ME,
"09_finale.txt":"""So, did the lazy rule survive forty-one years of crashes, or did it just get lucky?

Both. It survived because of the money it had already taken out. In the crash itself, it bought all the way down, until it had nothing left. What helped was the boring part, years earlier, when it kept selling something that everybody loved. And having those years first, that was the luck.

You can depend less on luck, if you take out more. When the line climbs three percent instead of nine, the rule sells much more often. Over the same forty-one years, it made three point six million. That's more than the plain Nasdaq, and its worst fall was fifty-three percent, against eighty-three. But even that one was useless if you joined at the top.

So before you ask what a strategy made, ask what it would have done to someone who arrived on the worst day."""},
{"02_rebuild.txt":[("that cost about twelve percent a year","that cost more than twelve percent a year"),("a little over two. Same","about two and a half. Same"),("Mine said thirty-eight.","Mine said thirty-seven too."),("My copy says a hundred twenty-five.","My copy says a hundred twenty-six.")],
"04_boom.txt":[("to eight point four million","to eight point two million")],
"05_crash.txt":[("from eight point four million, to thirty-eight hundred dollars. Not thirty-eight hundred thousand. Thirty-eight hundred.","from eight point two million, to thirty-seven hundred dollars. Not thirty-seven hundred thousand. Thirty-seven hundred."),("it's fifty-seven thousand","it's fifty-eight thousand"),("thirty-seven times more money","about thirty-eight times more money")],
"06_result.txt":[("ends with two point eight. So","ends with two point nine. So"),("And the rule ends with sixty-three million.\n\nThat number looks wonderful, so I tried to break it.","And the rule ends with almost sixty-five million.\n\nThat isn't the number I gave you at the start, and there's a reason. It looked too good, so I tried to break it."),("the typical result was twenty-four million","the typical result was a little over twenty-four million")],
"07_top.txt":[("six dollars and seventy-three cents","six dollars and seventy-six cents"),("it was four fifty-two","it was four fifty-five"),("is sixty-eight thousand","is seventy thousand"),("sixty-three million, and","almost sixty-five million, and")],
"08_histories.txt":[("Fifty-five percent of the time","Fifty-four percent of the time")]})
go("9WR5vrDemmA",{"01_cold.txt":"""Ten thousand dollars, forty years ago, in a fund that moves three times as much as the Nasdaq. If you never sell, you have nine hundred seventy-three thousand. If you follow one simple rule, you have ten million.

The rule is a line on a chart: the average price of the last two hundred days. Paul Tudor Jones, a legend of trading, calls it his metric for everything he looks at. And the fund is TQQQ. The real one was born in twenty ten, so I rebuilt it back to nineteen eighty-six.

Then I tried the same rule on the normal Nasdaq. It made less than half of what doing nothing makes.

So can one simple rule really tame a fund like this? And if it can, why does it hurt the calm one?

You'll get the exact rule, two hundred seventy-one versions of it, and a plug and play option if you'd rather not do this yourself."""+ME,
"09_finale.txt":"""So, can one simple rule tame a fund that moves three times the Nasdaq?

Not really. Even with the rule, it still fell eighty-eight percent. That's not a tame animal. What the rule does is get you off its back before the wildest part.

And that's why it hurts the calm one. The line doesn't find the good days. It skips the wild ones. If you own the normal Nasdaq, wild days are just uncomfortable, and leaving costs you money. When you multiply by three, wild days are what eats you.

Think of it as insurance. You pay for it a hundred thirty-two times, and it saves you five. If your house is made of brick, it's expensive. If your house is made of paper, it's the only reason you still have a house.

So before you ask if a rule works, ask what you're holding."""},
{"02_rule.txt":[("Then I put my copy next to the real fund. Since twenty ten, the real one grew thirty-nine point two percent a year. Mine, thirty-nine point seven. Close enough to trust it with the older years.","Then I tested my copy against the real fund, on years I hadn't used to tune it. Since twenty nineteen, the real one grew thirty-six point nine percent a year. Mine, thirty-seven point four. Close enough to trust it with the older years.")],
"03_split.txt":[("nine hundred eight thousand dollars","nine hundred seventy-three thousand dollars"),("it multiplied the other by eleven","it multiplied the other by more than ten"),("Now, the same two accounts, times three. Guess which one wins, before I show you.\n\nDoing nothing","Now, the same two accounts, times three. You've seen how they end, but look at them next to the others.\n\nDoing nothing")],
"05_swings.txt":[("went from ninety times your money to six thousand. The rule stayed at eleven hundred.","went from ninety-seven times your money, to six thousand five hundred. The rule stayed at twelve hundred.")],
"06_every.txt":[("And at one point nine, the two lines cross.","And right around one point nine, the two lines cross."),("the best one, forty-four","the best one, forty-five")],
"07_false.txt":[("three thousand, five hundred","three thousand, seven hundred")]})
go("VFZqUStxmH8",{"01_cold.txt":"""Ten thousand dollars, one research paper about hedge funds, and one simple trade. I copied it for nine years of real prices, in a simulation. It ends with thirty-three thousand, five hundred.

The paper followed three thousand private deals. Hedge funds buy shares about eleven percent cheaper than you, and those shares are locked, for around a hundred days. Then the SEC posts a notice online, the lock opens, and the price tends to drop. In twenty twenty-five, one stock lost half its value in a day, right after its locked shares were registered.

So the paper is public, and the date is public. Why isn't everybody using it?

The answer is why thirty-three thousand isn't as good as it sounds.

You'll get the exact rule, every year since the paper came out, and a plug and play option if you'd rather not do any of this yourself."""+ME},
{"02_lock.txt":[("counting the extras. And","counting the extras. So when you pay a hundred dollars, they pay eighty-nine. And")],
"05_result.txt":[("Ten thousand becomes thirty-three thousand, five hundred. Six out of ten trades made money. That looks great,","And here's the thirty-three thousand, five hundred from the beginning. Six out of ten trades made money. That looks great,")]})
go("kv3Q4T-XoeE",{"01_cold.txt":"""I trained an AI to trade, and it turned ten thousand dollars into four point six million. The worst fall along the way was only fourteen percent.

There's one problem. It had already studied those days.

So I gave it twenty years it had never seen. And I didn't run it once. I made a hundred copies. Same AI, same data, same ten thousand dollars.

I'm not the only one asking. In twenty twenty-five, six famous chatbots got ten thousand dollars each, and traded on their own for about two weeks. Four of them lost money. And a paper that tested AI traders over two decades found that their advantage gets much smaller.

So what happens to a genius, on a day it has never seen?

You'll get all hundred accounts, one simple rule to compare them with, and a plug and play option if you'd rather not do any of this yourself."""+ME,
"04_genius.txt":"""Before the real test, here's where that genius came from. This is the chart everybody shows you.

Ten thousand dollars, thirteen years, on the days the trader had studied. Just holding the market gives you thirty-six thousand. The AI in the middle made four point six million.

If someone showed you that chart, you'd sell your car. I looked at mine for a second.

But it's like an exam where you already have the answers. It knew those days. So the only question that matters is what it does on a day it has never seen. And I have twenty years of those.""",
"09_finale.txt":"""So what happens to a genius, on a day it has never seen?

It stops being one. It becomes a hundred different traders, and one ends with twelve thousand, and another with seventy-six. Because when the answer isn't clear, a tiny push decides it. And in the market, the answer is almost never clear. Five thousand days, five thousand little pushes.

That's the difference between the two jobs. When AI trades, you get one line of a hundred, and you don't know which. When AI writes, you get a rule. You can read it, you can test it, and you can say no before it costs you anything.

So before you let an AI trade for you, run it again. If the answer changes, that wasn't a decision. It was a coin with a good vocabulary."""},{})
