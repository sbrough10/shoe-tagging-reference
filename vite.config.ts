import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  // Empty prefix so non-VITE_ vars like NGROK_HOST are loaded.
  const env = loadEnv(mode, process.cwd(), "");
  const ngrokHost = env.NGROK_HOST?.trim();
  const allowedHosts = ngrokHost ? [ngrokHost] : [];

  return {
    // Relative base so the built site works from any GitHub Pages project path.
    base: "./",
    plugins: [react(), tailwindcss()],
    server: { allowedHosts },
    preview: { allowedHosts },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
