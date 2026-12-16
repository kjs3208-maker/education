const sharp = require("sharp");

const W = 2000, H = 1125;

// deterministic PRNG
function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fiducial(cx, cy, color, opacity, scale = 1) {
  const r = 22 * scale, arm = 38 * scale;
  return `
    <g stroke="${color}" stroke-width="${2 * scale}" fill="none" opacity="${opacity}">
      <circle cx="${cx}" cy="${cy}" r="${r}" />
      <line x1="${cx - arm}" y1="${cy}" x2="${cx + arm}" y2="${cy}" />
      <line x1="${cx}" y1="${cy - arm}" x2="${cx}" y2="${cy + arm}" />
    </g>`;
}

function gridLines(color, minorOp, majorOp, cell = 40) {
  let s = "";
  for (let x = 0; x <= W; x += cell) {
    const major = (x / cell) % 5 === 0;
    s += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${color}" stroke-width="${major ? 1.4 : 0.7}" opacity="${major ? majorOp : minorOp}" />`;
  }
  for (let y = 0; y <= H; y += cell) {
    const major = (y / cell) % 5 === 0;
    s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${color}" stroke-width="${major ? 1.4 : 0.7}" opacity="${major ? majorOp : minorOp}" />`;
  }
  return s;
}

async function buildDark() {
  const rand = mulberry32(7);
  const grid = gridLines("#5FD3F3", 0.09, 0.18);
  const fids = [
    fiducial(70, 70, "#5FD3F3", 0.6),
    fiducial(W - 70, 70, "#5FD3F3", 0.6),
    fiducial(70, H - 70, "#5FD3F3", 0.6),
    fiducial(W - 70, H - 70, "#5FD3F3", 0.6),
  ].join("");

  // faint scanline-style horizontal accent bands
  let bands = "";
  for (let i = 0; i < 3; i++) {
    const y = 180 + rand() * (H - 360);
    bands += `<rect x="0" y="${y}" width="${W}" height="1.5" fill="#5FD3F3" opacity="0.08" />`;
  }

  const svg = `
  <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#15181C"/>
        <stop offset="55%" stop-color="#1B1F26"/>
        <stop offset="100%" stop-color="#101317"/>
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#bgGrad)"/>
    ${grid}
    ${bands}
    ${fids}
  </svg>`;

  await sharp(Buffer.from(svg)).png().toFile(__dirname + "/bg_blueprint_dark.png");
}

async function buildLight() {
  const grid = gridLines("#1A2B3C", 0.06, 0.14);
  const fids = [
    fiducial(70, 70, "#1A2B3C", 0.35),
    fiducial(W - 70, 70, "#1A2B3C", 0.35),
    fiducial(70, H - 70, "#1A2B3C", 0.35),
    fiducial(W - 70, H - 70, "#1A2B3C", 0.35),
  ].join("");

  const svg = `
  <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${W}" height="${H}" fill="#F7F5EF"/>
    ${grid}
    ${fids}
  </svg>`;

  await sharp(Buffer.from(svg)).png().toFile(__dirname + "/bg_blueprint_light.png");
}

(async () => {
  await buildDark();
  await buildLight();
  console.log("backgrounds v2 done");
})();
