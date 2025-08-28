import { defineConfig } from "npm:vite";
import react from "npm:@vitejs/plugin-react";
import deno from "npm:@deno/vite-plugin";

export default defineConfig({
  root: ".",
  plugins: [react(), deno()],
  optimizeDeps: { include: ["react/jsx-runtime"] },
});
