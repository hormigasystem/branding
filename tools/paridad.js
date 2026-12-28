#!/usr/bin/env node
/* Paridad de diseño — paso 2.
   Uso: node brand/tools/paridad.js finanzas.json pos.json
   Compara los estilos reales de los componentes comunes y lista cada diferencia.
   Lo que sea distinto por función (p. ej. teclado táctil de la caja) se revisa a mano
   contra la sección "Diferencias funcionales" de BRANDING.md. */
const fs = require('fs');
const [a, b] = process.argv.slice(2).map(f => JSON.parse(fs.readFileSync(f, 'utf8')));
let n = 0;
for (const k of Object.keys({ ...a, ...b })) {
  if (!a[k] || !b[k]) { console.log(`· ${k}: solo existe en ${a[k] ? 'el primero' : 'el segundo'}`); continue; }
  for (const p of Object.keys(a[k])) if (a[k][p] !== b[k][p]) { n++; console.log(`✗ ${k} › ${p}: ${a[k][p]}  ≠  ${b[k][p]}`); }
}
console.log(n ? `\n${n} diferencia(s).` : 'Idénticos.');
process.exit(n ? 1 : 0);
