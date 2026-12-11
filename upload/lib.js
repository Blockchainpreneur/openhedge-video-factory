window.__st = window.__st || {};
window.__setFile = async (sel, url, name, type) => {
  const r = await fetch(url); const b = await r.blob(); const f = new File([b], name, { type });
  const inp = document.querySelector(sel); const dt = new DataTransfer(); dt.items.add(f); inp.files = dt.files;
  inp.dispatchEvent(new Event("change", { bubbles: true })); return "set " + name + " " + b.size;
};
window.__type = (el, text) => { el.focus(); document.execCommand("selectAll", false, null); document.execCommand("insertText", false, text); return el.innerText.length; };
"lib ok"
