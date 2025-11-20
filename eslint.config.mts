import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";

export default defineConfig([
  tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  { 
    settings: {
      react: {
        version: "detect"
      }
    },
    ignores: ["node_modules", "coverage", "public", "webpack.config.js", '*.scss'],
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    plugins: { js }, 
    extends: [ "js/recommended" ], 
    languageOptions: { globals: globals.browser },
    rules: {
      'no-unused-vars': 'off', // Disable the base ESLint rule
      "@typescript-eslint/consistent-type-definitions": "off",
      "@typescript-eslint/strict-boolean-expressions": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": "off"
    }
  },
]);
