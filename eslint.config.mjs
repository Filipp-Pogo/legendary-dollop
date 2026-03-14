import tsParser from "@typescript-eslint/parser";

const HEAVY_PACKAGES = new Set([
  "@mui/material",
  "@mui/icons-material",
  "recharts",
  "react-slick",
  "react-dnd",
  "react-dnd-html5-backend",
]);

const perfPlugin = {
  rules: {
    "no-heavy-dependency-imports": {
      meta: {
        type: "suggestion",
        docs: { description: "Warn when importing heavy dependencies." },
        schema: [],
      },
      create(context) {
        return {
          ImportDeclaration(node) {
            const source = node.source.value;
            if (typeof source !== "string") return;
            if (!HEAVY_PACKAGES.has(source)) return;

            context.report({
              node,
              message:
                `Heavy dependency "${source}" imported. ` +
                "Confirm this is route-lazy or dynamically imported.",
            });
          },
        };
      },
    },
    "no-use-client-in-layout": {
      meta: {
        type: "suggestion",
        docs: { description: 'Warn on "use client" in app-wide layout files.' },
        schema: [],
      },
      create(context) {
        const filename = context.filename ?? "";
        const isLayoutFile = /(^|\/)(layout|Layout)\.(t|j)sx?$/.test(filename);

        if (!isLayoutFile) return {};

        return {
          Program(node) {
            const firstNode = node.body[0];
            if (!firstNode || firstNode.type !== "ExpressionStatement") return;
            if (firstNode.expression.type !== "Literal") return;
            if (firstNode.expression.value !== "use client") return;

            context.report({
              node: firstNode,
              message:
                'Avoid "use client" in large layout files. Move interactivity to leaf components.',
            });
          },
        };
      },
    },
    "no-unoptimized-img": {
      meta: {
        type: "suggestion",
        docs: { description: "Prefer ImageWithFallback over raw <img>." },
        schema: [],
      },
      create(context) {
        const filename = context.filename ?? "";
        const allowRawImg = /ImageWithFallback\.(t|j)sx?$/.test(filename);

        return {
          JSXOpeningElement(node) {
            if (allowRawImg) return;
            if (node.name.type !== "JSXIdentifier") return;
            if (node.name.name !== "img") return;

            context.report({
              node,
              message:
                "Use ImageWithFallback for lazy loading and consistent image defaults.",
            });
          },
        };
      },
    },
  },
};

export default [
  {
    ignores: ["dist/**", "node_modules/**", "perf/reports/**"],
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        sourceType: "module",
        ecmaVersion: "latest",
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: {
      perf: perfPlugin,
    },
    rules: {
      "perf/no-heavy-dependency-imports": "warn",
      "perf/no-use-client-in-layout": "warn",
      "perf/no-unoptimized-img": "warn",
    },
  },
];
