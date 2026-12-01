import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

// use dependencies from node_modules to avoid duplicate React instances
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      react: fileURLToPath(new URL("../node_modules/react", import.meta.url)),
      "react-dom": fileURLToPath(new URL("../node_modules/react-dom", import.meta.url)),
      "styled-components": fileURLToPath(new URL("../node_modules/styled-components", import.meta.url)),
      "@dxc-technology/halstack-react": fileURLToPath(
        new URL("../node_modules/@dxc-technology/halstack-react", import.meta.url)
      ),
    },
  },
});
