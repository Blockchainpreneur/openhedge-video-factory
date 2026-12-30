# Voice direction (ElevenLabs v4 Turbo)

> **Where this disagrees with `.claude/skills/video-script/SKILL.md` or `.claude/skills/video-pipeline/mono-style.md` (2026-12-23), those two win.**

**Setup.** Voice "Luis G Voice", the professional clone fine-tuned for v4. Model `eleven_v4_turbo`.
**Settings (set by Luis, 2026-11-23):** Stability 13%, Similarity max, Clone strength max, Language Auto.

## Rule: no ElevenLabs audio tags. Ever.
No `[laughs]`, `[sighs]`, `[whispers]`, `[pauses]` or anything else in brackets or parentheses. They make the voice sound fake. The pipeline strips them automatically.
Expressiveness comes from the **writing**: short sentences, `...` for weight, `—` for a turn of thought, and a question before a reveal.

## Mandatory post-processing
Every narration is post-processed before it goes into the video:
- **Pitch: 0.7% lower, speed +7% (user 2026-11-26; was +13%).
- **Speed: 10% faster.**
The post-processed file is the only audio that goes into the video (`voice/tts.py` does both steps).

## Natural imperfections (through the writing, not tags)
- A short self-correction: "It's not twenty — it's twenty-two percent."
- A thinking restart before a big idea: "And here's... here's the thing."
- A restart for emphasis: "This is — look, this is the principle."
Use about one every ~30 s.

## Text normalization (always)
- Write numbers the way they are spoken: "+109%" becomes "plus a hundred and nine percent", and "2017" becomes "twenty seventeen".
- Tickers and symbols in words: "S&P 500" becomes "S and P five hundred", and "BTC" becomes "Bitcoin".
- Spell the code once: "the code A-B-L-E, ABLE".

## Long-form
- Generate paragraph by paragraph with the same settings, and pass the neighbouring paragraphs as context.
- Align the audio with WhisperX afterwards and regenerate any paragraph whose transcript differs from the script.
