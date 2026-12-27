import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextCoreWebVitals,
  {
    ignores: [".next/**", "next-env.d.ts"],
  },
  {
    rules: {
      "react/no-unescaped-entities": 0,
    },
  },
];

export default eslintConfig;
