#!/usr/bin/env node
/**
 * Handcut unified 1280x640 Open Graph / Social Preview generator.
 * Deterministic, cross-platform (Linux, macOS, Windows, CI) via @resvg/resvg-js + bundled Geist and Noto Sans JP TTFs.
 *
 * Usage:
 *   handcut-social --config social.json --out ../docs/social-preview.png
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, extname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const fontsDir = resolve(__dirname, "../assets/fonts");

const args = process.argv.slice(2);
const arg = (flag) => {
  const i = args.indexOf(flag);
  return i >= 0 ? args[i + 1] : undefined;
};

const configPath = arg("--config");
const outArg = arg("--out");
if (!configPath || !outArg) {
  console.error("Usage: handcut-social --config <social.json> --out <output.png>");
  process.exit(2);
}

const absConfig = resolve(configPath);
const baseDir = dirname(absConfig);
const cfg = JSON.parse(readFileSync(absConfig, "utf8"));
const absOut = resolve(outArg);

const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function toDataUri(relPath) {
  const full = resolve(baseDir, relPath);
  const buf = readFileSync(full);
  const ext = extname(full).toLowerCase();
  const mime =
    ext === ".svg"
      ? "image/svg+xml"
      : ext === ".jpg" || ext === ".jpeg"
        ? "image/jpeg"
        : ext === ".webp"
          ? "image/webp"
          : "image/png";
  return `data:${mime};base64,${buf.toString("base64")}`;
}

function wrapLines(text, maxChars) {
  const words = String(text || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = "";
  for (const w of words) {
    if (!cur) cur = w;
    else if (cur.length + 1 + w.length <= maxChars) cur += " " + w;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function crosshairs(points) {
  return points
    .map(
      ([x, y]) =>
        `<path d="M${x - 7} ${y}H${x + 7}M${x} ${y - 7}V${y + 7}" stroke="#8b8d96" stroke-width="1.25"/>`,
    )
    .join("");
}

function renderProductSvg(c) {
  const accent = c.accent || "#e3243d";
  const accentSoft = c.accentSoft || accent;
  const kicker = esc(c.kicker || `HANDCUT  /  ${(c.name || "").toUpperCase()}`);
  const name = esc(c.name || "");
  const subtitle = esc(c.subtitle || "");
  const h1 = esc(c.headlineTop || "");
  const h2 = esc(c.headlineAccent || "");
  const descLines = wrapLines(c.description || "", 44).slice(0, 3);
  const platforms = (c.platforms || ["Windows", "WSL", "macOS", "Linux"]).map(esc).join("  ·  ");
  const footer = esc(c.footer || `handcut-sh.github.io/${c.slug || ""}`);

  const iconUri = c.icon ? toDataUri(c.icon) : null;
  const shotUri = c.screenshot ? toDataUri(c.screenshot) : null;

  // Frame: outer box [40, 36] -> [1240, 604] (1200x568), split at x=548
  const splitX = 548;
  const shotX = 576;
  const shotY = 66;
  const shotW = 636;
  const shotH = 508;

  const descSvg = descLines
    .map(
      (line, idx) =>
        `<text x="80" y="${374 + idx * 28}" fill="#a0a1a8" font-family="Geist" font-size="19" font-weight="400">${esc(line)}</text>`,
    )
    .join("\n  ");

  // Rough title width estimate for subtitle placement (optional kanji / badge)
  const nameX = iconUri ? 148 : 80;
  const subX = nameX + name.length * 27 + 16;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="640" viewBox="0 0 1280 640">
  <defs>
    <radialGradient id="glow" cx="72%" cy="48%" r="55%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse">
      <rect x="0" y="0" width="2" height="2" fill="${accent}" fill-opacity="0.34"/>
    </pattern>
    <clipPath id="shotClip">
      <rect x="${shotX}" y="${shotY}" width="${shotW}" height="${shotH}" rx="10"/>
    </clipPath>
  </defs>

  <rect width="1280" height="640" fill="#111214"/>
  <rect width="1280" height="640" fill="url(#glow)"/>

  <!-- Handcut architectural ruled frame -->
  <rect x="40" y="36" width="1200" height="568" fill="none" stroke="#25272b" stroke-width="1.25"/>
  <line x1="${splitX}" y1="36" x2="${splitX}" y2="604" stroke="#25272b" stroke-width="1.25"/>
  <line x1="40" y1="88" x2="${splitX}" y2="88" stroke="#25272b" stroke-width="1.25"/>
  <line x1="40" y1="552" x2="${splitX}" y2="552" stroke="#25272b" stroke-width="1.25"/>

  <!-- Left top kicker -->
  <rect x="80" y="57" width="8" height="8" fill="${accent}"/>
  <text x="98" y="66" fill="#8b8d96" font-family="Geist Mono" font-size="12" font-weight="500" letter-spacing="1.6">${kicker}</text>

  <!-- Product identity -->
  ${iconUri ? `<image href="${iconUri}" x="80" y="122" width="54" height="54" preserveAspectRatio="xMidYMid meet"/>` : ""}
  <text x="${nameX}" y="164" fill="#f3f3ef" font-family="Geist" font-size="44" font-weight="700" letter-spacing="-1.2">${name}</text>
  ${subtitle ? `<text x="${subX}" y="162" fill="#8b8d96" font-family="Geist" font-size="24" font-weight="400">${subtitle}</text>` : ""}

  <!-- Headline -->
  <text x="80" y="254" fill="#f3f3ef" font-family="Geist" font-size="38" font-weight="700" letter-spacing="-1.1">${h1}</text>
  <text x="80" y="302" fill="${accentSoft}" font-family="Geist" font-size="38" font-weight="700" letter-spacing="-1.1">${h2}</text>

  <!-- Description -->
  ${descSvg}

  <!-- Platforms -->
  <text x="80" y="492" fill="${accentSoft}" font-family="Geist Mono" font-size="14" font-weight="500" letter-spacing="0.8">${platforms}</text>

  <!-- Footer -->
  <text x="80" y="582" fill="#8b8d96" font-family="Geist Mono" font-size="13" font-weight="500" letter-spacing="0.6">${footer}</text>

  <!-- Right column: dither shadow + framed screenshot -->
  <rect x="${shotX + 12}" y="${shotY + 12}" width="${shotW}" height="${shotH}" rx="10" fill="url(#dots)"/>
  <rect x="${shotX}" y="${shotY}" width="${shotW}" height="${shotH}" rx="10" fill="#16171a"/>
  ${shotUri ? `<image href="${shotUri}" x="${shotX}" y="${shotY}" width="${shotW}" height="${shotH}" clip-path="url(#shotClip)" preserveAspectRatio="xMinYMin slice"/>` : ""}
  <rect x="${shotX}" y="${shotY}" width="${shotW}" height="${shotH}" rx="10" fill="none" stroke="#34363c" stroke-width="1.25"/>

  <!-- Crosshair registration marks -->
  ${crosshairs([
    [40, 36], [splitX, 36], [1240, 36],
    [40, 88], [splitX, 88],
    [40, 552], [splitX, 552],
    [40, 604], [splitX, 604], [1240, 604],
  ])}
</svg>`;
}

function renderPortalSvg(c) {
  const kicker = esc(c.kicker || "HANDCUT  /  OPEN-SOURCE NATIVE SOFTWARE");
  const h1 = esc(c.headlineTop || "Fast, native");
  const h2 = esc(c.headlineAccent || "tools.");
  const descLines = wrapLines(
    c.description ||
      "Small, GPU-accelerated desktop apps without Electron—for Windows, WSL, macOS and Linux.",
    46,
  ).slice(0, 3);
  const footer = esc(c.footer || "handcut-sh.github.io  ·  github.com/handcut-sh");
  const products = c.products || [
    { name: "SHINKU", accent: "#d91c36" },
    { name: "TENON", accent: "#14877a" },
  ];
  const iconUri = c.icon ? toDataUri(c.icon) : null;
  const splitX = 760;

  const descSvg = descLines
    .map(
      (line, idx) =>
        `<text x="84" y="${358 + idx * 30}" fill="#a0a1a8" font-family="Geist" font-size="21" font-weight="400">${esc(line)}</text>`,
    )
    .join("\n  ");

  let px = 84;
  const chipsSvg = products
    .map((p) => {
      const label = esc(p.name.toUpperCase());
      const out = `<rect x="${px}" y="476" width="10" height="10" fill="${p.accent}"/><text x="${px + 20}" y="486" fill="#f3f3ef" font-family="Geist Mono" font-size="14" font-weight="500" letter-spacing="1.4">${label}</text>`;
      px += label.length * 10 + 54;
      return out;
    })
    .join("\n  ");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="640" viewBox="0 0 1280 640">
  <defs>
    <pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse">
      <rect x="0" y="0" width="2" height="2" fill="#686b75" fill-opacity="0.22"/>
    </pattern>
  </defs>

  <rect width="1280" height="640" fill="#111214"/>
  <rect x="${splitX}" y="36" width="${1240 - splitX}" height="568" fill="url(#dots)"/>

  <rect x="40" y="36" width="1200" height="568" fill="none" stroke="#25272b" stroke-width="1.25"/>
  <line x1="${splitX}" y1="36" x2="${splitX}" y2="604" stroke="#25272b" stroke-width="1.25"/>
  <line x1="40" y1="88" x2="${splitX}" y2="88" stroke="#25272b" stroke-width="1.25"/>
  <line x1="40" y1="552" x2="${splitX}" y2="552" stroke="#25272b" stroke-width="1.25"/>

  <rect x="84" y="57" width="8" height="8" fill="#f3f3ef"/>
  <text x="102" y="66" fill="#8b8d96" font-family="Geist Mono" font-size="12" font-weight="500" letter-spacing="1.6">${kicker}</text>

  <text x="80" y="218" fill="#f3f3ef" font-family="Geist" font-size="78" font-weight="700" letter-spacing="-2.4">${h1}</text>
  <text x="80" y="298" fill="#f3f3ef" font-family="Geist" font-size="78" font-weight="700" letter-spacing="-2.4">${h2}</text>

  ${descSvg}
  ${chipsSvg}

  <text x="84" y="582" fill="#8b8d96" font-family="Geist Mono" font-size="13" font-weight="500" letter-spacing="0.6">${footer}</text>

  ${iconUri ? `<image href="${iconUri}" x="848" y="168" width="304" height="304" preserveAspectRatio="xMidYMid meet"/>` : ""}

  ${crosshairs([
    [40, 36], [splitX, 36], [1240, 36],
    [40, 88], [splitX, 88],
    [40, 552], [splitX, 552],
    [40, 604], [splitX, 604], [1240, 604],
  ])}
</svg>`;
}

const svg = cfg.mode === "portal" ? renderPortalSvg(cfg) : renderProductSvg(cfg);

const resvg = new Resvg(svg, {
  fitTo: { mode: "width", value: 1280 },
  font: {
    fontFiles: [
      resolve(fontsDir, "Geist-Regular.ttf"),
      resolve(fontsDir, "Geist-SemiBold.ttf"),
      resolve(fontsDir, "Geist-Bold.ttf"),
      resolve(fontsDir, "GeistMono-Medium.ttf"),
      // Fallback for Japanese text; a subset that covers JIS X 0208.
      resolve(fontsDir, "NotoSansJP-Regular.ttf"),
    ],
    // System fonts differ between machines, and CI runners have none for Japanese.
    loadSystemFonts: false,
    defaultFontFamily: "Geist",
  },
});

const pngData = resvg.render().asPng();
mkdirSync(dirname(absOut), { recursive: true });
writeFileSync(absOut, pngData);
console.log(`Generated ${absOut} (${pngData.length} bytes, 1280x640)`);
