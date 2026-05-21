import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { homepage } from "./package.json";

export default defineConfig(() => {
  const base = new URL(homepage).pathname;

  return {
    base,
    plugins: [react()],
  };
});
