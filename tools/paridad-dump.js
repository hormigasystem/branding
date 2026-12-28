/* Paridad de diseño — paso 1.
   Pega esto en la consola del navegador (o corre con Playwright) en una pantalla
   de cada proyecto y guarda el resultado en un .json. Mide los componentes
   comunes tal como se ven (estilos reales calculados). */
(() => {
  const SEL = {
    'título': 'h1,h2', 'subtítulo': 'h1 + p, .sub, .lg-head p', 'tarjeta': '.card',
    'botón acción': '.btn.acc, button.pr', 'botón secundario': '.btn.ghost, button.g',
    'campo': 'input:not([type=checkbox]):not([type=radio]), select', 'etiqueta': 'label',
    'casilla': 'input[type=checkbox]', 'menú': 'aside .nav, .nv button', 'barra lateral': 'aside',
    'ventana': 'dialog[open]', 'aviso': '#toast', 'logo': 'aside img, aside svg'
  };
  const P = ['font-size','font-weight','line-height','letter-spacing','color','background-color','border-top-width','border-top-color','border-top-left-radius','padding-top','padding-right','height','box-shadow'];
  const out = {};
  for (const [n, s] of Object.entries(SEL)) {
    const e = [...document.querySelectorAll(s)].find(x => { const r = x.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
    if (!e) continue;
    const c = getComputedStyle(e); out[n] = {};
    for (const p of P) out[n][p] = c.getPropertyValue(p);
  }
  copy ? copy(JSON.stringify(out, null, 1)) : 0;
  return out;
})();
