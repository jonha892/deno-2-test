import { defineConfig } from "npm:vite";
import react from "npm:@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // proxy: {
    //   "/api": "http://localhost:8000"
    // }
  },
  resolve: {
    alias: {
      // erlaubt "shared/..."-Imports im Frontend
      shared: resolve(__dirname, "../../packages/shared")
    }
  }
});