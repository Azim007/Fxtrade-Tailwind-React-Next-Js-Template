import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  // ✅ Next.js + TypeScript base rules
  ...compat.extends("next/core-web-vitals", "next/typescript"),

  // ✅ Custom rules
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],

    rules: {
      // 🚫 Prevent deep relative imports like ../ or ../../
      "no-restricted-imports": [
        "error",
        {
          "patterns": ["../*", "../../*", "../../../*"],
        },
      ],

      // ✅ Optional: warn if alias not used
      "import/no-unresolved": [
        "error",
        {
          ignore: ["^@/"], // Allow @/ alias
        },
      ],
    },
  },
];

export default eslintConfig;
