import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

// Reproduce with: node scripts/assets/build-flop-artwork.mjs
// Original conceptual artwork; FLOP is typeset, not a recreated brand mark.
const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const publicDir = path.join(root, "public");
const color = {
  bg: "#060815",
  container: "#10121F",
  raised: "#1C1E2C",
  border: "#353B52",
  ruby: "#B32C3C",
  rubyText: "#F06B78",
  text: "#FFFFFF",
  muted: "#A3A6BE",
};
const font = "DejaVu Sans, sans-serif";
const logo = await fs.readFile(path.join(root, "src/assets/logo.svg"));
const logoData = `data:image/svg+xml;base64,${logo.toString("base64")}`;

function diamond(cx, cy, width, height) {
  return `${cx},${cy - height / 2} ${cx + width / 2},${cy} ${cx},${cy + height / 2} ${cx - width / 2},${cy}`;
}

function plate(cx, cy, width, height, depth, topFill, opacity = 1) {
  const left = cx - width / 2;
  const right = cx + width / 2;
  const bottom = cy + height / 2;
  return `<g opacity="${opacity}" stroke-linejoin="round">
    <polygon points="${left},${cy} ${cx},${bottom} ${cx},${bottom + depth} ${left},${cy + depth}" fill="${color.ruby}" stroke="${color.rubyText}" stroke-width="2"/>
    <polygon points="${cx},${bottom} ${right},${cy} ${right},${cy + depth} ${cx},${bottom + depth}" fill="${color.raised}" stroke="${color.rubyText}" stroke-width="2"/>
    <polygon points="${diamond(cx, cy, width, height)}" fill="${topFill}" stroke="${color.rubyText}" stroke-width="2.5"/>
  </g>`;
}

function operatorNode(x, y, scale = 1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <circle r="65" fill="${color.bg}" stroke="${color.border}" stroke-width="2"/>
    <circle r="49" fill="${color.container}" stroke="${color.border}" stroke-width="2"/>
    <g fill="${color.raised}" stroke="${color.muted}" stroke-width="2">
      <rect x="-25" y="-25" width="50" height="20" rx="5"/>
      <rect x="-25" y="5" width="50" height="20" rx="5"/>
    </g>
    <g fill="${color.rubyText}"><circle cx="-13" cy="-15" r="3"/><circle cx="-13" cy="15" r="3"/></g>
    <g stroke="${color.muted}" stroke-width="2" stroke-linecap="round"><path d="M-1 -15H14"/><path d="M-1 15H14"/></g>
  </g>`;
}

const heroSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900" role="img" aria-labelledby="hero-title hero-description">
  <title id="hero-title">FLOP: Community infrastructure</title>
  <desc id="hero-description">Ruby Nodes artwork showing layered database snapshots connected to a network of operator nodes. A conceptual illustration.</desc>
  <defs>
    <radialGradient id="ruby-glow"><stop offset="0" stop-color="${color.ruby}" stop-opacity=".24"/><stop offset=".58" stop-color="${color.ruby}" stop-opacity=".08"/><stop offset="1" stop-color="${color.ruby}" stop-opacity="0"/></radialGradient>
    <linearGradient id="top-plate" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${color.ruby}"/><stop offset="1" stop-color="${color.container}"/></linearGradient>
    <linearGradient id="connection" x1="0" y1="0" x2="1" y2="0"><stop stop-color="${color.border}"/><stop offset=".5" stop-color="${color.rubyText}" stop-opacity=".8"/><stop offset="1" stop-color="${color.border}"/></linearGradient>
    <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0V64" fill="none" stroke="${color.border}" stroke-opacity=".16"/></pattern>
  </defs>
  <rect width="1600" height="900" fill="${color.bg}"/>
  <rect x="735" width="865" height="900" fill="url(#grid)"/>
  <ellipse cx="1130" cy="445" rx="580" ry="460" fill="url(#ruby-glow)"/>
  <g fill="none" stroke="${color.border}" stroke-width="2">
    <path d="M824 256L1390 238L1460 654L854 680Z"/>
    <path d="M824 256L1460 654M1390 238L854 680"/>
    <ellipse cx="1128" cy="452" rx="342" ry="237" stroke-dasharray="3 14" stroke-linecap="round"/>
  </g>
  <g fill="none" stroke="url(#connection)" stroke-width="3">
    <path d="M824 256L970 336L1108 380"/><path d="M1390 238L1255 327L1108 380"/>
    <path d="M1460 654L1276 595L1108 531"/><path d="M854 680L972 602L1108 531"/>
  </g>
  <ellipse cx="1108" cy="648" rx="220" ry="36" fill="${color.bg}" opacity=".72"/>
  ${plate(1108, 513, 400, 180, 30, color.container, 0.8)}
  ${plate(1108, 442, 400, 180, 30, color.raised, 0.94)}
  ${plate(1108, 371, 400, 180, 30, "url(#top-plate)")}
  <g fill="none" stroke="${color.rubyText}" stroke-width="2" opacity=".8">
    <polygon points="${diamond(1108, 371, 298, 132)}"/><path d="M1004 371L1108 418L1212 371"/>
  </g>
  <g fill="${color.text}"><circle cx="1108" cy="371" r="9"/><circle cx="1108" cy="507" r="4" opacity=".8"/><circle cx="1108" cy="578" r="4" opacity=".65"/></g>
  ${operatorNode(824, 256, 0.92)}${operatorNode(1390, 238, 0.92)}
  ${operatorNode(1460, 654, 0.92)}${operatorNode(854, 680, 0.92)}
  <g fill="${color.rubyText}"><circle cx="906" cy="301" r="5"/><circle cx="1319" cy="285" r="5"/><circle cx="1361" cy="622" r="5"/><circle cx="916" cy="639" r="5"/></g>
  <image href="${logoData}" x="112" y="198" width="234" height="70" preserveAspectRatio="xMinYMid meet"/>
  <g font-family="${font}">
    <text x="109" y="438" fill="${color.text}" font-size="170" font-weight="700" letter-spacing="-7">FLOP</text>
    <text x="117" y="523" fill="${color.rubyText}" font-size="49" font-weight="500" letter-spacing="-1">Community</text>
    <text x="117" y="585" fill="${color.rubyText}" font-size="49" font-weight="500" letter-spacing="-1">infrastructure</text>
  </g>
  <path d="M118 636H215" stroke="${color.ruby}" stroke-width="5" stroke-linecap="round"/>
</svg>`;

function step({ x = 32, y, width = 576, height = 212, title, lines }) {
  return `<g>
    <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="20" fill="${color.container}" stroke="${color.border}" stroke-width="2"/>
    <path d="M${x + 1} ${y + 28}V${y + height - 28}" stroke="${color.rubyText}" stroke-width="3"/>
    <text x="${x + 32}" y="${y + 55}" font-family="${font}" font-size="34" font-weight="700" fill="${color.text}">${title}</text>
    <text x="${x + 32}" y="${y + 111}" font-family="${font}" font-size="32" fill="${color.muted}">
      ${lines.map((line, index) => `<tspan x="${x + 32}" dy="${index === 0 ? 0 : 44}">${line}</tspan>`).join("")}
    </text>
  </g>`;
}

const diagramSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="1640" viewBox="0 0 640 1640" role="img" aria-labelledby="flow-title flow-description">
  <title id="flow-title">From snapshot to operator</title>
  <desc id="flow-description">Check source RPC health, genesis and finalized block hashes. Stop gracefully and compress the database. Restart the source RPC while retaining the archive. After RPC recovery, publish the archive, checksums and manifests to Cloudflare R2. Operators verify download integrity, restore the database and check synchronization.</desc>
  <defs>
    <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path d="M1 1L8 5L1 9" fill="none" stroke="${color.rubyText}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker>
  </defs>
  <rect width="640" height="1640" rx="24" fill="${color.bg}"/>
  <g font-family="${font}">
    <text x="32" y="62" fill="${color.text}" font-size="38" font-weight="700">From snapshot to operator</text>
    <text x="32" y="111" fill="${color.rubyText}" font-size="32">FLOP testnet workflow</text>
  </g>
  <g fill="none" stroke="${color.rubyText}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M320 368V418" marker-end="url(#arrow)"/>
    <path d="M320 640V684"/><path d="M320 684H292V726" marker-end="url(#arrow)"/>
    <path d="M320 684H608V1018H320"/><path d="M292 948V1018H320"/>
    <path d="M320 1018V1035M320 1088V1100" marker-end="url(#arrow)"/>
    <path d="M320 1330V1390" marker-end="url(#arrow)"/>
  </g>
  <circle cx="320" cy="684" r="7" fill="${color.rubyText}"/><circle cx="320" cy="1018" r="7" fill="${color.rubyText}"/>
  ${step({ y: 156, title: "1 · Check the source", lines: ["Health, genesis and", "finalized block hashes."] })}
  ${step({ y: 428, title: "2 · Create a snapshot", lines: ["Stop gracefully.", "Compress the database."] })}
  ${step({ y: 736, width: 520, title: "3 · Recover source RPC", lines: ["Restart the source RPC.", "Confirm recovery."] })}
  <g transform="translate(608 838)">
    <circle r="24" fill="${color.bg}"/>
    <g fill="${color.raised}" stroke="${color.rubyText}" stroke-width="2" stroke-linejoin="round"><rect x="-17" y="-14" width="34" height="29" rx="3"/><path d="M-19 -18H19V-10H-19Z"/><path d="M-6 0H6" fill="none"/></g>
  </g>
  <text x="32" y="1073" font-family="${font}" font-size="32" fill="${color.rubyText}">Upload after RPC recovery</text>
  ${step({ y: 1118, title: "4 · Publish to R2", lines: ["Upload the archive,", "checksums and manifests."] })}
  ${step({ y: 1408, title: "5 · Restore a node", lines: ["Verify the checksum.", "Restore, then sync."] })}
</svg>`;

function luminance(hex) {
  const rgb = hex
    .slice(1)
    .match(/.{2}/g)
    .map((part) => {
      const channel = Number.parseInt(part, 16) / 255;
      return channel <= 0.04045
        ? channel / 12.92
        : ((channel + 0.055) / 1.055) ** 2.4;
    });
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
}

function contrast(foreground, background) {
  const a = luminance(foreground);
  const b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

for (const [label, foreground, background] of [
  ["Hero title", color.text, color.bg],
  ["Hero subline / diagram label", color.rubyText, color.bg],
  ["Diagram heading", color.text, color.container],
  ["Diagram body", color.muted, color.container],
]) {
  const ratio = contrast(foreground, background);
  if (ratio < 4.5)
    throw new Error(`${label} contrast ${ratio.toFixed(2)}:1 is below 4.5:1`);
  console.log(`${label}: ${ratio.toFixed(2)}:1`);
}

await fs.mkdir(publicDir, { recursive: true });
await Promise.all([
  sharp(Buffer.from(heroSvg))
    .png({ compressionLevel: 9 })
    .toFile(path.join(publicDir, "Flop_Ruby.png")),
  fs.writeFile(path.join(publicDir, "flop-snapshot-pipeline.svg"), diagramSvg),
  sharp(Buffer.from(diagramSvg))
    .png({ compressionLevel: 9 })
    .toFile(path.join(publicDir, "flop-snapshot-pipeline.png")),
]);
console.log("Created FLOP cover and snapshot workflow assets.");
