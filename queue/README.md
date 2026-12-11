# Recreation queue

`python3 queue/ingest.py <youtube-url> ...` adds links to the queue. Each link gets `items/<id>/` with `meta.json` and `transcript.txt`.

Then, per item, following `brand/script-rules.md` and `brand/voice.md`:
`script.md` (original, Luis's voice, exact CTA) → `storyboard.json` (library templates per beat) → voice → render.

Statuses in `queue.json`: queued → scripted → storyboarded → voiced → rendered → published.
