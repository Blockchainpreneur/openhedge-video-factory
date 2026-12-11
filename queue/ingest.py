"""Add source video links to the recreation queue.

Usage: python3 queue/ingest.py <url> [<url> ...]
For each link: fetch metadata + English subtitles (yt-dlp via uvx), save to queue/items/<video_id>/,
and append to queue/queue.json with status "queued". Next statuses: scripted → storyboarded → voiced → rendered → published.
"""
import json, re, subprocess, sys, pathlib, datetime
Q = pathlib.Path(__file__).resolve().parent
QJ = Q / "queue.json"
YTDLP = ["uvx", "--from", "yt-dlp[default]@latest", "yt-dlp", "--js-runtimes", "node"]

def vtt_to_text(vtt: str) -> str:
    out, last = [], None
    for l in vtt.splitlines():
        if "-->" in l or not l.strip() or l.startswith(("WEBVTT", "Kind:", "Language:")): continue
        t = re.sub(r"<[^>]+>", "", l).strip()
        if t and t != last: out.append(t); last = t
    return " ".join(out)

def main(urls):
    q = json.loads(QJ.read_text()) if QJ.exists() else []
    have = {x["id"] for x in q}
    for url in urls:
        meta = json.loads(subprocess.run(YTDLP + ["-J", "--skip-download", url], capture_output=True, text=True, check=True).stdout)
        vid = meta["id"]
        if vid in have: print("already queued:", vid); continue
        d = Q / "items" / vid; d.mkdir(parents=True, exist_ok=True)
        subprocess.run(YTDLP + ["--skip-download", "--write-auto-subs", "--write-subs", "--sub-langs", "en-orig,en", "--sub-format", "vtt", "-o", str(d / "src.%(ext)s"), url], capture_output=True, text=True)
        vtts = sorted(d.glob("src*.vtt"))
        text = vtt_to_text(vtts[0].read_text()) if vtts else ""
        (d / "transcript.txt").write_text(text)
        keep = {k: meta.get(k) for k in ("id", "title", "channel", "duration", "upload_date", "webpage_url", "description", "chapters")}
        (d / "meta.json").write_text(json.dumps(keep, ensure_ascii=False, indent=1))
        q.append({"id": vid, "url": url, "title": meta.get("title"), "channel": meta.get("channel"), "duration": meta.get("duration"), "status": "queued" if text else "queued (no transcript)", "added": datetime.date.today().isoformat()})
        print("queued:", vid, "|", meta.get("title"), "|", len(text.split()), "words")
    QJ.write_text(json.dumps(q, ensure_ascii=False, indent=1))

if __name__ == "__main__":
    main(sys.argv[1:])
