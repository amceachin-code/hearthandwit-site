import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Every asset is inlined as a data URL so the build is one HTML file plus one script and one style sheet,
// which tools/inline.js then folds into a single page for the artifact.
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: { assetsInlineLimit: 100_000_000, cssCodeSplit: false },
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});
