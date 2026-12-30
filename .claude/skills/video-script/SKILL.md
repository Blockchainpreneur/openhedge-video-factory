---
name: video-script
description: Write (or rewrite) the narration script for a quant-video (OpenHedge channel, Luis's voice). Use for EVERY new video or version, before TTS. Covers first-person ownership of the experiment, keeping the source's structure, the impossible-question hook, the curiosity ladder, writing for motion instead of text, humor, OpenHedge facts and CTA order, and a scored rewrite loop.
---

# Video script

**Documentary sources:** sections 1, 2 and the act-01 recipe don't apply; keep the original's format and structure (`../video-pipeline/recreation.md`). Sections 3, 5, 6 and 7 do.

Read first: `../video-pipeline/recreation.md` (experiment or documentary, what to extract from the frames, showing real papers, news and people), `brand/voice.md` (who Luis is) and `brand/openhedge.md` (the only valid product facts). Next step: `video-pipeline`.
Inputs: source transcript and frames (`queue/items/<id>/src/`). Outputs in `queue/items/<id>/vN/`: `NN_<act>.txt` with `{cue}` markers, `script_vN.md`, `numbers.md`, `evidence.md`.
Older rules are in `history/`. They don't apply.

## 1. Whose experiment it is: MINE (user 2026-12-23, first rule)
- Luis ran the experiment. First person from the first line: "I gave it one prompt", "I sealed the last year", "my test".
- **Nobody else exists in the story.** Never "a developer", "someone", "a YouTuber", "the source", "the published report", on screen, in the voice, in the description or in the footnotes.
- **So it has to be true.** Run it before writing: same question, same structure, our data, on the box. Every "I did" points to a file in `vN/exp/`. Our numbers replace the source's, even when they are less spectacular. If a test can't be run, leave the claim out; don't borrow it.
- Papers, news and funds can be cited: they are context, not the experiment.
- Name the exact AI, data, dates and fee that were really used.

## 2. Same script, same structure, adapted
The source already proved its structure works. Don't reinvent it.
1. List the source's beats in order (question, prompt, rules, loop, finds, result, stress test, sealed test, verdict).
2. Keep that order and the role of each beat, except that what worked always goes before what failed (section 4). Replace its wording, jokes, sponsors, community plugs and CTA with ours.
3. Add only what makes it stronger: the hook, one own test that goes further, the finale's answer.
4. Plain, conversational, concrete. A smart friend explaining what they did last night. No aphorism chains, no line that sounds like a slogan more than once per act.
   - v1 of qhn71 was rejected ("el copy no me gustó nada"): too many clipped one-liners, too clever, about somebody else. If three sentences in a row have under five words, join them.
5. Every number arrives with what it means, in the same sentence or the next.

## 3. Write for motion, not for text (user 2026-12-23)
- Every sentence must describe something that can MOVE on screen: a price, a clock, a trade opening and closing, coins, a line growing. If a sentence could only be shown as words, rewrite it or cut it.
- One idea per screen, 1.5 to 5 s each; the next sentence brings the next figure. Every sentence needs a figure that *means* it (`mono-style.md` has the table). If no figure, chart, silhouette or real document can carry it, rewrite the sentence.
- Name real things on purpose: a paper, a headline, a person. They give the screen something true to show. Two or three per video, each checked at its source.

## 4. The story
Answer before writing: **the impossible question** (true, one sentence), **the answer** (one line, only in the finale), **the ladder** (4 to 6 questions, each opening a bigger one), **the callback** (an image from the first 10 s that returns).

**Opening, plan and recap (user 2026-12-24; it wins over anything below that disagrees). Model: `queue/items/{Sz27IEzQN00,VFZqUStxmH8,kv3Q4T-XoeE}/v1/`.**
1. **First sentence: a funny line the viewer sees themselves in**, tied to this video's subject: "Still trying to beat the market, or already looking for a real job? I found something in between: a job with four days of work a year." A new one each time, 5 to 9 s, kind, laughing with the viewer. The thumbnail's numbers stay on top of the screen meanwhile (`Head`). Then the surprising number.
2. **The plan as a timeline** right after the big question: "Here's the plan. First,... Then,... And at the end, the whole rule again." Four or five stops (`Plan`).
3. **The rules in numbered steps**, said as "Step one", "Step two", with one example in dollars that acts each step out. No jargon, one action per step. The list stays on screen (`StepList`) beside one figure that moves (`Machine`, `Trade`). The number of steps said and shown must match.
4. **Recap act `09b_rules`** after the finale: the same steps again, one short sentence each, 35 to 45 s, plus one warning or useful idea.
5. **No CTA in the middle. Nothing about OpenHedge between act 01 and the close.** Act 01 keeps its short mention (who I am, the public account). The S&P 500 model goes in the close.

**First minute** (acts 01 and 02):
- **It starts from the title and thumbnail** (`vN/hook.md`, locked before writing). The first sentence continues what the viewer just clicked, with the same number, words and image; the first minute delivers on that promise and leaves only the big question open. Never open with a different topic, and never make them wait for what the title said;
- first number on screen within 3 s, the question within 50 s, the plan and who I am within 85 s;
- a new reward every 5 to 8 s, and the big question still open at 60 s;
- never hint that something failed. Failures appear only in the second block;
- no "today", "in this video", "hey guys".
- Act 01 is at most 85 s: funny line first, then this order, with the plan in place of the takeaway list (user 2026-12-23: "mejora estructura y script"; model: `queue/items/qhn71X0E5tI/v3/01_cold.txt`): the surprising number, the real papers and news that back it or contradict it, **the impossible question said out loud**, what the viewer takes away (rule, tests, plug and play), then the public account with its 1,600%.
- **The question must be asked in act 01, never discovered at minute 7.** Every act ends by returning to it, and the finale answers it with the same words.
- Tell each fact once. If two acts explain the same thing, merge them.

**Middle:** each act is question, test, surprise, bigger question, and ends on a hook. Twice per video: "guess before I show you". Keep two loops open.

**What worked first, what fails after (user 2026-12-26; it wins over the source's order and over anything here that disagrees).** Viewers said we mix what went well with what went wrong. Never alternate them. The middle has two blocks, in this order, and the plan at the start announces both:
1. **What works.** The result that held up, then its rules in numbered steps, then how those rules were formed (what I saw in the data, what I tried, why each rule is there). Finish this block completely: result, rules, origin, proof on days it hadn't seen.
2. **What makes it lose.** The typical mistakes, one by one: the rule that breaks it, what it cost, and how to avoid it. Say in one sentence at the start that the edge is there and these are the errors people make around it.
- A spoken and visual line separates the blocks ("That's what works. Now, the mistakes that kill it."). Green marks only block 1, red only block 2.
- No failed attempt appears in block 1. The recap repeats the order: steps to do, then mistakes to avoid.
- **The edge has to be real.** "There is an edge" is said only if it survives fees and the sealed period in `numbers.md`, with its size and its limits. If the first idea has none, look for the version or the part that does hold before writing, and lock it before opening the sealed period. If nothing holds, tell the user before scripting; never present a losing test as a winning one.

**Finale:** answer in one line, callback, one rule worth repeating.

**Humor:** one dry line every 40 to 60 s, born from the data or from my own mistakes. Never memes, insults or jokes about the viewer.

**Context:** 2 or 3 real, dated, sourced facts (paper, headline, launch, person) in `evidence.md` with URL. Each one is shown for real on screen.

## 5. OpenHedge and the closing order
Wording and limits: `brand/openhedge.md`.
- **No mid mention** (user 2026-12-24).
- **Close, in this order:**
  1. "If you want to **code models** like this yourself, apply to OpenHedge Lab."
  2. Plug and play: different edges, algorithmic models tested and documented, on autopilot, account in under a minute, bonus of up to 2,500 USDC.
  3. The public account on Hyperliquid, up more than sixteen hundred percent in a year, that anyone can audit, trade by trade (exact wording, limits and check: `brand/openhedge.md`). Past results aren't a promise. **Always present.** Then the S&P 500 model, only as "algorithmic, variable leverage, forty-two percent target; a target, not a promise". Never its rules.
  4. "The code and the link are in the description. I'm the founder of OpenHedge. Not financial advice."
  5. Part 2, with one concrete reason to wait for it.
  6. Follow for more quant finance and model training, and like. Last.

## 6. Mechanics
English. Numbers as words. Voice speed is already in the pipeline. One `{cue}` at the start of each phrase that triggers something, every 1 to 2 s, unique per act. Acts of 25 to 90 s, 8 to 12 acts.

## 7. Rewrite loop (don't skip)
1. Draft. Read it as someone who has seen a thousand trading videos and mark where you'd leave.
2. **Hard gate, all must be zero** (grep): `developer|someone gave|the report|published backtest|source`, `program models`, `90-day|ninety-day`, `referral|ABLE`, `done for you`, `in this video`.
3. **Hard gate, all must be present:** Hyperliquid public account with its sixteen hundred percent, code models, plug and play, under a minute, up to twenty-five hundred USDC, founder, not financial advice, the plan, the steps with their example, the recap act. And no OpenHedge between act 01 and the close.
4. Fact pass: every number in `numbers.md` with its file or URL.
5. Block check: list every act as "works" or "loses"; the two must not alternate.
6. Score 1 to 10: hook, first minute, curiosity slope, clarity for a newcomer, sounds like a person, can all of it move, finale, CTA fit, accuracy. Under 9, rewrite. Scores go in `script_vN.md`.
7. TTS act 01 alone (60 s at most), then the rest.
