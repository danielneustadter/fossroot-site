/**
 * Generates the raster favicon set and the OG card into public/.
 * Everything derives from the same shield mark that ships in favicon.svg.
 *
 *   node scripts/build-assets.mjs
 */
import sharp from "sharp";
import { writeFile } from "node:fs/promises";

const PAPER = "#fbfaf7";
const INK = "#1a1d21";
const VERIFY = "#1a7f37";

const shield = (stroke, check, opts = {}) => `
  <path d="M32 4 L56 12 V30 C56 45 46 55 32 60 C18 55 8 45 8 30 V12 Z"
        fill="${opts.fill ?? "none"}" stroke="${stroke}" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M20 32 L28 40 L44 24" fill="none" stroke="${check}" stroke-width="6"
        stroke-linecap="round" stroke-linejoin="round"/>`;

/** Mark on opaque paper — used for touch/app icons. */
const iconSvg = (size) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="${PAPER}"/>
  ${shield(INK, VERIFY)}
</svg>`;

/** Transparent mark — used for the classic favicon PNGs / ICO. */
const markSvg = (size) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  ${shield(INK, VERIFY)}
</svg>`;

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPER}"/>
  <g transform="translate(96,96) scale(1.375)">${shield(INK, VERIFY)}</g>
  <text x="96" y="310" font-family="Public Sans, Helvetica, Arial, sans-serif"
        font-size="86" font-weight="700" fill="${INK}" letter-spacing="-1.5">Fossroot</text>
  <text x="96" y="380" font-family="Public Sans, Helvetica, Arial, sans-serif"
        font-size="34" fill="#4c4f52">The open-source replacement for DISA InstallRoot.</text>
  <text x="96" y="430" font-family="Public Sans, Helvetica, Arial, sans-serif"
        font-size="34" fill="#4c4f52">Verified against DoD roots pinned in public code.</text>
  <text x="96" y="540" font-family="ui-monospace, Menlo, monospace"
        font-size="26" fill="${VERIFY}">✓ Windows · macOS · Linux — fossroot.com</text>
</svg>`;

const png = (svg, size) =>
  sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();

/** Minimal PNG-in-ICO wrapper (single 32px image). */
function icoFromPng(buf) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // count
  const dir = Buffer.alloc(16);
  dir.writeUInt8(32, 0); // width
  dir.writeUInt8(32, 1); // height
  dir.writeUInt16LE(1, 4); // planes
  dir.writeUInt16LE(32, 6); // bpp
  dir.writeUInt32LE(buf.length, 8);
  dir.writeUInt32LE(22, 12); // offset
  return Buffer.concat([header, dir, buf]);
}

const [png32, png16, png180, png192, png512, og] = await Promise.all([
  png(markSvg(32), 32),
  png(markSvg(16), 16),
  png(iconSvg(180), 180),
  png(iconSvg(192), 192),
  png(iconSvg(512), 512),
  sharp(Buffer.from(ogSvg)).png({ quality: 90 }).toBuffer(),
]);

await Promise.all([
  writeFile("public/favicon-32.png", png32),
  writeFile("public/favicon-16.png", png16),
  writeFile("public/apple-touch-icon.png", png180),
  writeFile("public/icon-192.png", png192),
  writeFile("public/icon-512.png", png512),
  writeFile("public/favicon.ico", icoFromPng(png32)),
  writeFile("public/og.png", og),
]);

console.log("assets written to public/");
