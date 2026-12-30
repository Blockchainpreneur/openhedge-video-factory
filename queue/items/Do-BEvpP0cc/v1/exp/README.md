# How to rerun
Box folder `/root/qv/w_Do-BEvpP0cc/`, Python `/root/qv/q6/venv/bin/python`, every command after `/root/qv/cap.sh $$;`. On the Mac the price files are in `data/`; the scripts expect `learn/` and `sealed/` beside them.
1. `get.py QQQ ^IRX TQQQ SPY DIA IWM MDY XLK XLF XLE XLV EWJ EWG EWU`: downloads Yahoo prices, splits them at 2015-01-01. Fingerprints in fetch.log. A new download can differ slightly.
2. `step1.py` six ideas, `step2.py` twelve neighbours, `step3.py` three more plus luck tests and other funds, `step4.py` checks and mistakes. They read only `learn/`.
3. `verify.py learn`: second calculation, no shared code.
4. `open_seal.py`: opened the sealed years once (`OPENED`, sealed.log, sealed.json). It refuses to run again.
5. `detail.py`: describes the opened result (detail.log, curves.json for drawing). Changes nothing.
Read: prompt.md, ai_log.md, LOCKED_RULE.md, locked_md5.txt, ai_log_before_seal_md5.txt (the log as it was before opening; Entry 6 was added after).
The seal was a rule the code followed, not a physical barrier: the same agent downloaded both parts and never read the sealed file before 23:52:05 UTC.
