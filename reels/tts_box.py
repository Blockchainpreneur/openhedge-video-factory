"""voice/tts.py unchanged (same voice, settings and post-processing), with its ffmpeg calls executed on the box.
Usage: python3 reels/tts_box.py <script.txt> <out_basename>. The YouTube tool itself is not modified."""
import importlib.util, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import boxff

spec = importlib.util.spec_from_file_location("qv_tts", HERE.parent / "voice" / "tts.py")
tts = importlib.util.module_from_spec(spec); spec.loader.exec_module(tts)
tts.ffmpeg = boxff.ffmpeg
tts.main(sys.argv[1], sys.argv[2])
