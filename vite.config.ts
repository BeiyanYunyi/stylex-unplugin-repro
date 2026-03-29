import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import stylex from "@stylexjs/unplugin/vite";

// https://vite.dev/config/
export default defineConfig({
  devtools: true,
  plugins: [vue(), stylex()],
});
