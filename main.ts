// Swap the case of every ASCII letter in the single .in file, byte-wise.
//
// Approach: read the input as a raw Buffer (never decode it, so non-ASCII
// bytes pass through untouched), flip each byte in A-Z / a-z by XOR-ing
// with 0x20, and write the result to the same basename with a .out
// extension in the output directory.
import * as fs from "fs";
import * as path from "path";

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  const inFiles = fs
    .readdirSync(inputDir)
    .filter((name) => name.endsWith(".in"))
    .sort(); // deterministic pick / error message regardless of fs order
  if (inFiles.length !== 1) {
    throw new Error(`expected exactly one .in file in ${inputDir}, found ${inFiles.length}`);
  }
  const inName = inFiles[0];

  const data = fs.readFileSync(path.join(inputDir, inName));
  for (let i = 0; i < data.length; i++) {
    const b = data[i];
    if ((b >= 0x41 && b <= 0x5a) || (b >= 0x61 && b <= 0x7a)) {
      data[i] = b ^ 0x20;
    }
  }

  fs.mkdirSync(outputDir, { recursive: true });
  const outName = inName.slice(0, -".in".length) + ".out";
  fs.writeFileSync(path.join(outputDir, outName), data);
}

main();
