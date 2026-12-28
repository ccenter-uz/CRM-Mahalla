import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  globalIgnores([".next/**", "next-env.d.ts"]),
  {
    rules: {
      "react/display-name": "off",
      "@next/next/no-img-element": "off",
      "react/no-unescaped-entities": "off",
      "import/no-anonymous-default-export": "off",
      // add new line above return
      "newline-before-return": "error",
      // add new line below import
      "import/newline-after-import": ["error", { count: 1 }],
      // new in react-hooks 7 (React Compiler checks); the existing code predates them
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/immutability": "off",
      // used on purpose: a full load drops the previous user's data
      "@next/next/no-location-assign-relative-destination": "off",
    },
  },
]);
