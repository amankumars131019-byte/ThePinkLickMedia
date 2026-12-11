// Generates branded PLACEHOLDER images into /public/placeholders, plus favicons.
// Run: node scripts/generate-placeholders.mjs   (uses the pre-installed Playwright Chromium)
// Replace every file in /public/placeholders with real images before launch.
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { createRequire } from "node:module";

// Use the project's Playwright if installed, otherwise the global one.
function loadPlaywright() {
  const req = createRequire(import.meta.url);
  try {
    return req("playwright");
  } catch {
    const globalRoot = execSync("npm root -g").toString().trim();
    return req(path.join(globalRoot, "playwright"));
  }
}
const { chromium } = loadPlaywright();

const OUT = path.resolve("public/placeholders");
fs.mkdirSync(OUT, { recursive: true });

const P = { pink: "#FF2E88", magenta: "#C2185B", blush: "#FFD6E8", ink: "#0B0B0F", off: "#F9F8F6", glass: "#16161D" };

const themes = {
  dark: { bg: P.ink, a: P.pink, b: P.magenta, fg: "#fff" },
  blush: { bg: P.blush, a: P.pink, b: "#fff", fg: P.ink },
  glass: { bg: P.glass, a: P.magenta, b: "#5b2a86", fg: "#fff" },
  light: { bg: P.off, a: P.blush, b: P.pink, fg: P.ink },
};

// name, width, height, theme, label, sub
const images = [
  ["hero-abstract", 1920, 1200, "dark", "", ""],
  ["showreel-poster", 1600, 900, "glass", "Showreel", "Poster frame"],
  ["founder", 800, 1000, "light", "Founder", "Portrait"],
  ...[
    ["service-social", "Social Media", "Content grid"],
    ["service-reels", "Reels", "Vertical video"],
    ["service-ads", "Paid Ads", "Ad creative"],
    ["service-branding", "Branding", "Identity system"],
    ["service-ai", "AI Content", "AI product shoot"],
    ["service-website", "Website", "Landing page"],
  ].map(([n, l, s], i) => [n, 800, 1000, ["dark", "blush", "glass", "light"][i % 4], l, s]),
  ...[
    ["blog-hooks", "First 3 seconds"],
    ["blog-ai", "AI influencers"],
    ["blog-reels", "Reel hooks"],
  ].map(([n, l], i) => [n, 1600, 1000, ["dark", "blush", "glass"][i], l, "Blog cover"]),
  ...Array.from({ length: 10 }, (_, i) => {
    const w = [800, 600, 800, 640, 800, 800, 640, 800, 600, 800][i];
    const labels = ["Reel", "Ad creative", "AI shot", "Brand mockup", "Reel", "Carousel", "AI video", "Website", "Ad creative", "Brand mockup"];
    return [`tile-${i + 1}`, w, 600, ["glass", "blush", "dark", "light"][i % 4], labels[i], "Work tile"];
  }),
  ...[
    ["work-skincare", 1200, 1500, "blush", "Halo & Hue", "Concept · Skincare"],
    ["work-skincare-2", 1200, 900, "light", "Halo & Hue", "Creator review"],
    ["work-skincare-3", 1200, 900, "dark", "Halo & Hue", "Texture ad"],
    ["work-realestate", 1200, 900, "dark", "Dune Key Realty", "Concept · Real estate"],
    ["work-realestate-2", 1200, 900, "glass", "Dune Key Realty", "Agent tour"],
    ["work-realestate-3", 1200, 900, "light", "Dune Key Realty", "Area guide"],
    ["work-cafe", 1200, 1500, "light", "Little Ember Café", "Concept · Cafe"],
    ["work-cafe-2", 1200, 900, "blush", "Little Ember Café", "Story ad"],
    ["work-cafe-3", 1200, 900, "dark", "Little Ember Café", "Reel covers"],
    ["work-coffee", 1200, 900, "glass", "Ridgeline Roasters", "Concept · AI shoot"],
    ["work-coffee-2", 1200, 900, "light", "Ridgeline Roasters", "AI scene"],
    ["work-coffee-3", 1200, 900, "blush", "Ridgeline Roasters", "Gifting"],
    ["work-clinic", 1200, 1500, "light", "Brightside Dental", "Concept · Rebrand"],
    ["work-clinic-2", 1200, 900, "dark", "Brightside Dental", "Website"],
    ["work-clinic-3", 1200, 900, "blush", "Brightside Dental", "Social templates"],
  ],
];

function html([, w, h, theme, label, sub]) {
  const t = themes[theme];
  const big = Math.round(Math.min(w, h) * 0.12);
  const isHero = !label;
  return `<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600;1,9..144,600&family=Space+Mono:wght@700&display=block" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:${w}px;height:${h}px;overflow:hidden;background:${t.bg};position:relative;font-family:'Fraunces',serif;color:${t.fg}}
.b{position:absolute;border-radius:50%;filter:blur(${Math.round(w / 14)}px)}
.b1{width:${w * 0.7}px;height:${w * 0.7}px;left:${-w * 0.1}px;top:${h * 0.35}px;background:${t.a};opacity:.75}
.b2{width:${w * 0.55}px;height:${w * 0.55}px;right:${-w * 0.12}px;top:${-h * 0.2}px;background:${t.b};opacity:.65}
.ring{position:absolute;left:50%;top:${isHero ? 62 : 50}%;width:${w * (isHero ? 0.95 : 0.6)}px;height:${w * (isHero ? 0.95 : 0.6)}px;transform:translate(-50%,-50%) rotate(-18deg);border-radius:50%;border:${Math.max(2, w / 260)}px solid rgba(255,255,255,.28);box-shadow:inset 0 0 ${w / 12}px rgba(255,46,136,.35)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(127,127,127,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(127,127,127,.08) 1px,transparent 1px);background-size:${Math.round(w / 16)}px ${Math.round(w / 16)}px}
.lbl{position:absolute;left:${w * 0.07}px;bottom:${h * 0.08}px;right:${w * 0.07}px}
.lbl h1{font-size:${big}px;line-height:1;letter-spacing:-.03em;font-weight:600}
.lbl h1 i{color:${theme === "blush" || theme === "light" ? P.magenta : P.pink}}
.lbl p{margin-top:${big * 0.25}px;font:700 ${Math.max(12, big * 0.22)}px 'Space Mono',monospace;letter-spacing:.12em;text-transform:uppercase;opacity:.75}
.tag{position:absolute;top:${h * 0.06}px;left:${w * 0.07}px;font:700 ${Math.max(11, Math.min(w, h) * 0.028)}px 'Space Mono',monospace;letter-spacing:.14em;padding:.5em 1em;border-radius:999px;background:${P.ink};color:#fff}
</style></head><body>
<div class="b b1"></div><div class="b b2"></div><div class="grid"></div><div class="ring"></div>
${isHero ? "" : `<div class="tag">PLACEHOLDER</div><div class="lbl"><h1>${label.replace(/ (\S+)$/, " <i>$1</i>")}</h1><p>${sub}</p></div>`}
</body></html>`;
}

const browser = await chromium.launch();
const page = await browser.newPage();
for (const img of images) {
  const [name, w, h] = img;
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(html(img), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(OUT, `${name}.jpg`), type: "jpeg", quality: 78 });
}

// Favicons: PNG renders of the logo mark
const mark = (size, pad) => `<!doctype html><html style="background:transparent"><body style="margin:0;background:transparent"><div style="width:${size}px;height:${size}px;background:${P.ink};display:flex;align-items:center;justify-content:center;border-radius:${size * 0.22}px">
<svg width="${size - pad * 2}" height="${size - pad * 2}" viewBox="0 0 24 26"><defs><linearGradient id="g" x1="0" y1="0" x2="24" y2="26" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${P.blush}"/><stop offset=".35" stop-color="${P.pink}"/><stop offset="1" stop-color="${P.magenta}"/></linearGradient></defs>
<path d="M5 24L8.5 4H15.5C19.6 4 22.5 6.6 22.5 10.6C22.5 14.8 19.3 17.5 14.8 17.5H10.3L8.2 21.5L5 24ZM11.8 9.2C13.6 8.2 16.2 8.6 17.5 10C15.9 11.4 13.3 11.6 11.3 10.7L11.8 9.2Z" fill="url(#g)"/></svg></div></body></html>`;
const pngs = {};
for (const [file, size, pad] of [["apple-icon.png", 180, 28], ["icon-32.png", 32, 3], ["icon-16.png", 16, 1], ["icon-192.png", 192, 30], ["icon-512.png", 512, 80]]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(mark(size, pad));
  const buf = await page.screenshot({ type: "png", omitBackground: true });
  pngs[file] = buf;
}
await browser.close();

fs.writeFileSync("app/apple-icon.png", pngs["apple-icon.png"]);
fs.writeFileSync("public/icon-192.png", pngs["icon-192.png"]);
fs.writeFileSync("public/icon-512.png", pngs["icon-512.png"]);

// favicon.ico containing 16px and 32px PNGs
const entries = [[16, pngs["icon-16.png"]], [32, pngs["icon-32.png"]]];
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(entries.length, 4);
let offset = 6 + 16 * entries.length;
const dir = [];
for (const [size, data] of entries) {
  const e = Buffer.alloc(16);
  e.writeUInt8(size, 0); e.writeUInt8(size, 1); e.writeUInt8(0, 2); e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(data.length, 8); e.writeUInt32LE(offset, 12);
  offset += data.length; dir.push(e);
}
fs.writeFileSync("app/favicon.ico", Buffer.concat([header, ...dir, ...entries.map(([, d]) => d)]));
console.log(`Generated ${images.length} placeholders + favicons`);
