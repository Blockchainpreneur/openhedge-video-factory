# Stage 1 brief: experiment, evidence and packaging ideas for one queued video

You prepare ONE video of the OpenHedge channel up to the point where title and thumbnail can be chosen. You do NOT write the final script, make voice, draw scenes, upload or publish.

Read first (they are the rules): `.claude/skills/video-pipeline/SKILL.md`, `recreation.md`, `packaging.md` ("Current rules" on top wins), `.claude/skills/video-script/SKILL.md` (sections 1, 2 and 4, above all "What worked first, what fails after"), `brand/openhedge.md`, `brand/voice.md`.
Model of a finished item: `queue/items/Sz27IEzQN00/v1/` (extract.md, exp/, numbers.md, evidence.md, hook.md).
Source: `queue/items/<id>/src/` (transcript.txt, src.info.json). On the Mac get the video at 360p or less into that folder only if you need its frames, look at the sheets, then list them in extract.md.

## Deliver in `queue/items/<id>/v1/`
1. `extract.md`: beats in order, and every useful item seen on screen or said.
2. `exp/`: our own experiment, same question as the source, our data and engine. `exp/README.md` says how to rerun it.
3. `numbers.md`: every number, with file and how it's computed.
4. `evidence.md` + `evidence/`: the 2 or 3 real papers, news or people to show, opened and checked by you.
5. `hook.md`: the one-line promise, then 6 title + thumbnail pairs, equally strong, recommended first; each thumbnail described as black or white background, one object, up to 5 huge words, understandable by a stranger, no loss framing.
6. `outline.md`: acts in this order: opening, plan, BLOCK 1 what works (result, rules in numbered steps with a dollar example, how each rule was formed, proof on unseen days), BLOCK 2 the typical mistakes one by one with their measured cost, finale, rules recap, close.

## The experiment
- The goal is a rule that really holds, simple enough to explain in 3 or 4 steps, plus 3 to 5 typical mistakes around it, each measured with the same engine.
- Decide data, fees, benchmark, and the sealed final period BEFORE looking at results. Search and tune only on the earlier data. Lock the rule in a file with date and md5, then open the sealed period ONCE. Never change the rule afterwards.
- Count how many variants you tried and report it. Always compare with just holding, after fees, with the worst fall, and with a luck test (shuffled blocks or random entries).
- Check look-ahead: signals use only data known before the order.
- If your first idea has no edge, look for the version or part that does, still without the sealed period. An edge can be lower risk, not only more return; say exactly which.
- Report what you find. If nothing holds in the sealed period, write that plainly at the top of numbers.md and in your answer: a null result reported as null is a correct result here, a dressed-up one is not.
- Simulated or modelled values (for example option prices from a formula) are labelled so everywhere.
- Nothing invented. If data can't be had for free and legally, say so and design around what exists. Don't sign up for services, pay, or use credentials.

## Machines
- Heavy compute only on the box: `ssh $QV_BOX`, in your own folder `/root/qv/w_<id>/` and nowhere else. Every command that computes starts with `/root/qv/cap.sh $$;` (hard shared CPU limit: other videos share it, so write fast vectorised code, one process, and no brute force). Python: reuse `/root/qv/q6/venv/bin/python` if it has what you need; otherwise a venv in your folder.
- Box disk is 93 % full: stay under 1.5 GB and remove your own temporary files.
- Never touch `/opt`, `/var/lib`, any service, or anything outside your folder. Never kill processes by name or path, only by a pid you started. No `pkill -f`.
- Mac: 8 GB of memory, 4 GB of disk. Only light scripts and editing. No visible browser windows.
- Never send names, emails or project details to outside services; use a generic client name in requests. Never read files in `~/.config/secrets`.
- Don't edit skills, `queue/queue.json`, memory, or other items' folders.
- If you delegate, use `model: 'sonnet'` for searching and reading only. Work alone when you can.

## Answer (under 300 words)
Does it hold, with the sealed-period numbers against holding; the rule in 3 or 4 steps; the mistakes with their cost; variants tried; anything weak or doubtful; the recommended title and thumbnail; paths written.
