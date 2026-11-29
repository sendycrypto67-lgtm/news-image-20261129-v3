// main.ts — entrypoint for the news-image-20261129 v3 broadsheet.
// Node 22, stdlib only, no network. Copies the repository's entry.png
// (a 1024x1024 JPEG of the day's news) to MAKEFUN_OUTPUT_DIR
// (default /output) as entry.png, and verifies the copy is valid and
// byte-identical to the source. Any problem exits non-zero with a
// clear "main.ts: error: ..." message. Deterministic: the same input
// bytes are written on every run.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 1048576;
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDirRaw = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = outDirRaw && outDirRaw.trim() !== "" ? outDirRaw : "/output";
const dest = join(outDir, "entry.png");
if (dest === source) fail("output path is the same as the source path");

function fail(msg: string): never {
  console.error(`main.ts: error: ${msg}`);
  process.exit(1);
}

function md5(buf: Buffer): string {
  return createHash("md5").update(buf).digest("hex");
}

function checkJpeg(buf: Buffer, label: string): void {
  if (buf.length === 0) fail(`${label} is empty`);
  if (buf.length > LIMIT) fail(`${label} is ${buf.length} bytes, over the 1048576 limit`);
  if (!(buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff)) {
    fail(`${label} does not start with the JPEG magic ff d8 ff`);
  }
  if (!(buf[buf.length - 2] === 0xff && buf[buf.length - 1] === 0xd9)) {
    fail(`${label} does not end with the JPEG end marker ff d9`);
  }
}

if (!existsSync(source)) fail(`source entry.png not found at ${source}`);
if (!statSync(source).isFile()) fail(`source entry.png at ${source} is not a regular file`);
const src = readFileSync(source);
checkJpeg(src, "source entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, dest);

if (!existsSync(dest)) fail(`output was not written at ${dest}`);
const out = readFileSync(dest);
checkJpeg(out, "output entry.png");
if (!out.equals(src)) fail("output entry.png is not byte-identical to source entry.png");
if (out.length !== src.length) fail("output entry.png length differs from source entry.png");
console.log(`main.ts: wrote ${dest} (${out.length} bytes, md5 ${md5(out)})`);
