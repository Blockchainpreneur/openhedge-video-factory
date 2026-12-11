(async () => { const S = window.__st; const sl = (ms) => new Promise(r => setTimeout(r, ms)); const vis = (e) => e && e.offsetParent !== null;
  try {
    if (!vis(document.querySelector("#datepicker-trigger"))) { document.querySelector("#second-container-expand-button").click(); await sl(1500); }
    document.querySelector("#datepicker-trigger").click(); await sl(1200);
    [...document.querySelectorAll("ytcp-date-picker *")].filter(e => e.children.length === 0 && e.textContent.trim() === "__DAY__" && vis(e))[0].click(); await sl(1200);
    const t = document.querySelector("#time-of-day-container input"); t.click(); t.focus(); await sl(1200);
    [...document.querySelectorAll("tp-yt-paper-item")].filter(e => /p\.m\.|a\.m\./.test(e.textContent))[__IDX__].click(); await sl(1200);
    S.when = document.querySelector("#datepicker-trigger").innerText.trim() + " " + t.value; S.ready = true;
  } catch (e) { S.err2 = String(e); }
})(); "s2"
