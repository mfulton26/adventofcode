import { build } from "esbuild";
import { glob } from "node:fs/promises";
import path from "node:path";
import { readFile } from "node:fs/promises";

const rewriteLibImports = {
  name: "rewrite-lib-imports",
  setup(build) {
    const libDir = path.resolve("lib");

    build.onLoad({ filter: /\.ts$/ }, async (args) => {
      let contents = await readFile(args.path, "utf8");

      // Account for www/solver.ts being moved to the root of dist/
      const outputDir =
        args.path === path.resolve("www/solver.ts") ? process.cwd() : path.dirname(args.path);

      // Compute relative path from the file's final location to lib/
      let relLib = path.relative(outputDir, libDir).split(path.sep).join("/");
      if (!relLib.startsWith(".")) relLib = "./" + relLib;

      // Rewrite '#lib/foo.ts' or '#lib/foo.js' -> '../lib/foo.js'
      contents = contents.replace(
        /(from\s+|import\s*\(\s*)(['"])#lib\/([^'"]+?)(?:\.ts|\.js)?\2/g,
        `$1$2${relLib}/$3.js$2`,
      );

      return { contents, loader: "ts" };
    });
  },
};

const pattern = "{lib/**/*.ts,[0-9][0-9][0-9][0-9]/**/!(*.test).ts}";

await build({
  entryPoints: [{ in: "www/solver.ts", out: "solver" }, ...(await Array.fromAsync(glob(pattern)))],
  outdir: "dist",
  bundle: false,
  format: "esm",
  target: "esnext",
  sourcemap: true,
  plugins: [rewriteLibImports],
});
