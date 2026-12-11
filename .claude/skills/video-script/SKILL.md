---
name: video-script
description: Write (or rewrite) the narration script for a quant-video recreation (OpenHedge channel, Luis's voice). Use for EVERY new video or new version, before TTS. It covers the impossible-question hook, the curiosity ladder that builds to a grand finale, humor density, CTA order, OpenHedge facts, the music and SFX cue sheet, and a scored rewrite loop. It supersedes brand/script-rules.md and brand/storytelling.md where they disagree.
---

# Video script: the best story ever told, every time

Part of the approved end-to-end format: see `.claude/skills/video-pipeline/SKILL.md` (ORB v2 = gold reference, approved 2026-11-26).

Inputs: the source transcript, description and frames (`queue/items/<id>/src/`), and the exact numbers (`SRC`).
Outputs, in `queue/items/<id>/vN/`:
- `NN_<act>.txt`: narration with `{cue}` markers;
- `script_vN.md`;
- `sound.json`: the music and SFX cue sheet.

Read `brand/voice.md` (who Luis is) and `brand/openhedge.md` (products) first. User verdicts that shaped this skill:
- the first script was "not very fun" and "loses the audience";
- they want a hook that "plants a doubt impossible to ignore";
- every point should raise curiosity **exponentially** until a **grand finale**;
- humor throughout;
- the product CTA must come **before** the like and follow.

## 0. Context research → the opening package (user 2026-11-29, every new video)
Do this before the story note. The opening has to be full of hooks AND give real context.
1. **Research the real world around the topic** with a sonnet subagent (WebSearch/WebFetch):
   - the papers behind the idea (authors, year, journal, key finding and number);
   - news and headlines (outlet, date, headline);
   - famous people or funds tied to it;
   - recent events that make it timely.
   Save the result to `<verdir>/context.md` with a URL and date for every item. Use only verifiable items. Never invent a headline, quote or number.
2. **Build the "compilation" intro** from that research, inside the cold open and setup (first ~45–60 s):
   - a rapid montage of 3–6 real artifacts: paper title cards with authors and year, news headlines with outlet logo and date, the fund or person photo, and a key number from each;
   - each artifact is a hook ("Nobel winners said X", "Bloomberg ran Y", "this paper claims Z");
   - together they set up the impossible question and why it matters NOW.
3. **Rules:**
   - Show artifacts as thin-line cards in the channel style. Never show screenshots of articles.
   - Logos and photos follow the existing logo/photo rules.
   - Numbers taken from external sources must be tagged in `numbers.md` with `[W url]`.
   - Never imply endorsement, and never misquote. If a claim is disputed, say so.

## 1. Find the story before writing a word
Answer these in a scratch note. If you can't, you don't have the story yet.
1. **The impossible question.** One sentence that sounds like a paradox and that the viewer cannot leave unanswered.
   - Example: "The same strategy turned $25,000 into $6.6 million, and into $1,300. Same rules, same years. The difference was two cents."
   - It must be literally true, use source numbers only, and only be FULLY answered in the finale.
   - In the OPENING, frame it as a promise or a curiosity, never as a failure (see §1b rule 5). The losing side of a paradox ("…and into $1,300") is revealed at its rung, not in the first minute.
2. **The answer (the finale's reveal).** One surprising insight that reframes everything before it. Example: "the strategy was never the edge; the stop size was."
3. **The ladder.** 4–6 rungs. Each one answers the previous question and opens a bigger, stranger one.
   - Stakes rise in money, in weirdness, and in "wait, what?".
   - Write the ladder as a list of open questions first.
4. **The villain and the hero.**
   - Villain: an invisible force, such as costs, crowding, leverage, overfitting or luck.
   - Hero: the thing that survives. Personify both lightly.
5. **The callback.** A line or image from the first 10 s that comes back, transformed, in the finale.

## 1b. THE FIRST MINUTE (user 2026-12-02: the most important 60 seconds of every new video)
By second 60 the viewer must be certain that this video delivers something specific and valuable, and must be unable to leave. Everything below is mandatory for acts 01–02.
1. **Promise.** In the first 5–8 s, state a concrete payoff: what they will see, learn or get, with a real number and a named stake (a fund, a person, an amount, a date).
2. **Specific.** Real names, numbers, dates and places. No vague words ("something big", "crazy results").
3. **Enough context.** By ~0:45 a newcomer knows who, what and why now (use the §0 compilation of real papers and news), so they can follow every later beat.
4. **Dopamine.** A new reward every 5–8 s: a surprising number, a reveal, a visual payoff, a sharp joke, a new open loop. Each beat is bigger than the last. Answer a small question inside the minute so the viewer trusts you, and keep the big one open.
5. **NEVER anticipate that something didn't work.** The opening must not say or hint that a strategy failed, lost, was a trap, had "bad news", or that "the champion lost". Failures are part of the story, and they are revealed at their rung, when the ladder reaches them. The first minute sells the promise and the curiosity. Everything in it must still be literally true (never hype something the video won't deliver). We just don't spoil the negatives.
6. **Copy, 100× better.** This is where the writing budget goes.
   - Spoken sentences of ≤ 9 words, concrete verbs, "you" where it helps. Rhythm: short, short, long.
   - Start with a number, a name or a question. First number within 3 s.
   - No throat-clearing: no "today", no "in this video", no "hey guys", no channel intro, no filler.
   - Every sentence either pays something off or opens a loop. Cut anything else.
   - Specific beats clever. Read it aloud; if it could open any video, rewrite it.
   - Write 3 alternative openings, score each (specificity, curiosity gap, stakes, speed to first number, zero spoilers) and keep the best.
7. **Sound and motion peak.** The first minute is the most hectic part of the whole video: a cue every 0.7–1.2 s, an SFX on every beat, music tense from frame 0 with no silent start, a riser into a hit by second ~5, a hit on every number, ≥ 4 live elements per beat and a significant visual event every ~0.7–1 s (see pipeline SOUND 10× and 2× DENSITY + HYPER-ANIMATION).
8. **Retention checks** (all must pass): first number ≤ 3 s; promise stated ≤ 8 s; context ≤ 45 s; first loop opened ≤ 10 s and still open at 60 s; no beat longer than 4 s without a new visual event and a sound; zero spoilers of failure.

## 2. Architecture (~10–13 min)
| Part | Time | Job |
|---|---|---|
| Cold open | 0:00–0:30 | Follow §1b (the first minute). The promise and the impossible question within the first 5 s, never a spoiler of failure. Escalate with 2–3 shock beats. Then the offer: 4 concrete things the viewer will walk away with, the 4th always being a plug-and-play option for people who'd rather not code. End on an open loop, a promise of the reveal. |
| Setup | 0:30–1:30 | Who, what, why it matters, said fast and funny. Show the roadmap (the ladder rungs as chapters) with a running counter ("Attack 1 of 5"). |
| Ladder rungs | 1:30–9:00 | Each rung follows **Question → Test → Surprise → Bigger question**. Rungs get shorter and punchier as they climb. Put a twist at about the midpoint, where the hero looks dead or the villain looks harmless. |
| Mid CTA | at the twist | Grows out of the rung's own geometry. See section 5. |
| Grand finale | last 90–120 s before the CTAs | Answer the impossible question in ONE line. Hit the callback, then the rule stamp (a quotable cynical rule), then the recap of the 4 promises as checks. |
| Closing order | after the finale | (1) Lab vs .xyz (plug and play). (2) Optional casual Hyperliquid +1,600% line plus "past results aren't a promise". (3) "The link is in the description." (4) Founder + not financial advice. (5) The part-2 tease ("10× further"). (6) Like and follow, LAST. |

## 3. Curiosity engineering (every act)
- **The last sentence of every act is a hook.** It is a question, a cliffhanger or a "but". Never end an act on a summary.
- **Open loops.** Keep 2–3 open at all times. Open a new one before you close an old one, and close each one later than expected.
- **Pause-and-predict.** At least twice per video: "Guess before I show you: higher or lower?"
- **Escalation curve.** Each reveal must be bigger or stranger than the last. If a rung is weaker than the one before it, reorder or cut it.
- **Specificity beats adjectives.** Write "$1,322", not "almost nothing". Write "two cents", not "small costs".
- **Pattern breaks** every 20–30 s: a one-word sentence, a number alone, a joke, or a direct address ("you").

## 4. Humor (intelligent, never cringe)
- **Density.** About one laugh every 40–60 s. In the cold open, one sharp line.
- **Forms that work for Luis:**
  - deadpan understatement on a brutal number;
  - self-deprecation about my own trading or startups;
  - an absurd but exact analogy;
  - the rule of three with a twist on the third item;
  - a callback joke in the finale.
- **Never:** memes, insults, jokes at the viewer, investor clichés, audio tags, or jokes that need a visual we can't draw.
- Test every joke: does it still work when read flat by a calm voice? If not, cut it.

## 5. CTAs: implicit, direct, and they must FIT
- **Mid CTA (one, maybe two in long videos).**
  - Only where the story's own problem is what an OpenHedge product solves.
  - The bridge is one sentence ("Leverage isn't the problem. Leverage without a rule is."), then the product in 1–2 sentences, then "You don't code anything. You plug it in."
  - Always say "OpenHedge, the company I founded".
  - If no product fits naturally, skip the mid CTA. A forced CTA is worse than none.
- **Products** (from `brand/openhedge.md`):
  - the agent that reads the trades of the top 100 hedge funds and takes only the most asymmetric positions with hard rules;
  - the leveraged S&P 500 run by a 90-day-average rule, out and back in on volume and volatility;
  - tokenized pre-IPO;
  - asset-backed loans.
  - All of them are PLUG AND PLAY. Nobody codes anything for you. Never say "done for you".
- **Track record line (optional, at most once, casual, only where it fits):**
  - The line: "OpenHedge runs a public account on Hyperliquid, up more than sixteen hundred percent. The link is on the site, and every trade is on-chain, so you don't have to trust me."
  - Always follow it with a short "past results aren't a promise".
  - Never in the cold open, never next to a backtest claim, never combined with the mid CTA if it makes the video feel like an ad.
- **Final CTA:** "If you want to program models like this yourself, apply to OpenHedge Lab. If you want plug and play, set and forget, with nothing to code, apply at OpenHedge dot x y z. The code and the link are in the description. I'm the founder of OpenHedge. Not financial advice."
  - Never say or show the referral code.
- **Follow line (with or right after like):** "follow for more quant finance and model training".
- Part 2 is always "10× this one" and gives a concrete reason to wait for it.

## 6. Science and giants
- Name 3–6 real people or institutions per video, but only when the sentence needs them.
  - Kinds: a scientist and their idea (year), a fund or market maker, a paper.
- Sourced, public facts only. Never imply endorsement.
- Each name gets a photo or logo on screen. Ask the media agent to fetch them.

## 7. Writing mechanics (for TTS and figures)
- First person, Luis. Short spoken sentences, one idea each. Numbers written as words, the way they are spoken.
- `{cue}` markers sit at the START of the phrase they trigger. Place one every 1–2 s, and every 0.7–1.2 s in the cold open: every visual event and every sound lands on a cue, so the video can be hyper-animated and sonified (see the pipeline skill's 2× DENSITY + HYPER-ANIMATION and SOUND 10×). Use unique names per act.
- The cold open must be ≤ 30 s at TTS speed (≈ 75–80 words). Verify by running TTS on act 01 first.
- Acts last 25–90 s. Name the files `NN_<slug>.txt`.

## 8. Sound (write `sound.json` with the script)
Follow **SOUND 10×** in `video-pipeline/SKILL.md` step 4. That section holds the canonical schema and rules.
- **Music:** a composition plan with the house identity and negative styles (no generic, corporate or stock music). Use the arc moods: tense cold open, curious setup, rungs that build, sparse twist, cinematic finale, warm close.
- **SFX:** hectic and accurate. Use the `voice/sfxlib` library with layered hits, risers before reveals, tick-rolls on counters and whooshes on transitions, at about 60–90 per video. Write them while scripting: every on-screen event that moves gets its sound.

## 9. Rewrite loop (mandatory, do not skip)
1. Draft the whole script.
2. **Bored-viewer pass.** Read it as a 22-year-old who has seen 1,000 trading videos. Mark every spot where you'd click away: slow setup, a number without a consequence, an act ending without a hook, a joke that lands flat. Fix them.
3. **Score it 1–10** on: hook (impossible question), **first minute (§1b: promise, specificity, context, dopamine, zero spoilers, the 8 retention checks)**, curiosity slope, humor density, clarity of mechanism, finale payoff, CTA fit, accuracy. Anything below 9 gets rewritten, and you re-score. Write the scores in `script_vN.md`.
4. **Fact pass.** Every number must be traceable to `SRC`, the transcript or the description. List any dubious claim and cut it.
5. **TTS act 01 alone.** Confirm it is ≤ 30 s and that the offer is fully spoken by then. Then read acts 01–02 aloud once more against the §1b checklist.
6. Only then TTS the rest, write `sound.json`, and hand off to the figure agents.
