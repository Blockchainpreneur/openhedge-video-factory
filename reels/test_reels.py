"""Unit tests for the money gates of the Reels factory (no network, no providers). Run: python3 -m unittest reels/test_reels.py"""
import importlib.util, json, os, pathlib, sys, tempfile, unittest

HERE = pathlib.Path(__file__).resolve().parent


def load_cli():  # load reels/reels.py by path (the folder name `reels` would shadow it as a package)
    spec = importlib.util.spec_from_file_location("reels_cli", HERE / "reels.py"); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m


class SegmentTests(unittest.TestCase):
    WORDS = [[0.3, "Silver"], [1.0, "up."], [3.4, "Then"], [4.7, "sixty."], [5.6, "In"], [7.5, "percent."], [8.5, "Parabolic"], [10.2, "well."],
             [11.1, "Comment"], [12.3, "analysis."]]

    def test_segments_cover_reel_and_cut_after_sentences(self):
        segs = load_cli().clone_segments(self.WORDS, 14.2, 8.0)
        self.assertEqual(segs, [(0.0, 5.55), (5.55, 11.05), (11.05, 14.2)])
        self.assertTrue(all(b - a <= 8.0 for a, b in segs))
        self.assertEqual((segs[0][0], segs[-1][1]), (0.0, 14.2))

    def test_short_reel_is_one_take(self):
        self.assertEqual(load_cli().clone_segments(self.WORDS[:4], 7.0, 8.0), [(0.0, 7.0)])


class CodePanelTests(unittest.TestCase):
    def test_missing_scene_blocks_gen_top(self):
        R = load_cli()
        with self.assertRaisesRegex(R.Blocked, "write the upper panel by code"): R.code_scene("ig_nope_a")


class GateTests(unittest.TestCase):
    def setUp(self):
        self.tmp = pathlib.Path(tempfile.mkdtemp())
        cfg = json.loads((HERE / "config.json").read_text())
        cfg["higgsfield"]["pricing"].update(top_credits_per_sec=0.5, clone_credits_per_sec=0.4)
        cfg["budget"].update(higgsfield_credits_per_reel=10.0, max_auto_retries=1, higgsfield_credits_per_batch=None)
        cfg["identity"].update(approved=True, face_refs=["ref-1"]); cfg["top_panel"] = "higgsfield"
        (self.tmp / "config.json").write_text(json.dumps(cfg))
        os.environ["REELS_CONFIG"] = str(self.tmp / "config.json"); os.environ["REELS_JOBS_DIR"] = str(self.tmp / "jobs")
        os.environ.pop("REELS_BATCH", None)
        self.R = load_cli()
        d = self.tmp / "jobs" / "ig_x_a"; d.mkdir(parents=True)
        (d / "job.json").write_text(json.dumps({"id": "ig_x_a", "stages": {}}))
        (d / "shots.json").write_text(json.dumps({
            "top_hook": {"panel": "top", "need_sec": 3.2, "gen_sec": 4},      # 4 s * 0.5 = 2 credits
            "clone": {"panel": "bottom", "need_sec": 14.5, "gen_sec": 15}}))  # 15 s * 0.4 = 6 credits
        self.cfgp = self.tmp / "config.json"

    def setcfg(self, f):
        c = json.loads(self.cfgp.read_text()); f(c); self.cfgp.write_text(json.dumps(c))

    def test_allows_within_budget(self):
        self.assertEqual(self.R.gate("ig_x_a", "top_hook"), 2.0)

    def test_missing_budget_blocks(self):
        self.setcfg(lambda c: c["budget"].update(higgsfield_credits_per_reel=None))
        with self.assertRaisesRegex(self.R.Blocked, "budget missing"): self.R.gate("ig_x_a", "top_hook")

    def test_unknown_price_blocks(self):
        self.setcfg(lambda c: c["higgsfield"]["pricing"].update(top_credits_per_sec=None))
        with self.assertRaisesRegex(self.R.Blocked, "price unknown"): self.R.gate("ig_x_a", "top_hook")

    def test_existing_remote_job_blocks_resubmit(self):
        # a poll timed out: the job is still queued remotely → never submit (and pay) again
        self.R.record("ig_x_a", "top_hook", "req-1", "submitted", est_credits=2.0)
        with self.assertRaisesRegex(self.R.Blocked, "req-1.*already exists"): self.R.gate("ig_x_a", "top_hook")
        self.R.record("ig_x_a", "top_hook", "req-1", "completed", billed_credits=2.1)
        with self.assertRaisesRegex(self.R.Blocked, "already exists"): self.R.gate("ig_x_a", "top_hook")

    def test_retry_cap(self):
        self.R.record("ig_x_a", "top_hook", "req-1", "failed")
        self.assertEqual(self.R.gate("ig_x_a", "top_hook"), 2.0)          # 1 retry allowed
        self.R.record("ig_x_a", "top_hook", "req-2", "failed")
        with self.assertRaisesRegex(self.R.Blocked, "max_auto_retries"): self.R.gate("ig_x_a", "top_hook")

    def test_cap_counts_committed_money(self):
        self.setcfg(lambda c: c["budget"].update(higgsfield_credits_per_reel=9.0))
        self.R.record("ig_x_a", "clone", "req-c", "completed", billed_credits=6.0)
        self.R.record("ig_x_a", "top_hook", "req-1", "failed", charged=True, est_credits=2.0)  # charged failure still counts
        with self.assertRaisesRegex(self.R.Blocked, r"committed 8 \+ this 2 credits > per-reel cap"): self.R.gate("ig_x_a", "top_hook")

    def test_failed_uncharged_not_counted(self):
        self.R.record("ig_x_a", "top_hook", "req-1", "failed", est_credits=2.0)
        self.assertEqual(self.R.spent(self.R.ledger("ig_x_a"))[0], 0.0)

    def test_identity_required_for_clone(self):
        self.setcfg(lambda c: c["identity"].update(approved=False))
        with self.assertRaisesRegex(self.R.Blocked, "identity"): self.R.gate("ig_x_a", "clone")
        self.assertEqual(self.R.gate("ig_x_a", "top_hook"), 2.0)

    def test_batch_cap(self):
        self.setcfg(lambda c: c["budget"].update(higgsfield_credits_per_batch=3.0))
        os.environ["REELS_BATCH"] = "b1"
        self.R.record("ig_x_a", "clone", "req-c", "completed", billed_credits=1.5)
        with self.assertRaisesRegex(self.R.Blocked, "batch budget"): self.R.gate("ig_x_a", "top_hook")


class CaptionTests(unittest.TestCase):
    def test_srt_time(self):
        self.assertEqual(load_cli().srt_time(3723.456), "01:02:03,456")


if __name__ == "__main__":
    unittest.main()
