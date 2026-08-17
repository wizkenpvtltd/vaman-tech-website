/**
 * Crops the transparent Vaman Tech logo PNG into web assets.
 *
 * The supplied logo is a 500x500 RGBA image containing the pin/globe mark above
 * the "VAMAN TECH / MAPPING INNOVATION" wordmark. The wordmark is dark navy and
 * disappears against a dark navbar, so the site uses the mark on its own beside
 * live HTML text. This produces that mark as a tightly cropped PNG, plus a
 * margin-trimmed copy of the full lockup.
 *
 * Pure Node (zlib only) — no image libraries required.
 *
 *   node scripts/crop-logo.js
 */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const PNG_SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

/* ---------- CRC32 (PNG chunk checksums) ---------- */
const CRC_TABLE = (() => {
    const t = new Int32Array(256);
    for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
        t[n] = c;
    }
    return t;
})();

function crc32(buf) {
    let c = -1;
    for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ -1) >>> 0;
}

/* ---------- Decode: 8-bit RGBA only ---------- */
function decode(file) {
    const b = fs.readFileSync(file);
    if (!b.slice(0, 8).equals(PNG_SIG)) throw new Error(file + ': not a PNG');

    const width = b.readUInt32BE(16);
    const height = b.readUInt32BE(20);
    const bitDepth = b[24];
    const colorType = b[25];
    const interlace = b[28];

    if (bitDepth !== 8 || colorType !== 6) {
        throw new Error(`${file}: need 8-bit RGBA (got depth ${bitDepth}, colorType ${colorType})`);
    }
    if (interlace !== 0) throw new Error(file + ': interlaced PNG not supported');

    const idat = [];
    let off = 8;
    while (off < b.length - 8) {
        const len = b.readUInt32BE(off);
        const type = b.toString('ascii', off + 4, off + 8);
        if (type === 'IDAT') idat.push(b.slice(off + 8, off + 8 + len));
        if (type === 'IEND') break;
        off += 12 + len;
    }

    const raw = zlib.inflateSync(Buffer.concat(idat));
    const bpp = 4;
    const stride = width * bpp;
    const px = Buffer.alloc(height * stride);

    // Reverse the per-scanline filters.
    for (let y = 0; y < height; y++) {
        const filter = raw[y * (stride + 1)];
        const line = raw.slice(y * (stride + 1) + 1, (y + 1) * (stride + 1));
        const out = px.slice(y * stride, (y + 1) * stride);
        const prev = y > 0 ? px.slice((y - 1) * stride, y * stride) : Buffer.alloc(stride);

        for (let i = 0; i < stride; i++) {
            const a = i >= bpp ? out[i - bpp] : 0;
            const bUp = prev[i];
            const c = i >= bpp ? prev[i - bpp] : 0;
            let v = line[i];
            switch (filter) {
                case 0: break;
                case 1: v += a; break;
                case 2: v += bUp; break;
                case 3: v += (a + bUp) >> 1; break;
                case 4: {
                    const p = a + bUp - c;
                    const pa = Math.abs(p - a), pb = Math.abs(p - bUp), pc = Math.abs(p - c);
                    v += (pa <= pb && pa <= pc) ? a : (pb <= pc ? bUp : c);
                    break;
                }
                default: throw new Error('bad filter type ' + filter);
            }
            out[i] = v & 0xFF;
        }
    }
    return { width, height, px };
}

/* ---------- Encode ---------- */
function chunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length);
    const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(td));
    return Buffer.concat([len, td, crc]);
}

function encode(width, height, px) {
    const stride = width * 4;
    const raw = Buffer.alloc(height * (stride + 1));
    for (let y = 0; y < height; y++) {
        raw[y * (stride + 1)] = 0; // filter: None
        px.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
    }
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(width, 0);
    ihdr.writeUInt32BE(height, 4);
    ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;

    return Buffer.concat([
        PNG_SIG,
        chunk('IHDR', ihdr),
        chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
        chunk('IEND', Buffer.alloc(0))
    ]);
}

function crop(img, x0, y0, x1, y1) {
    const w = x1 - x0 + 1, h = y1 - y0 + 1;
    const out = Buffer.alloc(w * h * 4);
    for (let y = 0; y < h; y++) {
        img.px.copy(out, y * w * 4,
            ((y0 + y) * img.width + x0) * 4,
            ((y0 + y) * img.width + x1 + 1) * 4);
    }
    return { width: w, height: h, px: out };
}

/** Rows that contain at least one pixel above the alpha threshold. */
function opaqueRows(img, threshold) {
    const rows = [];
    for (let y = 0; y < img.height; y++) {
        for (let x = 0; x < img.width; x++) {
            if (img.px[(y * img.width + x) * 4 + 3] > threshold) { rows.push(y); break; }
        }
    }
    return rows;
}

function columnBounds(img, yFrom, yTo, threshold) {
    let min = img.width, max = -1;
    for (let y = yFrom; y <= yTo; y++) {
        for (let x = 0; x < img.width; x++) {
            if (img.px[(y * img.width + x) * 4 + 3] > threshold) {
                if (x < min) min = x;
                if (x > max) max = x;
            }
        }
    }
    return [min, max];
}

/** Split opaque rows into contiguous bands, ignoring gaps smaller than minGap. */
function bands(rows, minGap) {
    const out = [];
    let start = rows[0], prev = rows[0];
    for (const r of rows.slice(1)) {
        if (r - prev > minGap) { out.push([start, prev]); start = r; }
        prev = r;
    }
    out.push([start, prev]);
    return out;
}

/* ---------- Run ---------- */
const ALPHA = 16;
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'assets', 'logo');
fs.mkdirSync(outDir, { recursive: true });

[
    { src: 'reference-materials/VamanTech Logo.png', mark: 'logo-mark.png',    full: 'logo-full.png' },
    { src: 'reference-materials/VamanTech LogoBW.png', mark: 'logo-mark-bw.png', full: 'logo-full-bw.png' }
].forEach(job => {
    const img = decode(path.join(root, job.src));
    const rows = opaqueRows(img, ALPHA);
    if (!rows.length) throw new Error(job.src + ': image is fully transparent');

    const groups = bands(rows, 8);
    console.log(`\n${job.src}  (${img.width}x${img.height})`);
    console.log('  opaque row bands:', groups.map(g => g[0] + '-' + g[1]).join(', '));

    // First band is the pin/globe mark; the rest is the wordmark.
    const [my0, my1] = groups[0];
    const [mx0, mx1] = columnBounds(img, my0, my1, ALPHA);
    const markImg = crop(img, mx0, my0, mx1, my1);
    fs.writeFileSync(path.join(outDir, job.mark), encode(markImg.width, markImg.height, markImg.px));
    console.log(`  ${job.mark}: ${markImg.width}x${markImg.height} (from x${mx0}-${mx1}, y${my0}-${my1})`);

    // Full lockup, margins trimmed.
    const fy0 = groups[0][0], fy1 = groups[groups.length - 1][1];
    const [fx0, fx1] = columnBounds(img, fy0, fy1, ALPHA);
    const fullImg = crop(img, fx0, fy0, fx1, fy1);
    fs.writeFileSync(path.join(outDir, job.full), encode(fullImg.width, fullImg.height, fullImg.px));
    console.log(`  ${job.full}: ${fullImg.width}x${fullImg.height}`);
});

console.log('\nWrote to ' + outDir);
