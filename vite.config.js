import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");

  return {
    // Public URL (or path) the app is served from, "/" when not set
    base: (env.VITE_BASE_URL || "/").replace(/\/*$/, "/"),
    assetsInclude: ["**/*.xlsx"],
    plugins: [react()],
    define: {
      global: {},
    },
  };
});
