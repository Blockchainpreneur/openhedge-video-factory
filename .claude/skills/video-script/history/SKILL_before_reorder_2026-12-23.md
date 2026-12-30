---
name: video-script
description: Write (or rewrite) the narration script for a quant-video (OpenHedge channel, Luis's voice). Use for EVERY new video or version, before TTS. Covers first-person ownership of the experiment, keeping the source's structure, the impossible-question hook, the curiosity ladder, writing for motion instead of text, humor, OpenHedge facts and CTA order, and a scored rewrite loop.
---

# Video script

Read first: `brand/voice.md` (who Luis is) and `brand/openhedge.md` (the only valid product facts). Next step: `video-pipeline`.
Inputs: source transcript and frames (`queue/items/<id>/src/`). Outputs in `queue/items/<id>/vN/`: `NN_<act>.txt` with `{cue}` markers, `script_vN.md`, `numbers.md`, `scenes.md`, `sound.json`.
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
2. Keep that order and the role of each beat. Replace its wording, jokes, sponsors, community plugs and CTA with ours.
3. Add only what makes it stronger: the hook, one own test that goes further, the finale's answer.
4. Plain, conversational, concrete. A smart friend explaining what they did last night. No aphorism chains, no line that sounds like a slogan more than once per act.
   - v1 of qhn71 was rejected ("el copy no me gustó nada"): too many clipped one-liners, too clever, about somebody else. If three sentences in a row have under five words, join them.
5. Every number arrives with what it means, in the same sentence or the next.

## 3. Write for motion, not for text (user 2026-12-23)
- Every sentence must describe something that can MOVE on screen: a price, a clock, a trade opening and closing, coins, a line growing. If a sentence could only be shown as words, rewrite it or cut it.
- Stay in one situation for 10 to 25 s and let it evolve. Don't jump to a new image with every sentence.
- Write `scenes.md` with the script: one row per scene with its seconds, the stage that stays, and the 6 to 12 things that happen on it, each tied to a cue.

## 4. The story
Answer before writing: **the impossible question** (true, one sentence), **the answer** (one line, only in the finale), **the ladder** (4 to 6 questions, each opening a bigger one), **the callback** (an image from the first 10 s that returns).

**First minute** (acts 01 and 02):
- first number within 3 s, promise within 8 s, who/what/why now within 45 s;
- a new reward every 5 to 8 s, and the big question still open at 60 s;
- never hint that something failed. Failures appear at their rung;
- no "today", "in this video", "hey guys".
- Act 01 is at most 45 s, in this order (user 2026-12-23: "mejora estructura y script"; model: `queue/items/qhn71X0E5tI/v3/01_cold.txt`): the surprising number, a real fact that contradicts it, **the impossible question said out loud**, what the viewer takes away (rule, tests, plug and play), then the public account with its 1,600%.
- **The question must be asked in act 01, never discovered at minute 7.** Every act ends by returning to it, and the finale answers it with the same words.
- Tell each fact once. If two acts explain the same thing, merge them.

**Middle:** each act is question, test, surprise, bigger question, and ends on a hook. Twice per video: "guess before I show you". Keep two loops open.

**Finale:** answer in one line, callback, one rule worth repeating.

**Humor:** one dry line every 40 to 60 s, born from the data or from my own mistakes. Never memes, insults or jokes about the viewer.

**Context:** 2 or 3 real, dated, sourced facts (paper, headline, launch) in `context.md` with URL. Names only where the sentence needs them.

## 5. OpenHedge and the closing order
Wording and limits: `brand/openhedge.md`.
- **Mid mention** (one, where the story's problem is what the product solves): the bridge in one sentence, then the product in one or two. The S&P 500 model only as "algorithmic, variable leverage, forty-two percent target; a target, not a promise". Never its rules.
- **Close, in this order:**
  1. "If you want to **code models** like this yourself, apply to OpenHedge Lab."
  2. Plug and play: different edges, algorithmic models tested and documented, on autopilot, account in under a minute, bonus of up to 2,500 USDC.
  3. The public account on Hyperliquid, up more than sixteen hundred percent in a year, that anyone can audit, trade by trade (exact wording, limits and check: `brand/openhedge.md`). Past results aren't a promise. **Always present.**
  4. "The code and the link are in the description. I'm the founder of OpenHedge. Not financial advice."
  5. Part 2, with one concrete reason to wait for it.
  6. Follow for more quant finance and model training, and like. Last.

## 6. Mechanics
English. Numbers as words. Voice speed is already in the pipeline. One `{cue}` at the start of each phrase that triggers something, every 1 to 2 s, unique per act. Acts of 25 to 90 s, 8 to 12 acts.

## 7. Rewrite loop (don't skip)
1. Draft. Read it as someone who has seen a thousand trading videos and mark where you'd leave.
2. **Hard gate, all must be zero** (grep): `developer|someone gave|the report|published backtest|source`, `program models`, `90-day|ninety-day`, `referral|ABLE`, `done for you`, `in this video`.
3. **Hard gate, all must be present:** Hyperliquid public account with its sixteen hundred percent, code models, plug and play, under a minute, up to twenty-five hundred USDC, founder, not financial advice.
4. Fact pass: every number in `numbers.md` with its file or URL.
5. Score 1 to 10: hook, first minute, curiosity slope, clarity for a newcomer, sounds like a person, can all of it move, finale, CTA fit, accuracy. Under 9, rewrite. Scores go in `script_vN.md`.
6. TTS act 01 alone (30 s at most), then the rest.
