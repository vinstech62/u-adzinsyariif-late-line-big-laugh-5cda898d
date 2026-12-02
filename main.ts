import fs from "fs";
import path from "path";

const line = "Sorry I'm late \u2014 I got stuck behind a hearse and it felt rude to overtake.";

if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error("entry line must be 1-140 non-blank characters");
}

const outDir = path.join(path.sep, "output");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
