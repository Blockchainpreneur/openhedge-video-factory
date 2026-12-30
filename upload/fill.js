(async () => { const K = "__KEY__"; const M = (await (await fetch("http://127.0.0.1:8799/meta.json")).json()).find(x => x.key === K); const S = window.__st; S.fill = "start";
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  try {
    __type(document.querySelector("#title-textarea #textbox"), M.title); await sleep(500);
    __type(document.querySelector("#description-textarea #textbox"), M.desc); await sleep(500);
    S.fill = "text";
    S.thumb = await __setFile("ytcp-thumbnails-compact-editor-uploader input[type=file], #file-loader", "http://127.0.0.1:8799/" + M.thumb, M.thumb, "image/jpeg"); await sleep(2500);
    const nk = document.querySelector("tp-yt-paper-radio-button[name=VIDEO_MADE_FOR_KIDS_NOT_MFK]"); nk && nk.click(); await sleep(500);
    const more = document.querySelector("#toggle-button"); more && more.click(); await sleep(1500);
    const ti = document.querySelector("ytcp-form-input-container#tags-container input, #tags-container input#text-input, ytcp-free-text-chip-bar input");
    if (ti) { ti.focus(); ti.value = M.tags.join(", ") + ","; ti.dispatchEvent(new Event("input", { bubbles: true })); ti.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", keyCode: 13, bubbles: true })); await sleep(800); ti.blur(); }
    S.fill = "done tags:" + !!ti;
  } catch (e) { S.fill = "ERR " + e; }
})(); "filling"
