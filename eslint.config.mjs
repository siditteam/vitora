import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  {
    ignores: [
      "src/**",
      "legacy-cra-src/**",
      "build/**",
      "preview-server.js",
      ".next/**",
      "next-env.d.ts"
    ]
  },
  ...nextVitals,
  ...nextTs
];

export default config;
