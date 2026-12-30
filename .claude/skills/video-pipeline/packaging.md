# Packaging and upload (titles, thumbnails, description, Studio)

**The thumbnail look follows `mono-style.md`** (black, white, flat silhouettes, one chart). Where the notes below describe mint gradients or brand background, they are history.

Read it twice: **at the start**, to choose title and thumbnail before the script (step 3 of `SKILL.md`), and when the approved video is uploaded. First-person claims follow `video-script` section 1: never credit or hint at a source channel.

## Current rules (user 2026-12-24, they win over the older notes below)
- **Look:** as if Steve Jobs made it in 2030. Black or white, one object, huge Geist type, one green dot where the eye lands. The user likes this style. Engine: `queue/items/6EgS8Ge-x-Q/v1/thumbs/build.py` + `shoot.sh`.
- **Written for a stranger.** Someone who has never seen the channel must understand the thumbnail alone in one second, and expect something big. "4 days." or "After dark." failed: pretty, but they say nothing without context. "Trade 4 days. Skip 361." and "$10K → $2.6M, 4 trades a year" work.
- Test: cover the title. Does the thumbnail say who or what, and what you'd gain? Then cover the thumbnail and ask the same of the title. Each one alone must create the expectation; together they must not repeat.
- A thumbnail about a named AI or company shows **its real logo** (`remotion/public/logos/`), never a robot or a mascot (user, 2026-12-29).
- Say "AI" in the thumbnail; "Claude" can go in the title. Titles may be longer than 6 words if a stranger needs them, up to about 60 characters.
- Backtest numbers: the title or the description says "tested". Never a before-costs number without saying so on the thumbnail.
- Show **6 title + thumbnail pairs per video**, all equally strong, on one page with phone-size copies, and open it in the user's browser.

## Rules (learned 2026-11-26 … 11-28)
**Packaging for MAXIMUM views (user 2026-11-27; supersedes the earlier thumbnail notes).** Clickbait-first, but every claim must be literally true.
- **NO NEGATIVE PACKAGING (user 2026-11-27):** title, thumbnail headline, pill and hook paragraph must never frame a loss/failure (no "lost", "−x%", "death", "fails", coral down-lines). Frame the positive promise/curiosity instead (e.g. exits: "The BEST Time to SELL a Stock…" + "BEST TIME TO SELL?" + pill "sell into strength +0.38%", mint rising line). Negatives stay inside the video.
- **SHORT TITLES (user 2026-11-27):** 3–6 words, big name + verb + CAPS, e.g. "I Made CLAUDE Predict BITCOIN". The user suggested "…with 75% accuracy": refused because 75% was the share of random strategies beaten, not accuracy. Every word must stay literally true.
- **IMPACT PSYCHOLOGY (user 2026-11-28):** the title and thumbnail must FORCE the click on their own. Pick the biggest TRUE framing:
  - giant raw counts ("48 MILLION SIGNALS", not "362 signals");
  - time compression ("+3.7% IN 2 WEEKS", not "+3.7% per trade");
  - one promising outlier called out ("ONE: …") as a big mint pill over a dense field with a few blazing survivors;
  - a headline number at 400+ px.
  The user asked for "turned $X into $Y" / "3,700% on 1,000 trades". REFUSED: those numbers don't exist in the source. Never compound, annualize or extrapolate a number that wasn't tested. If a $X→$Y exists in numbers.md, use it. If an explicit packaging request from the user can't be done literally, SAY SO before swapping it and offer true options in their exact format (multiple choice). Never silently substitute (user 2026-11-28).

*Thumbnail* (`Thumb` composition, key `<slug>_vN`, `remotion/src/videos/thumbs/Thumbs.tsx`; approved references: `CarryV3` "THEY GET PAID." and `GptV7` "BIGGER = RICHER?"):
- **Same design language as the videos** (`brand/motion.md`): thin luminous line art (1.5–3 px), elegant mathematical geometry (concentric rings with radial ticks, sine/funding waves, mirrored curves summing to Δ = 0, phyllotaxis/sunflower lattices, orbits, dotted grids), mint and coral accents, small white pills, lots of negative space, brand background.
- **REJECTED by the user:** cartoon or villain silhouettes, neon glow blobs, 3D or flat chunky blocks, busy scenes. "Sober, 2D, aesthetic, interesting math geometry."
- Left side: a bold Geist headline of 2–3 short lines, white, with the last line in a mint gradient (never a coral/loss framing; see NO NEGATIVE PACKAGING). Right side: one geometric focal diagram carrying one sourced positive number in a pill (e.g. "funding +23%/yr", "190×", "ONE BEAT 99% OF SIGNALS").
- The headline is a **curiosity gap or question**, never a summary: "THEY GET PAID.", "BIGGER = RICHER?", "$25K INTO $6.6M". It must NOT repeat the title's words, and must read at 320 px wide.
- Render on the box (`remotion still out/bundle_x Thumb x.png --props='{"v":"<key>"}'`), then `sips -s format jpeg -z 720 1280` into `upload/files/thumb_<key>.jpg`. Look at it yourself before showing it.
- Show the user a YouTube-feed mock (`upload/preview.html`: thumbnail plus title plus channel line, with a `?v=` cache-buster) and open it in their browser. Iterate until they approve.

*Title:*
- A big, bold promise or claim, with the 2–3 KEY words in CAPS. Follow SHORT TITLES (3–6 words). Approved examples: "I Made CLAUDE Predict BITCOIN", "I Tested 48 MILLION Trading Signals", "I Bred 37 MILLION Trading Bots", "How Hedge Funds Operate Crypto".
- Big-name hooks (hedge funds, superintelligence, ChatGPT, Wall Street) and concrete numbers ($, %, ×).
- The title and thumbnail open two different gaps, so the click is needed to resolve them.
- Nothing false: hyperbole about scale is OK when the number behind it is real.

*Description* (`upload/meta.json`, ≈1,700–2,100 characters):
1. Lines 1–3 (visible above "more"):
   - "CODE TO APPLY: ABLE";
   - "Plug-and-play, set-and-forget (nothing to code): apply at https://openhedge.xyz with the code ABLE.";
   - "Want to build and code your own algorithmic models? Apply to OpenHedge Lab: https://openhedge.xyz".
   - "Different edges, algorithmic models tested and documented, on autopilot. Account in under a minute. Starting bonus of up to 2,500 USDC (conditions apply)."
   - "Public account on Hyperliquid, open for anyone to audit from https://openhedge.xyz".
2. A hook paragraph that restates the impossible question with the exact numbers and ends on the open question (do not give the answer away).
3. **Chapters** computed from the final `cues.json` (first act at 0:00; each act starts at the previous start + dur + 0.5 s). The chapter names are curiosity questions ("Q2: Does bigger mean smarter?"), and the last one is "Plug and play, and part 2".
4. Method/data paragraph with every exact parameter, plus the papers cited. It is our own experiment: say which AI, data and dates were used, and never mention a source channel.
   Then the credits: papers and news with their links, photos with author and licence, music that requires credit (`evidence.md`).
5. "I'm the founder of OpenHedge. Not financial advice. Backtests are not live trading, and past results say nothing about the future. Taxes are not included in the numbers."
6. 5 hashtags, with the broad topic first (#crypto #hedgefund … / #AI #trading …).

*Tags:*
- 20 tags, ≤ 500 characters in total.
- Lead with the title's search terms ("hedge funds", "how hedge funds make money", "superintelligence", "AI trading bot", "can AI predict the stock market").
- Then the mechanism terms (funding rate, basis trade, transformer…), then broad terms (quant trading, backtest, algorithmic trading).

*Publishing:*
- **Publish ONE video every 6 h (user 2026-12-18): never publish a batch at once; schedule each ≥ 6 h after the previous publish (count videos already public). Claude picks the order and the slots without asking.**
- In a hidden tab the upload dialog drops the title and description (seen with carry_v3 on 2026-11-27: the title stayed as the filename). ALWAYS run `fix.js` afterwards on `/video/<id>/edit`, then `#save`, reload and verify; tags only render after `#toggle-button` ("show more").
- Scheduling in a hidden tab: calendar day cells never render, so `full2.js` fails at the day click. Instead, find the `input` whose value matches `/nov 2026/`, set its `.value` to e.g. "27 nov 2026", dispatch `submit` on its `closest("form")` (Enter events do nothing), then click the time input and click `tp-yt-paper-item` #IDX (slot = h*4 + min/15, 9:45 a.m. = 39), then `#done-button` (label "Programar").
- REPLACING an existing custom thumbnail: `fix.js` silently does nothing, and the `#save` button stays disabled. What works:
  1. Click the "Miniatura cargada" `#options-button`, then the menu item "Cambiar".
  2. Set `#file-loader.files` to a NEW filename (the old one is cached), and dispatch `input` + `change`.
  3. Check that `#save` is enabled, save, reload, then fetch the `i9.ytimg` mqdefault URL and look at it.
- **Uploaded but not selected:** if "Miniatura cargada" exists but the mqdefault URL has no `v=`, click its `#preview-button` to select it, then save. If the slot stays empty, see the limit below.
- **THUMBNAIL DAILY LIMIT (incident 2026-11-28):** YouTube caps custom-thumbnail uploads per channel per ~24 h.
  - What happened: after about 10 uploads in one day (repeated TA swaps plus double uploads by pub2+fix.js), every new thumbnail failed silently. Studio calls `check_feature_rate_limit` and then shows "Se produjo un error". Turtle and Whales had to be rescheduled.
  - Rules:
    1. Final thumbnail and title are approved in `preview.html` BEFORE any upload. Never swap after upload unless the user insists, and then warn first that it costs quota.
    2. ONE thumbnail upload per video (user 2026-12-16: do ALL checks BEFORE uploading: meta entry, thumb file looked at, title/desc without < >, tab responsive, Range server up, draft-publish flow ready; never upload a thumbnail to "test"). After upload only re-verify with `thumbcheck.sh <id> <key> check` (not counted). ALSO: after `#done-button` always confirm in the content list that visibility is Público, not Borrador; if Borrador click Editar borrador, next x3, PUBLIC, done. pub2 sets it; `fix.js` skips it unless `window.__thumb=true`.
    3. After every upload run `upload/thumbcheck.sh <id> <key>` on the edit page. It verifies the mqdefault URL has `v=` (custom thumbnail live) and logs it to `thumb_log.jsonl`. Keep ≤ 6 uploads per rolling 24 h. If the result is `custom=no`, STOP, tell the user, and don't retry blindly.
    4. Schedule videos so that each thumbnail is verified hours before its slot.
- Studio scripts fetch `meta.json` with `cache:"no-store"` (a cached copy once uploaded a stale title/thumbnail and burned a thumbnail upload). Keep it that way; make sure the approved entry is in `upload/meta.json` BEFORE launching pub2.
- Upload in a hidden background tab: `pub2.js` (with `vis = exists`) for public, `edit2.js` to schedule. Then verify the title, description, thumbnail, tags and visibility in the Content list.

**Studio automation:**
- `upload/pub.js` publishes now (PUBLIC); `full.js` and `edit.js` schedule. Use `__DAY__` for the day and `__IDX__` for the time, a 15-minute slot index (12:30 p.m. = 50).
- When the screen is locked or Chrome is hidden (`document.hidden`), layout is 0×0:
  - `vis()` checks fail, so use `edit2.js` (`vis = exists`);
  - `execCommand` text is silently dropped.
- **Always verify** in the Content list that the title, description, thumbnail, tags and schedule stuck. If they didn't, open `/video/<id>/edit`, run `fix.js` (sets `textContent` plus an input event), click `#save`, reload and check again.


