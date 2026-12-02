import { build } from 'esbuild';
import { copyFile, mkdir } from 'node:fs/promises';

await mkdir('dist', { recursive: true });
await Promise.all(['app.js', 'index.html'].map(name => copyFile(`src/${name}`, `dist/${name}`)));
await copyFile('src/auth/account.css', 'dist/account.css');
await build({ entryPoints: ['src/auth/account.ts'], outfile: 'dist/account.js', bundle: true,
  format: 'esm', target: 'es2022', minify: true, legalComments: 'eof' });
