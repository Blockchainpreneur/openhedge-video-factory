"""ffmpeg on the box for the Reels factory (nothing is encoded on the Mac): upload the inputs, run, bring the output back.
Same call shape as voice/tts.py's ffmpeg(*args): every `-i` value is an input (concat lists included), the last arg is the output."""
import json, os, pathlib, shlex, subprocess, tempfile, time

ROOT = pathlib.Path(__file__).resolve().parent.parent


def box():
    return json.loads(pathlib.Path(os.environ.get("REELS_CONFIG", ROOT / "reels" / "config.json")).read_text())["box"]


def ffmpeg(*args):
    B = box(); host = B["host"]; rd = f"{B['dir']}/ff/{os.getpid()}_{time.time_ns()}"
    args = [str(a) for a in args]; out = pathlib.Path(args[-1]); up = {}  # local path -> remote name

    def put(p):
        p = pathlib.Path(p).resolve()
        return up.setdefault(p, f"in{len(up)}{p.suffix}")

    with tempfile.TemporaryDirectory() as td:
        remote = list(args)
        for i, a in enumerate(args[:-1]):
            if a != "-i": continue
            src = pathlib.Path(args[i + 1])
            if "concat" in args[:i]:
                lines = [f"file '{put(l.split(chr(39))[1])}'\n" for l in src.read_text().splitlines() if l.startswith("file ")]
                lst = pathlib.Path(td) / "concat.txt"; lst.write_text("".join(lines)); src = lst
            remote[i + 1] = put(src)
        remote[-1] = "out" + out.suffix
        subprocess.run(["ssh", host, f"mkdir -p {rd}"], check=True)
        try:
            for p, name in up.items(): subprocess.run(["rsync", "-a", str(p), f"{host}:{rd}/{name}"], check=True)
            subprocess.run(["ssh", host, f"cd {rd} && timeout 300 nice -n 19 ffmpeg -loglevel error -y {shlex.join(remote)}"], check=True)
            subprocess.run(["rsync", "-a", f"{host}:{rd}/{remote[-1]}", str(out)], check=True)
        finally:
            subprocess.run(["ssh", host, f"rm -rf {rd}"])
