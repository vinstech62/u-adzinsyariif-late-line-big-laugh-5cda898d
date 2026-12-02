import { spawnSync } from "child_process";
import fs from "fs";
import crypto from "crypto";
import path from "path";

const outFile = path.join(path.sep, "output", "entry.txt");

function runOnce() {
  const r = spawnSync(process.execPath, ["main.ts"], { encoding: "utf8" });
  if (r.status !== 0) {
    console.error("main.ts failed with status", r.status);
    console.error(r.stderr);
    process.exit(1);
  }
  const buf = fs.readFileSync(outFile);
  const text = buf.toString("utf8");
  // Reject invalid UTF-8 round-trip mismatch.
  if (Buffer.from(text, "utf8").toString("hex") !== buf.toString("hex")) {
    console.error("entry.txt is not valid UTF-8");
    process.exit(1);
  }
  return { text, hash: crypto.createHash("sha256").update(buf).digest("hex") };
}

const a = runOnce();
const b = runOnce();

console.log("line:", JSON.stringify(a.text));
console.log("chars:", [...a.text].length);
console.log("run1 sha256:", a.hash);
console.log("run2 sha256:", b.hash);

if (a.hash !== b.hash) {
  console.error("FAIL: runs are not byte-identical");
  process.exit(1);
}
if (a.text.length === 0 || a.text.length > 140) {
  console.error("FAIL: length out of 1-140 range");
  process.exit(1);
}
if (a.text.trim().length === 0) {
  console.error("FAIL: line is only whitespace");
  process.exit(1);
}
if (a.text.includes("\n") || a.text.includes("\r")) {
  console.error("FAIL: more than one line");
  process.exit(1);
}
if (!/late/i.test(a.text)) {
  console.error("FAIL: not an excuse for being late");
  process.exit(1);
}
console.log("OK: valid, one line, deterministic");
