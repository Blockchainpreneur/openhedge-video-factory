(async () => { const S = window.__st = { log: [] }; const sl = (ms) => new Promise(r => setTimeout(r, ms)); const L = (m) => S.log.push(m);
  const wait = async (fn, ms = 60000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const v = fn(); if (v) return v; await sl(500); } throw "timeout " + fn; };
  const put = (el, text) => { el.focus(); el.textContent = text; el.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText", data: text })); return el.innerText.length; };
  try {
    const M = (await (await fetch("http://127.0.0.1:8799/meta.json",{cache:"no-store"})).json()).find(x => x.key === "__KEY__");
    await wait(() => document.querySelector("#title-textarea #textbox")); await sl(3000);
    L("t" + put(document.querySelector("#title-textarea #textbox"), M.title)); await sl(800);
    L("d" + put(document.querySelector("#description-textarea #textbox"), M.desc)); await sl(800);
    if (window.__thumb === true) { await __setFile("ytcp-thumbnails-compact-editor-uploader input[type=file], #file-loader", "http://127.0.0.1:8799/" + M.thumb, M.thumb, "image/jpeg"); await sl(4000); L("thumb"); } else L("thumb skipped");
    const tg = document.querySelector("#toggle-button"); if (tg && !document.querySelector("#tags-container input#text-input, ytcp-free-text-chip-bar input")) { tg.click(); await sl(1500); }
    const ti = document.querySelector("#tags-container input#text-input, ytcp-free-text-chip-bar input"); if (ti) { ti.focus(); ti.value = M.tags.join(", ") + ","; ti.dispatchEvent(new Event("input", { bubbles: true })); ti.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", keyCode: 13, bubbles: true })); await sl(1200); ti.blur(); }
    L("tags " + document.querySelectorAll("#tags-container ytcp-chip, ytcp-free-text-chip-bar ytcp-chip").length);
    S.ready = true;
  } catch (e) { S.err = String(e); }
})(); "started"
