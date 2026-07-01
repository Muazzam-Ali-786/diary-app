import { defineConfig } from "eslint/config";
import nextPlugin from "@next/eslint-plugin-next";

export default defineConfig({
  plugins: {
    next: nextPlugin,
  },
  extends: ["next/core-web-vitals"],
  ignores: ["node_modules/", "dist/", ".vite/"],
  languageOptions: {
    ecmaVersion: 2020,
    sourceType: "module",
    globals: {
      console: "readonly",
      window: "readonly",
      document: "readonly",
      navigator: "readonly",
      localStorage: "readonly",
      fetch: "readonly",
      Notification: "readonly",
    },
  },
  rules: {
    "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
  },
});
