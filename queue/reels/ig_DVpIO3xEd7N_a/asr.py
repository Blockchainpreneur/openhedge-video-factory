import sys, wave, numpy as np
from faster_whisper import WhisperModel as M
w = wave.open(sys.argv[1]); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
segs, _ = M('small', device='cpu', compute_type='int8', cpu_threads=2).transcribe(a, language=sys.argv[2], vad_filter=True, condition_on_previous_text=False, beam_size=1)
open(sys.argv[3], 'w').write(' '.join(x.text.strip() for x in segs))
