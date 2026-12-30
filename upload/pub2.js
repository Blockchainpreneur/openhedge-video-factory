(async () => { const K = "__KEY__"; const S = window.__st = { k: K, log: [] }; const sl = (ms) => new Promise(r => setTimeout(r, ms));
  const L = (m) => S.log.push(m); const wait = async (fn, ms = 60000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const v = fn(); if (v) return v; await sl(500); } throw "timeout " + fn; };
  const vis = (e) => !!e;
  try {
    const M = (await (await fetch("http://127.0.0.1:8799/meta.json",{cache:"no-store"})).json()).find(x => x.key === K);
    const close = document.querySelector("ytcp-video-share-dialog #close-button, ytcp-video-share-dialog ytcp-button#close-button"); if (close) { close.click(); await sl(1500); }
    const fileSel = "ytcp-uploads-file-picker input[type=file]";
    if (!document.querySelector(fileSel)) { (document.querySelector("#create-icon, ytcp-button#create-icon") || document.querySelector("button[aria-label=Crear]")).click(); await sl(1000); const up = [...document.querySelectorAll("tp-yt-paper-item, ytcp-text-menu tp-yt-paper-item")].find(e => /Subir video/i.test(e.textContent)); up.click(); }
    await wait(() => document.querySelector(fileSel), 300000); L("picker");
    await __setFile(fileSel, "http://127.0.0.1:8799/" + K + ".mp4", K + ".mp4", "video/mp4"); L("file");
    await wait(() => document.querySelector("#title-textarea #textbox"), 300000); await sl(2500);
    __type(document.querySelector("#title-textarea #textbox"), M.title); await sl(600);
    __type(document.querySelector("#description-textarea #textbox"), M.desc); await sl(600); L("text");
    await __setFile("ytcp-thumbnails-compact-editor-uploader input[type=file], #file-loader", "http://127.0.0.1:8799/" + M.thumb, M.thumb, "image/jpeg"); await sl(3000); L("thumb");
    document.querySelector("tp-yt-paper-radio-button[name=VIDEO_MADE_FOR_KIDS_NOT_MFK]").click(); await sl(600);
    document.querySelector("#toggle-button").click(); await sl(1500);
    const ti = document.querySelector("#tags-container input#text-input, ytcp-free-text-chip-bar input"); ti.focus(); ti.value = M.tags.join(", ") + ","; ti.dispatchEvent(new Event("input", { bubbles: true })); ti.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", keyCode: 13, bubbles: true })); await sl(1000); ti.blur();
    L("tags " + document.querySelectorAll("#tags-container ytcp-chip, ytcp-free-text-chip-bar ytcp-chip").length);
    for (let i = 0; i < 3; i++) { document.querySelector("#next-button").click(); await sl(1800); }
    await wait(() => vis(document.querySelector("tp-yt-paper-radio-button[name=PUBLIC]")), 120000); document.querySelector("tp-yt-paper-radio-button[name=PUBLIC]").click(); await sl(1200); S.when = "PUBLIC " + document.querySelector("tp-yt-paper-radio-button[name=PUBLIC]").getAttribute("aria-checked"); L(S.when);
    S.ready = true;
  } catch (e) { S.err = String(e); }
})(); "started"
