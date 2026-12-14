import fs from "fs";

process.umask(0o022);

const excuse =
  "Sorry I'm late: I arrived early, panicked I had the wrong day, went home to check, and returned with the lateness I was avoiding.";

// Gate from RULES.txt: /output/entry.txt is UTF-8 text of 1 to 140
// characters, not only white space.
const chars = [...excuse].length;
if (chars < 1 || chars > 140 || excuse.trim() === "") {
  throw new Error("excuse must be 1-140 characters, got " + chars);
}

const dir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(dir, { recursive: true, mode: 0o755 });
const file = dir + "/entry.txt";
fs.writeFileSync(file, excuse + "\n", { mode: 0o644 });
fs.chmodSync(file, 0o644);
