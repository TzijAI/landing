import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { transform } from 'esbuild';

// Minifica los .js y .css de assets/ en dist/ al terminar el build. Los fuentes de public/ quedan legibles.
// No se empaquetan (los módulos se cargan entre sí por rutas relativas a import.meta.url), solo se minifican.
async function* files(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* files(p);
    else if (/\.(js|css)$/.test(e.name)) yield p;
  }
}

export default function minifyAssets() {
  return {
    name: 'minify-assets',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        let before = 0;
        let after = 0;
        for await (const file of files(join(fileURLToPath(dir), 'assets'))) {
          const code = await readFile(file, 'utf8');
          const loader = file.endsWith('.css') ? 'css' : 'js';
          const out = await transform(code, { loader, minify: true, target: 'esnext', legalComments: 'none' });
          before += code.length;
          after += out.code.length;
          await writeFile(file, out.code);
        }
        console.log(`[minify-assets] ${(before / 1024).toFixed(0)} KB -> ${(after / 1024).toFixed(0)} KB`);
      },
    },
  };
}
