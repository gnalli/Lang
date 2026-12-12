import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "CallExpression[callee.property.name=/^toLocale(Date|Time)String$/]",
          message:
            "Use lib/format-date.ts instead of toLocaleDateString/toLocaleTimeString to avoid timezone hydration mismatches.",
        },
        {
          selector: "Literal[value=/\\bscroll-mt-\\d+\\b/]",
          message:
            "Use SITE_HEADER_OFFSET from lib/site-header-offset.ts instead of hardcoded scroll-mt-*.",
        },
        {
          selector: "TemplateElement[value.raw=/\\bscroll-mt-\\d+\\b/]",
          message:
            "Use SITE_HEADER_OFFSET from lib/site-header-offset.ts instead of hardcoded scroll-mt-*.",
        },
        {
          selector:
            "Literal[value=/\\b(?:bg|text|border)-(?:zinc|gray|slate|neutral|stone)-\\d+\\b/]",
          message:
            "Use semantic theme tokens (bg-background, text-muted-foreground, border-border, etc.) instead of hardcoded gray palette classes.",
        },
        {
          selector:
            "TemplateElement[value.raw=/\\b(?:bg|text|border)-(?:zinc|gray|slate|neutral|stone)-\\d+\\b/]",
          message:
            "Use semantic theme tokens (bg-background, text-muted-foreground, border-border, etc.) instead of hardcoded gray palette classes.",
        },
      ],
    },
  },
  {
    files: ["**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "agentation",
              message:
                "Import agentation dynamically only inside NODE_ENV === 'development'.",
            },
          ],
          patterns: [
            {
              group: [
                "**/header-command-dialog",
                "./header-command-dialog",
                "**/header-analytics-drawer",
                "./header-analytics-drawer",
              ],
              message:
                "Lazy-load header-command-dialog and header-analytics-drawer behind next/dynamic({ ssr: false }).",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["**/*.{ts,tsx}"],
    ignores: ["components/home/hero-particles.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "agentation",
              message:
                "Import agentation dynamically only inside NODE_ENV === 'development'.",
            },
            {
              name: "three",
              message:
                "Keep three isolated inside components/home/hero-particles.tsx (loaded via next/dynamic({ ssr: false })).",
            },
          ],
          patterns: [
            {
              group: ["three/*"],
              message:
                "Keep three isolated inside components/home/hero-particles.tsx (loaded via next/dynamic({ ssr: false })).",
            },
            {
              group: [
                "**/header-command-dialog",
                "./header-command-dialog",
                "**/header-analytics-drawer",
                "./header-analytics-drawer",
              ],
              message:
                "Lazy-load header-command-dialog and header-analytics-drawer behind next/dynamic({ ssr: false }).",
            },
          ],
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".content-collections/**",
  ]),
]);

export default eslintConfig;
