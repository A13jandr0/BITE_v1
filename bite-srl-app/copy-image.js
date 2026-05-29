import fs from 'fs';
import path from 'path';

const src = "C:/Users/MSI/.gemini/antigravity-ide/brain/55095882-e0cf-40bd-9fa1-c5225d0e28af/circuit_board_1780008479655.png";
const dest = "src/assets/circuit_board.png";

console.log("Starting copy-image script...");
console.log("Source path:", src);
console.log("Destination path:", dest);

try {
  if (!fs.existsSync(src)) {
    console.error("ERROR: Source file does not exist!");
    process.exit(1);
  }

  const destDir = path.dirname(dest);
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
    console.log("Created directory:", destDir);
  }

  fs.copyFileSync(src, dest);
  console.log("SUCCESS: Image copied successfully!");
} catch (error) {
  console.error("ERROR copying file:", error);
  process.exit(1);
}
