import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  resolve: {
    alias: [
      { find: /^\/house\/scene\/(.*)/, replacement: `${path.resolve(__dirname, "scene")}/$1` },
      { find: /^\/project\/(.*)/, replacement: `${path.resolve(__dirname, "rooms/living-room")}/$1` },
      { find: /^\/bedroom\/(.*)/, replacement: `${path.resolve(__dirname, "rooms/bedroom")}/$1` },
      { find: /^\/rooms\/(.*)/, replacement: `${path.resolve(__dirname, "rooms")}/$1` },
      { find: /^\/runtime\/(.*)/, replacement: `${path.resolve(__dirname, "runtime")}/$1` },
    ],
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
  },
});
