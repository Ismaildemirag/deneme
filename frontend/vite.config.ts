import { defineConfig } from "vite";

// base: "./" -> GitHub Pages alt yolunda (/repo-adi/) göreli asset yolları çalışır.
export default defineConfig({
  base: "./",
  build: { target: "es2020", chunkSizeWarningLimit: 800 },
});
