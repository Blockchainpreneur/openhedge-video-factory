// Prints the figure timeline of the GPT video as JSON: [{act, start (global s), at (act s), name}]
import CUES from "../src/videos/gpt2/cues.json";
import { ACTS } from "../src/videos/gpt2/acts";
const CU = CUES as unknown as Record<string, { dur: number; cues: Record<string, number> }>;
let t = 0.3; const out: { act: string; start: number; at: number; end: number; name: string }[] = [];
for (const a of ACTS) { if (!CU[a.id]) continue; const cue = (n: string) => CU[a.id].cues[n]; const specs = a.build(cue, CU[a.id].dur);
  specs.forEach((s, i) => { let name = "?"; try { const el = s.el(1) as unknown as { type?: { name?: string; displayName?: string } }; name = el?.type?.displayName ?? el?.type?.name ?? "?"; } catch { /* */ }
    const end = i + 1 < specs.length ? specs[i + 1].at : CU[a.id].dur; out.push({ act: a.id, start: +(t + s.at).toFixed(2), at: +s.at.toFixed(2), end: +end.toFixed(2), name }); });
  t += CU[a.id].dur + 0.5; }
console.log(JSON.stringify(out));
