// One browser, many stills: node stills.mjs <bundle> <outDir> comp:frame ...   (npx remotion still pays a full start-up per frame)
import { createRequire } from "node:module";
const { openBrowser, renderStill, getCompositions } = createRequire("/root/qv/remotion/package.json")("@remotion/renderer");
const [bundle, out, ...jobs] = process.argv.slice(2), b = await openBrowser("chrome"), comps = await getCompositions(bundle, { puppeteerInstance: b, logLevel: "error" });
const q = jobs.map((j) => j.split(":")); let bad = 0;
await Promise.all([0, 1, 2, 3, 4].map(async () => { for (let j; (j = q.shift());) { const c = comps.find((x) => x.id === j[0]); try { await renderStill({ composition: c, inputProps: c.props, serveUrl: bundle, output: `${out}/${j[0]}-${j[1]}.jpg`, frame: +j[1], scale: 0.4, imageFormat: "jpeg", puppeteerInstance: b, logLevel: "error", overwrite: true }); } catch (e) { bad++; console.log(j.join(":"), String(e.message).slice(0, 300)); } } }));
await b.close({ silent: true }); console.log("stills", jobs.length - bad, "failed", bad); process.exit(bad ? 1 : 0);
