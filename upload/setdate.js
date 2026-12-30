(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)); const o={}; window.__sch=null; try{
const dp=document.querySelector("ytcp-date-picker"); const inp=dp.querySelector("#control-area input, form input"); o.before=inp?.value;
inp.focus(); inp.value="__DAY__"; inp.dispatchEvent(new Event("input",{bubbles:true,composed:true})); inp.dispatchEvent(new Event("change",{bubbles:true,composed:true})); await sl(300);
dp.querySelector("form").dispatchEvent(new Event("submit",{bubbles:true,cancelable:true})); await sl(1500); o.day=document.querySelector("#datepicker-trigger").innerText.trim();
const t=document.querySelector("#time-of-day-container input"); t.click(); t.focus(); await sl(1500);
const it=[...document.querySelectorAll("tp-yt-paper-item")].filter(e=>/^\s*\d{1,2}:\d\d\s*[ap]\.\s*m\.\s*$/.test(e.textContent)); o.items=it.length; const pick=it.find(e=>e.textContent.replace(/\s+/g,"")==="__TIME__"); o.pick=pick?.textContent.trim(); pick?.click(); await sl(1500); o.time=t.value;
}catch(e){o.err=String(e)} o.trig=document.querySelector("#datepicker-trigger").innerText.trim(); o.done=document.querySelector("#done-button").innerText; window.__sch=JSON.stringify(o)})();"s"
