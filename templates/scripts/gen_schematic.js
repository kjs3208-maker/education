const sharp = require("sharp");

const W = 1100, H = 1100;
const LINE = "#5FD3F3";
const DIM = "#9FE8FA";
const FAINT = "#3A4652";
const AMBER = "#E8A33D";

function leader(x1, y1, x2, y2, x3, label, align = "left") {
  const anchor = align === "left" ? "start" : "end";
  return `
    <path d="M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y2}" stroke="${DIM}" stroke-width="2" fill="none" opacity="0.85"/>
    <circle cx="${x1}" cy="${y1}" r="4" fill="${DIM}"/>
    <text x="${x3 + (align === "left" ? 14 : -14)}" y="${y2 + 6}" font-family="Courier New, monospace" font-size="22" letter-spacing="1"
      fill="${DIM}" text-anchor="${anchor}">${label}</text>`;
}

const svg = `
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="plasma" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${LINE}" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="${LINE}" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- chamber outer wall -->
  <rect x="260" y="160" width="580" height="680" rx="14" fill="none" stroke="${LINE}" stroke-width="3"/>
  <rect x="280" y="180" width="540" height="640" rx="10" fill="none" stroke="${FAINT}" stroke-width="1.5" stroke-dasharray="6 6"/>

  <!-- gas inlet / showerhead -->
  <rect x="340" y="210" width="420" height="36" rx="4" fill="none" stroke="${LINE}" stroke-width="2.5"/>
  ${[0,1,2,3,4,5,6].map(i => {
    const x = 370 + i * 58;
    return `<line x1="${x}" y1="246" x2="${x}" y2="300" stroke="${LINE}" stroke-width="2" opacity="0.8"/>
            <path d="M ${x-6} 294 L ${x} 306 L ${x+6} 294" fill="none" stroke="${LINE}" stroke-width="2"/>`;
  }).join("")}

  <!-- plasma glow -->
  <ellipse cx="550" cy="470" rx="190" ry="110" fill="url(#plasma)"/>

  <!-- wafer -->
  <ellipse cx="550" cy="520" rx="200" ry="22" fill="none" stroke="${LINE}" stroke-width="3.5"/>
  <ellipse cx="550" cy="520" rx="200" ry="22" fill="${LINE}" opacity="0.12"/>

  <!-- chuck / pedestal -->
  <path d="M 440 542 L 660 542 L 620 700 L 480 700 Z" fill="none" stroke="${LINE}" stroke-width="2.5"/>
  <line x1="470" y1="620" x2="630" y2="620" stroke="${FAINT}" stroke-width="1.5" stroke-dasharray="4 5"/>

  <!-- exhaust -->
  <rect x="740" y="760" width="90" height="30" fill="none" stroke="${LINE}" stroke-width="2.5"/>
  <path d="M 830 775 L 880 775" stroke="${LINE}" stroke-width="2.5"/>
  <path d="M 866 765 L 884 775 L 866 785" fill="none" stroke="${LINE}" stroke-width="2.5"/>

  <!-- molecule tags drifting in chamber -->
  <g font-family="Courier New, monospace" font-size="18" fill="${AMBER}" opacity="0.9">
    <circle cx="400" cy="360" r="3" fill="${AMBER}"/><circle cx="412" cy="360" r="3" fill="${AMBER}"/>
    <line x1="403" y1="360" x2="409" y2="360" stroke="${AMBER}" stroke-width="2"/>
    <text x="420" y="366">N₂</text>

    <circle cx="700" cy="350" r="3" fill="${AMBER}"/><circle cx="712" cy="350" r="3" fill="${AMBER}"/>
    <line x1="703" y1="350" x2="709" y2="350" stroke="${AMBER}" stroke-width="2"/>
    <text x="662" y="356" text-anchor="end">SiH₄</text>
  </g>

  <!-- leader-line callouts -->
  ${leader(360, 228, 230, 228, 200, "GAS INLET", "right")}
  ${leader(650, 480, 900, 440, 940, "PLASMA", "left")}
  ${leader(680, 520, 940, 560, 980, "WAFER", "left")}
  ${leader(610, 620, 900, 660, 940, "CHUCK", "left")}
  ${leader(785, 775, 940, 820, 980, "EXHAUST", "left")}
</svg>`;

sharp(Buffer.from(svg)).png().toFile(__dirname + "/schematic_chamber.png").then(() => {
  console.log("schematic done");
});
