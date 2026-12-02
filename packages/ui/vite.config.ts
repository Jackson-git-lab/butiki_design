import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Le serveur de dev sert la vitrine des composants (playground/).
export default defineConfig({
  root: "playground",
  plugins: [react()],
  build: { outDir: "../dist-playground", emptyOutDir: true },
});
