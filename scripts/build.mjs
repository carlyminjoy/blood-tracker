import { build } from 'esbuild';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

await mkdir('dist', { recursive: true });
await Promise.all(['garmin.js', 'app.js', 'index.html', 'clinical.js', 'action-policy.js', 'action-context.js', 'action-context.css'].map(name => copyFile(`src/${name}`, `dist/${name}`)));
await copyFile('src/auth/account.css', 'dist/account.css');
await build({ entryPoints: ['src/auth/account.ts'], outfile: 'dist/account.js', bundle: true,
  format: 'esm', target: 'es2022', minify: true, legalComments: 'eof' });

const catalogue = await readFile('config/action-catalogue.json', 'utf8');
JSON.parse(catalogue);
await writeFile('dist/action-catalogue.js', 'window.FormaActionCatalogue = ' + catalogue + ';\n');
