#!/usr/bin/env node
/**
 * zip-project.js
 *
 * Bundles this repository into a downloadable project.zip using ONLY
 * Node's standard library (fs, path, zlib) — no archiver, no npm install
 * required. Run with:
 *
 *   node zip-project.js
 *
 * Output: ./project.zip in the current directory.
 */

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = __dirname;
const OUTPUT = path.join(ROOT, "project.zip");

const EXCLUDE_DIRS = new Set(["node_modules", "dist", "dist-ssr", ".git"]);
const EXCLUDE_FILES = new Set(["project.zip", ".DS_Store"]);

// ---------------------------------------------------------------------------
// Minimal CRC-32 implementation (no dependency on zlib.crc32, which is only
// available in very recent Node versions) so this works broadly.
// ---------------------------------------------------------------------------
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

// ---------------------------------------------------------------------------
// Walk the project tree, collecting files to archive.
// ---------------------------------------------------------------------------
function collectFiles(dir, relBase = "") {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") && entry.name !== ".gitignore" && entry.name !== ".eslintrc.cjs") {
      // allow dotfiles we actually want, skip the rest (.git etc.)
      if (!(entry.name === ".gitignore" || entry.name === ".eslintrc.cjs")) continue;
    }
    const abs = path.join(dir, entry.name);
    const rel = path.join(relBase, entry.name);

    if (entry.isDirectory()) {
      if (EXCLUDE_DIRS.has(entry.name)) continue;
      out.push(...collectFiles(abs, rel));
    } else if (entry.isFile()) {
      if (EXCLUDE_FILES.has(entry.name)) continue;
      out.push({ abs, rel: rel.split(path.sep).join("/") });
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// DOS date/time encoding required by the ZIP spec.
// ---------------------------------------------------------------------------
function toDosTime(date) {
  const time =
    (date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >> 1);
  const dosDate =
    ((date.getFullYear() - 1980) << 9) |
    ((date.getMonth() + 1) << 5) |
    date.getDate();
  return { time, dosDate };
}

// ---------------------------------------------------------------------------
// Build the ZIP file (store or deflate) entirely in memory, then write once.
// ---------------------------------------------------------------------------
function buildZip(files) {
  const localChunks = [];
  const centralChunks = [];
  let offset = 0;

  for (const { abs, rel } of files) {
    const data = fs.readFileSync(abs);
    const stat = fs.statSync(abs);
    const { time, dosDate } = toDosTime(stat.mtime);
    const nameBuf = Buffer.from(rel, "utf8");
    const crc = crc32(data);

    let compressed = zlib.deflateRawSync(data, { level: 9 });
    let method = 8; // deflate
    if (compressed.length >= data.length) {
      compressed = data;
      method = 0; // store (no benefit from compression)
    }

    // ---- Local file header ----
    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0); // signature
    localHeader.writeUInt16LE(20, 4); // version needed
    localHeader.writeUInt16LE(0, 6); // flags
    localHeader.writeUInt16LE(method, 8); // compression method
    localHeader.writeUInt16LE(time, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(compressed.length, 18);
    localHeader.writeUInt32LE(data.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28); // extra field length

    localChunks.push(localHeader, nameBuf, compressed);

    // ---- Central directory record ----
    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4); // version made by
    centralHeader.writeUInt16LE(20, 6); // version needed
    centralHeader.writeUInt16LE(0, 8); // flags
    centralHeader.writeUInt16LE(method, 10);
    centralHeader.writeUInt16LE(time, 12);
    centralHeader.writeUInt16LE(dosDate, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(compressed.length, 20);
    centralHeader.writeUInt32LE(data.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30); // extra length
    centralHeader.writeUInt16LE(0, 32); // comment length
    centralHeader.writeUInt16LE(0, 34); // disk number start
    centralHeader.writeUInt16LE(0, 36); // internal attrs
    centralHeader.writeUInt32LE(0, 38); // external attrs
    centralHeader.writeUInt32LE(offset, 42); // offset of local header

    centralChunks.push(centralHeader, nameBuf);

    offset += localHeader.length + nameBuf.length + compressed.length;
  }

  const localSection = Buffer.concat(localChunks);
  const centralSection = Buffer.concat(centralChunks);

  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4); // disk number
  eocd.writeUInt16LE(0, 6); // disk with central dir
  eocd.writeUInt16LE(files.length, 8); // entries on this disk
  eocd.writeUInt16LE(files.length, 10); // total entries
  eocd.writeUInt32LE(centralSection.length, 12); // central dir size
  eocd.writeUInt32LE(localSection.length, 16); // central dir offset
  eocd.writeUInt16LE(0, 20); // comment length

  return Buffer.concat([localSection, centralSection, eocd]);
}

// ---------------------------------------------------------------------------
function main() {
  console.log("Collecting project files…");
  const files = collectFiles(ROOT);

  if (files.length === 0) {
    console.error("No files found to archive.");
    process.exit(1);
  }

  console.log(`Compressing ${files.length} files…`);
  const zipBuffer = buildZip(files);

  fs.writeFileSync(OUTPUT, zipBuffer);
  const sizeKb = (zipBuffer.length / 1024).toFixed(1);
  console.log(`✓ Wrote ${path.relative(ROOT, OUTPUT)} (${sizeKb} KB, ${files.length} files)`);
}

main();
