import * as esbuild from 'esbuild';
import { glob } from 'node:fs/promises';

const pattern = "{www/**/*.ts,[0-9][0-9][0-9][0-9]/**/!(*.test).ts}";
const entryPoints = await Array.fromAsync(glob(pattern));

await esbuild.build({
  entryPoints,
  outdir: 'dist',
  bundle: false,
  format: 'esm',
  target: 'esnext',
  sourcemap: true,
});
