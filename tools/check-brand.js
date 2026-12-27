#!/usr/bin/env node
/* Hormiga System - revisión de marca.
   Uso: node brand/tools/check-brand.js <carpeta> [<carpeta> ...]
   Falla (código 1) si encuentra colores fuera de la paleta, otra tipografía,
   degradados, transparencias o sombras que generen un tono nuevo. */
const fs = require('fs');
const path = require('path');

const PALETA = ['#13273F', '#FF5E00', '#F8F7F1', '#FFFFFF', '#000000', '#566070', '#C0C0C0', '#7DC242', '#EAF7EB'];
const VELO = /^rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*\.55\s*\)$/; // única excepción autorizada
const EXT = new Set(['.css', '.html', '.js', '.php', '.svg']);
const SALTAR = new Set(['node_modules', '.git', 'vendor']);

const norm = h => {
  h = h.toUpperCase();
  if (h.length === 4) h = '#' + [...h.slice(1)].map(c => c + c).join('');
  return h;
};

function archivos(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SALTAR.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) archivos(p, out);
    else if (EXT.has(path.extname(e.name))) out.push(p);
  }
  return out;
}

const fallas = [];
const falla = (f, n, msg) => fallas.push(`${f}:${n}  ${msg}`);

function revisar(f) {
  const lineas = fs.readFileSync(f, 'utf8').split('\n');
  lineas.forEach((l, i) => {
    const n = i + 1;
    // colores HEX (se ignoran referencias como &#39; y fragmentos de URL sin #)
    for (const m of l.matchAll(/#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-zA-Z_-])/g)) {
      const antes = l[m.index - 1] || '';
      if (antes === '&' || /[\w]/.test(antes)) continue;
      // selectores como $('#id') o querySelector("#id"): no son colores
      if (/^[(\[]['"`]$/.test(l.slice(m.index - 2, m.index)) && /['"`]/.test(l[m.index + m[0].length] || '')) continue;
      if (m[1].length === 8) { falla(f, n, `color con transparencia ${m[0]}`); continue; }
      const h = norm(m[0]);
      if (!PALETA.includes(h)) falla(f, n, `color fuera de la paleta ${m[0]}`);
    }
    // rgb/hsl
    for (const m of l.matchAll(/\b(rgba?|hsla?)\([^)]*\)/gi)) {
      if (!VELO.test(m[0].replace(/\s+/g, ''))) falla(f, n, `color no permitido ${m[0]}`);
    }
    // degradados
    if (/gradient\(/i.test(l)) falla(f, n, 'degradado');
    // tipografía
    for (const m of l.matchAll(/font-family\s*:\s*([^;}]+)/gi)) {
      const v = m[1].trim().replace(/!important/i, '').trim();
      if (!/^('Plus Jakarta Sans'|"Plus Jakarta Sans"|inherit$)/i.test(v)) falla(f, n, `tipografía no permitida: ${v}`);
    }
    // sombras: solo "none" o anillo sólido (0 0 0 Npx color)
    for (const m of l.matchAll(/box-shadow\s*:\s*([^;}]+)/gi)) {
      const v = m[1].trim().replace(/!important/i, '').trim();
      const ok = v === 'none' || v.split(/,(?![^(]*\))/).every(p => /^(inset\s+)?0\s+0\s+0\s+\d+(\.\d+)?px\s+\S+(\s+inset)?$/i.test(p.trim()));
      if (!ok) falla(f, n, `sombra no permitida: ${v}`);
    }
    if (/text-shadow\s*:/i.test(l) && !/text-shadow\s*:\s*none/i.test(l)) falla(f, n, 'sombra de texto');
  });
}

const dirs = process.argv.slice(2);
if (!dirs.length) { console.error('Uso: node check-brand.js <carpeta> [...]'); process.exit(2); }
for (const d of dirs) archivos(d).forEach(revisar);

if (fallas.length) {
  console.error(`Revisión de marca: ${fallas.length} problema(s)\n` + fallas.join('\n'));
  process.exit(1);
}
console.log('Revisión de marca: todo dentro de la paleta y de Plus Jakarta Sans.');
