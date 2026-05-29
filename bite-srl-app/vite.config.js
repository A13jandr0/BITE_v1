import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'fs'
import path from 'path'

// Copy the generated circuit board image to assets
try {
  const src = "C:/Users/MSI/.gemini/antigravity-ide/brain/55095882-e0cf-40bd-9fa1-c5225d0e28af/circuit_board_1780008479655.png";
  const dest = "public/circuit_board.png";
  // Ensure the public folder exists
  if (!fs.existsSync("public")) {
    fs.mkdirSync("public", { recursive: true });
  }
  fs.copyFileSync(src, dest);
  console.log("SUCCESSFULLY COPIED CIRCUIT BOARD IMAGE!");
} catch (e) {
  console.error("Failed to copy circuit board image:", e);
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
