import fs from "node:fs/promises";
import sharp from "sharp";

// Reproduce with: node scripts/assets/build-zero-artwork.mjs
// LayerZero symbol: official navigation artwork from https://layerzero.network/zero
// Network/product names below are typeset labels, not recreated brand wordmarks.
const symbol = await fs.readFile(new URL("../../src/assets/logos/layerzero-symbol.svg", import.meta.url));
const ruby = await fs.readFile(new URL("../../src/assets/logo.svg", import.meta.url));
const embed = (buffer) => `data:image/svg+xml;base64,${buffer.toString("base64")}`;

const logo = `<svg xmlns="http://www.w3.org/2000/svg" width="228" height="64" viewBox="0 0 228 64">
  <image href="${embed(symbol)}" x="0" y="4" width="32" height="56"/>
  <text x="52" y="51" font-family="DejaVu Sans, sans-serif" font-size="52" font-weight="700" fill="#fff">Zero</text>
</svg>`;
await sharp(Buffer.from(logo)).png().toFile(new URL("../../src/assets/logos/zero.png", import.meta.url).pathname);

const cover = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
  <defs>
    <linearGradient id="background" x2="1" y2="1"><stop stop-color="#10121f"/><stop offset="1" stop-color="#080a12"/></linearGradient>
    <radialGradient id="glow"><stop stop-color="#b32c3c" stop-opacity=".35"/><stop offset="1" stop-color="#b32c3c" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#background)"/>
  <circle cx="1400" cy="450" r="650" fill="url(#glow)"/>
  <path d="M80 200H1520M80 748H1520" stroke="#343647"/>
  <image href="${embed(ruby)}" x="100" y="104" width="316" height="60"/>
  <g font-family="DejaVu Sans, sans-serif" fill="#fff">
    <text x="100" y="300" font-size="24" letter-spacing="6" fill="#f06b78">FROM TESTNET TO GENESIS</text>
    <text x="94" y="440" font-size="108" font-weight="700">Zero + ATLAS</text>
    <text x="100" y="535" font-size="46">Infrastructure for global markets.</text>
    <text x="100" y="640" font-size="25" fill="#b9bbc9">Genesis operations · Security · Tooling</text>
    <text x="100" y="810" font-size="22" fill="#b9bbc9">RUBY NODES  /  MAINNET LAUNCH</text>
  </g>
  <image href="${embed(symbol)}" x="1360" y="290" width="110" height="192" opacity=".8"/>
  <g fill="none" stroke="#f06b78" stroke-width="2" opacity=".45">
    <path d="M1220 570H1490V690H1220ZM1240 550H1510V670M1260 530H1530V650"/>
  </g>
</svg>`;
await sharp(Buffer.from(cover)).png().toFile(new URL("../../public/Zero_Atlas_Ruby.png", import.meta.url).pathname);
