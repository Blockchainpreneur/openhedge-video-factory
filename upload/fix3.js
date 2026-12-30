(async () => { const S = window.__st = { log: [] }; const sl = (ms) => new Promise(r => setTimeout(r, ms));
  try {
    const M = (await (await fetch("http://127.0.0.1:8799/meta.json",{cache:"no-store"})).json()).find(x => x.key === "__KEY__");
    const put = async (el, text) => { el.focus(); el.textContent = text; el.dispatchEvent(new InputEvent("beforeinput",{bubbles:true,inputType:"insertText",data:"x"})); el.dispatchEvent(new InputEvent("input",{bubbles:true,inputType:"insertText",data:"x"})); el.dispatchEvent(new Event("change",{bubbles:true})); el.dispatchEvent(new KeyboardEvent("keyup",{key:"x",bubbles:true})); await sl(500); el.blur(); await sl(800); return el.innerText.length; };
    S.log.push("t" + await put(document.querySelector("#title-textarea #textbox"), M.title));
    S.log.push("d" + await put(document.querySelector("#description-textarea #textbox"), M.desc));
    const tg = document.querySelector("#toggle-button"); if (tg && !document.querySelector("#tags-container input#text-input, ytcp-free-text-chip-bar input")) { tg.click(); await sl(1500); }
    const ti = document.querySelector("#tags-container input#text-input, ytcp-free-text-chip-bar input"); if (ti) { ti.focus(); ti.value = M.tags.join(", ") + ","; ti.dispatchEvent(new Event("input", { bubbles: true })); ti.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", keyCode: 13, bubbles: true })); await sl(1200); ti.blur(); }
    S.log.push("tags " + document.querySelectorAll("#tags-container ytcp-chip, ytcp-free-text-chip-bar ytcp-chip").length);
    S.log.push("save=" + document.querySelector("#save").getAttribute("aria-disabled")); S.ready = true;
  } catch (e) { S.err = String(e); }
})(); "started"
