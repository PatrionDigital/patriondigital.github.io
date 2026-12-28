import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { imagetools } from "vite-imagetools";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), imagetools()],
  base: "/",
  build: {
    rollupOptions: {
      // Standalone pages: /support and /privacy (for app store listings) and
      // one marketing page per game.
      /* eslint-disable no-undef */
      input: {
        main: path.resolve(__dirname, "index.html"),
        support: path.resolve(__dirname, "support/index.html"),
        privacy: path.resolve(__dirname, "privacy/index.html"),
        luckyline: path.resolve(__dirname, "luckyline/index.html"),
        chameleons: path.resolve(__dirname, "chameleons/index.html"),
        riversidepotion: path.resolve(__dirname, "riversidepotion/index.html"),
      },
      /* eslint-enable no-undef */
    },
  },
  resolve: {
    alias: {
      // eslint-disable-next-line no-undef
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
