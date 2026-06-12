// Build estatico: copia os arquivos do formulario para /dist (pasta publicada pela Hostinger).
// Nao altera o design — so copia arquivos.
import { cpSync, mkdirSync, rmSync, existsSync, copyFileSync } from 'node:fs';

const OUT = 'dist';
const ITEMS = ['index.html', 'assets'];

if (existsSync(OUT)) rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

for (const item of ITEMS) {
  if (existsSync(item)) cpSync(item, `${OUT}/${item}`, { recursive: true });
  else console.warn('aviso: nao encontrado ->', item);
}

copyFileSync('index.html', `${OUT}/404.html`);
console.log('Build estatico concluido em /' + OUT);
