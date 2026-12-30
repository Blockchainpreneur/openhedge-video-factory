(async () => { const S = window.__st; const sl = (ms) => new Promise(r => setTimeout(r, ms));
  const setv = async (inp, v) => { inp.focus(); inp.select(); document.execCommand("insertText", false, v); await sl(300);
    inp.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true })); await sl(600); };
  try {
    document.querySelector("#datepicker-trigger").click(); await sl(1200);
    const d = [...document.querySelectorAll("ytcp-date-picker input")].find(i => i.offsetParent !== null);
    if (!d) throw "no visible date input";
    await setv(d, "__DATE__"); await sl(800);
    const t = document.querySelector("#time-of-day-container input"); await setv(t, "__TIME__"); await sl(600); t.blur(); await sl(600);
    S.sched = "set: " + document.querySelector("#datepicker-trigger").innerText.trim() + " " + t.value;
  } catch (e) { S.sched = "ERR " + e; }
})(); "sched"
