// News image for Sunday 29 November 2026.
//
// The front page itself lives in this repository as entry.png; this program
// only delivers those bytes to the output path, so two runs always produce
// the same file. It takes no network and no arguments.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = new URL("./entry.png", import.meta.url);
const target = join(outputDir, "entry.png");

const picture = readFileSync(source);
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = picture.length >= 24 && pngMagic.every((byte, i) => picture[i] === byte);
if (!isPng) throw new Error("entry.png is not a PNG");
const width = picture.readUInt32BE(16);
const height = picture.readUInt32BE(20);
if (picture.length > 1048576) throw new Error(`entry.png is ${picture.length} bytes, over the 1 MiB cap`);
if (width > 1024 || height > 1024) throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 cap`);
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);
const delivered = readFileSync(target);
if (delivered.length !== picture.length) throw new Error(`only ${delivered.length} of ${picture.length} bytes reached ${target}`);
console.log(`wrote ${target} (${delivered.length} bytes, ${width}x${height})`);
