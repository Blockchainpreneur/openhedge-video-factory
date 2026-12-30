import { chromium } from "playwright-core";
const b = await chromium.connectOverCDP("http://127.0.0.1:9222");
const ctx = b.contexts()[0]; let p = ctx.pages().find(x => x.url().includes("studio.youtube")) || ctx.pages()[0];
if (!p.url().includes("studio.youtube")) await p.goto("https://studio.youtube.com");
await p.waitForTimeout(4000);
console.log(p.url(), await p.title());
await p.screenshot({ path: process.argv[2] || "peek.png" });
process.exit(0);
