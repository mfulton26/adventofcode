import { glob } from "node:fs/promises";
import path from "node:path";

import { defineConfig } from "vite-plus";

export default defineConfig(async ({ command }) => {
  const buildInput =
    command === "build"
      ? {
          solve: path.resolve("www/solve.ts"),
          ...Object.fromEntries(
            (await Array.fromAsync(glob(["lib/**/*.ts", "[0-9][0-9][0-9][0-9]/**/*.ts"])))
              .filter(
                (file) =>
                  !file.endsWith(".d.ts") &&
                  !file.endsWith(".test.ts") &&
                  !file.endsWith(".spec.ts"),
              )
              .map((file) => [file.replace(/\.ts$/, ""), path.resolve(file)]),
          ),
        }
      : undefined;

  return {
    staged: {
      "*": "vp check --fix",
    },
    fmt: {
      jsdoc: true,
      sortImports: true,
    },
    lint: {
      jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
      rules: { "vite-plus/prefer-vite-plus-imports": "error" },
      options: { typeAware: true, typeCheck: true },
    },
    test: {
      include: ["lib/**/*.test.ts", "[0-9][0-9][0-9][0-9]/**/*.test.ts"],
      testTimeout: 30_000,
    },
    ...(buildInput && {
      build: {
        outDir: "dist",
        emptyOutDir: true,
        minify: false,
        target: "esnext",
        sourcemap: true,
        rolldownOptions: {
          input: buildInput,
          external: ["z3-solver", "pretty-ms"],
          treeshake: false,
          preserveEntrySignatures: "strict",
          output: {
            format: "es",
            preserveModules: true,
            preserveModulesRoot: process.cwd(),
            entryFileNames: "[name].js",
          },
        },
      },
    }),
  };
});
