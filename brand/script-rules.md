# Script recreation rules

> **Superseded where they disagree by the `video-script` skill (`.claude/skills/video-script/SKILL.md`), 2026-11-26.**

A recreation keeps the **topic** of a source video. Everything else is ours: the script in Luis's voice, and the visuals from the OH animation library. Never paraphrase the source sentence by sentence. Never reuse its footage, thumbnail, voice or music.

## Pipeline per queued link
1. **Ingest.** Get the link's metadata and transcript and put them in the queue (`queue/`).
2. **Extract.** Pull out the topic, the claims, the exact strategy rules, the data used and the structure.
   Discard all CTAs, sponsor reads, community / Discord / Patreon invites, personal anecdotes, and jokes.
3. **Numbers.** Use the source video's own numbers (transcript + description). NEVER run experiments, backtests, training or simulations: this is a content factory (user, 2026-11-23). The source channels are the user's own: write in first person, never credit a third party.
4. **Write.** Write an original script in Luis's voice (see `voice.md`), following the structure below. Reference Jane Street and the top quant / hedge funds by name often, explaining how each applies the concept (sourced facts only). Deepen every technical point as far as possible.
5. **Humor.** Replace any humor with intelligent humor (see the table in `voice.md`).
6. **CTAs.** Every video has three CTAs:
   - **Mid-video (around the halfway point):** a subtle OpenHedge mention that grows out of the story. Tie the lesson to a real product (see `openhedge.md`), one or two sentences, and never a hard sell.
   - **Follow CTA (near the end):** "follow for more quant finance and model training", phrased naturally.
   - **Final CTA:** the exact CTA below, once, with the founder disclosure.
7. **Scene plan.** Map every beat to a visual. The library is illustrative, not exhaustive: reuse a template or create a new one in the same visual system. Every abstract idea gets a geometric visual metaphor.
8. **Produce.** Voice (CosyVoice2 clone), then WhisperX alignment, then Remotion assembly and render.
9. **QA.** Run the checklist below.

## Structure (~20 min)
| Beat | Time | Content |
|---|---|---|
| 1 Hook | 0:00–0:30 | A bold claim from the source plus a visual that contradicts or tests it. |
| 2 Stakes | 0:30–1:30 | Why it matters and what you will know by the end. |
| 3 Principle preview | 1:30–2:30 | The belief we are going to challenge. |
| 4 The machine | 2:30–6:00 | How the strategy / concept works, explained with geometry. |
| 5 The experiment | 6:00–10:00 | Data, rules and costs shown transparently, with a code panel. Subtle OpenHedge CTA around the midpoint. |
| 6 Results + stress | 10:00–15:00 | Equity, drawdown, Monte Carlo, walk-forward, costs. |
| 7 What breaks it | 15:00–17:30 | Honest failure modes and the bias we found. |
| 8 Rules + CTAs | 17:30–20:00 | One to three sharp rules, the follow CTA, the exact CTA, the disclaimer. |

## Exact CTA (do not edit)
> If you want to build and code your own algorithmic models, apply to OpenHedge Lab — link in the description. And if you want something plug-and-play, set-and-forget, apply at OpenHedge.xyz — the code and the link are in the description.

**Never say or show the referral code in the video** (user 2026-11-23): always "the code and the link are in the description". The CTA wording may be strengthened per video as long as it keeps both offers (Lab + OpenHedge.xyz).

## Part 2 promise (user 2026-11-23)
Whenever something interesting comes up, promise a part 2 that is 10x this one, and ask to like and follow for part 2.

## Visual rule (user 2026-11-23, rated the scene-per-paragraph video 1/10)
One continuous motion graphic on one constant background; something meaningful changes every ~2 s; never text as such (no sentences/titles/cards), only diagrams and geometry with numeric labels. The personal story is context only — never force it.

## Compliance (always)
- Say once: "I'm the founder of OpenHedge" whenever an OpenHedge product is mentioned.
- Never promise or imply guaranteed returns. Past performance never predicts the future.
- On-screen numbers come only from the source video. Illustrations carry the "Sample data" pill.
- End card: "Not financial advice."
- Never impersonate the source creator or imply they endorse us.

## QA checklist
- [ ] No original CTA, sponsor or community invite left.
- [ ] Subtle OpenHedge CTA near the midpoint, follow CTA near the end, exact CTA once at the end with the affiliation disclosure.
- [ ] No investor clichés; the rules are original, sophisticated and ironic.
- [ ] Each principle stated at the start of its section and recapped at the end.
- [ ] Jane Street / top quant and hedge funds referenced by name, at least once per section; every fact about them is sourced and nothing implies endorsement.
- [ ] Every number traceable to the source transcript/description.
- [ ] Every abstract concept has a visual metaphor from the library.
- [ ] Visual rules respected (backgrounds, white pills, no forbidden effects, text above the light band).
