const sharp = require("sharp");
const INK = "#1A2B3C";

const gasSvg = `
<svg width="160" height="160" xmlns="http://www.w3.org/2000/svg">
  <g stroke="${INK}" stroke-width="4" fill="none">
    <line x1="48" y1="80" x2="112" y2="80"/>
    <circle cx="40" cy="80" r="16" fill="${INK}"/>
    <circle cx="120" cy="80" r="16" fill="${INK}"/>
  </g>
  <g stroke="${INK}" stroke-width="2.5" fill="none" opacity="0.5">
    <circle cx="40" cy="80" r="26"/>
    <circle cx="120" cy="80" r="26"/>
  </g>
</svg>`;

const vaporSvg = `
<svg width="160" height="160" xmlns="http://www.w3.org/2000/svg">
  <path d="M 80 28 C 80 28 42 78 42 108 C 42 131 59 148 80 148 C 101 148 118 131 118 108 C 118 78 80 28 80 28 Z"
    fill="none" stroke="${INK}" stroke-width="4"/>
  <circle cx="68" cy="105" r="8" fill="${INK}" opacity="0.85"/>
  <circle cx="92" cy="118" r="6" fill="${INK}" opacity="0.6"/>
  <line x1="74" y1="105" x2="86" y2="115" stroke="${INK}" stroke-width="2" opacity="0.7"/>
</svg>`;

Promise.all([
  sharp(Buffer.from(gasSvg)).png().toFile(__dirname + "/glyph_gas.png"),
  sharp(Buffer.from(vaporSvg)).png().toFile(__dirname + "/glyph_vapor.png"),
]).then(() => console.log("glyphs done"));
