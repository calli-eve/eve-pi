import js from "@eslint/js";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import react from "eslint-plugin-react";
import globals from "globals";

const config = [
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
  },
  js.configs.recommended,
  ...nextCoreWebVitals,
  {
    rules: react.configs.flat.recommended.rules,
  },
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.es2021,
      },
    },
    rules: {
      "react/react-in-jsx-scope": "off",
      "react/jsx-uses-react": "off",
      "no-unused-vars": "off",
      // New in eslint-plugin-react-hooks v7. Flags the localStorage-on-mount pattern used
      // throughout the app to avoid hydration mismatches; keep visible but non-blocking.
      "react-hooks/set-state-in-effect": "warn",
    },
  },
];

export default config;
