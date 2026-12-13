// Gera os ícones PNG do PWA (192, 512, maskable 512, apple-touch 180)
// apenas com a stdlib do Node (zlib + CRC32 manual). Rode: node scripts/gerar-icones.mjs
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'icons');
fs.mkdirSync(dir, { recursive: true });

// ---- PNG encoder (RGBA, filtro 0) ----
const crcTable = [];
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  crcTable[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(tipo, dados) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(dados.length, 0);
  const tipoBuf = Buffer.from(tipo, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([tipoBuf, dados])), 0);
  return Buffer.concat([len, tipoBuf, dados, crc]);
}
function png(rgba, w, h) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  }
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

// ---- desenho: H branco + cruz coral sobre verde HU, em coordenadas 0..1 ----
const TEAL = [14, 107, 92], TEAL_ESC = [9, 78, 67];
const BRANCO = [255, 255, 255], CORAL = [228, 87, 46], AMBAR = [245, 197, 66];
function dentro(x, y, x0, y0, x1, y1) { return x >= x0 && x <= x1 && y >= y0 && y <= y1; }
function pixel(u, v) {
  const t = (u + v) / 2;
  let r = Math.round(TEAL[0] + (TEAL_ESC[0] - TEAL[0]) * t);
  let g = Math.round(TEAL[1] + (TEAL_ESC[1] - TEAL[1]) * t);
  let b = Math.round(TEAL[2] + (TEAL_ESC[2] - TEAL[2]) * t);
  // faixa âmbar inferior (ponta do livro)
  if (v > 0.82) { r = AMBAR[0]; g = AMBAR[1]; b = AMBAR[2]; }
  // letra H
  const haste = (dentro(u, v, 0.27, 0.22, 0.395, 0.75) || dentro(u, v, 0.605, 0.22, 0.73, 0.75));
  const travessa = dentro(u, v, 0.27, 0.45, 0.73, 0.545);
  if (haste || travessa) { r = BRANCO[0]; g = BRANCO[1]; b = BRANCO[2]; }
  // cruz médica sobre a travessa
  const cruzV = dentro(u, v, 0.462, 0.36, 0.538, 0.635);
  const cruzH = dentro(u, v, 0.385, 0.46, 0.615, 0.54);
  if (cruzV || cruzH) { r = CORAL[0]; g = CORAL[1]; b = CORAL[2]; }
  return [r, g, b, 255];
}
function renderizar(tamanho, nome) {
  const rgba = Buffer.alloc(tamanho * tamanho * 4);
  for (let y = 0; y < tamanho; y++) {
    for (let x = 0; x < tamanho; x++) {
      const i = (y * tamanho + x) * 4;
      const [r, g, b, a] = pixel((x + 0.5) / tamanho, (y + 0.5) / tamanho);
      rgba[i] = r; rgba[i + 1] = g; rgba[i + 2] = b; rgba[i + 3] = a;
    }
  }
  const destino = path.join(dir, nome);
  fs.writeFileSync(destino, png(rgba, tamanho, tamanho));
  console.log(nome, `${tamanho}x${tamanho}`, `${fs.statSync(destino).size} bytes`);
}
renderizar(192, 'icon-192.png');
renderizar(512, 'icon-512.png');
renderizar(512, 'icon-maskable-512.png');
renderizar(180, 'apple-touch-icon.png');
