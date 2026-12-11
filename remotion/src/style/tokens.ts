import { continueRender, delayRender, staticFile } from "remotion";

// Fonts are vendored in public/fonts so renders never depend on the network.
const FONTS: [string, string, string][] = [["Geist", "300", "Geist-300"], ["Geist", "400", "Geist-400"], ["Geist", "500", "Geist-500"], ["Geist", "600", "Geist-600"], ["JetBrains Mono", "400", "JetBrainsMono-400"], ["JetBrains Mono", "500", "JetBrainsMono-500"], ["Anton", "400", "Anton-400"]];
if (typeof document !== "undefined" && typeof FontFace !== "undefined") {
  const h = delayRender("Loading local fonts");
  Promise.all(FONTS.map(([fam, w, f]) => new FontFace(fam, `url(${staticFile(`fonts/${f}.woff2`)}) format("woff2")`, { weight: w }).load().then((ff) => { document.fonts.add(ff); })))
    .then(() => continueRender(h)).catch((err) => { console.error(err); continueRender(h); });
}
export const display = "Geist";
export const mono = "JetBrains Mono";

export const C = {
  negStops: ["#9C5B3A 0%", "#6B3F1E 25%", "#2E2410 55%", "#0F2630 80%", "#04090D 100%"],
  blobWarm: "#B86A3E",
  blobCool: "#1E4A55",
  text: "#FFFFFF",
  text2: "rgba(255,255,255,0.74)",
  peach: "#F2D3BE",
  line: "#E8F1F5",
  grid: "rgba(255,255,255,0.15)",
  pillBorder: "rgba(255,255,255,0.35)",
  ctaText: "#0A0A0A",
  lightStops: ["#6F9FD2 0%", "#9DB8DD 50%", "#D8D2E6 100%"],
  lightSub: "#111111",
};

export const T = { xxl: 180, xl: 120, l: 72, m: 44, s: 28 };
export const SPRING = { damping: 200 };
export const tabular = { fontVariantNumeric: "tabular-nums" as const };

export const POS = "#A6EBC5";
export const NEG = "#FF9B8F";
// Apple-like ease-out for smooth motion
import { Easing } from "remotion";
export const EASE = Easing.bezier(0.22, 1, 0.36, 1);
export const EASE_INOUT = Easing.bezier(0.65, 0, 0.35, 1);
