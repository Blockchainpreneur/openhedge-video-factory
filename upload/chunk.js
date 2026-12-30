window.__setFile = async (sel, url, name, type) => {
  let blob;
  if (/\.mp4$/.test(name)) { const parts = []; let a = 0, total = Infinity; const CH = 8 * 1024 * 1024;
    while (a < total) { const r = await fetch(url, { headers: { Range: `bytes=${a}-${a + CH - 1}` } }); total = parseInt(r.headers.get("Content-Range").split("/")[1]); parts.push(await r.blob()); a += CH; }
    blob = new Blob(parts, { type }); }
  else { blob = await (await fetch(url)).blob(); }
  const f = new File([blob], name, { type }); const inp = document.querySelector(sel); const dt = new DataTransfer(); dt.items.add(f); inp.files = dt.files;
  inp.dispatchEvent(new Event("change", { bubbles: true })); return "set " + name + " " + blob.size;
};
"chunked ok"
