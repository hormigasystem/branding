# branding (Hormiga System®)

Kit de marca único para todos los proyectos.

| Archivo | Para qué sirve |
|---|---|
| `BRANDING.md` | Manual completo de marca. Es el prompt que Claude debe seguir. |
| `css/brand.css` | Colores, tipografía, medidas y base de estilos (variables). |
| `css/components.css` | Barra lateral, tarjetas, botones, campos, pestañas, ventanas, avisos y calendario. |
| `logo-hormiga.svg` | Isotipo de la hormiga. |
| `favicon-32.png` | Respaldo PNG del favicon. |
| `fonts/` | Plus Jakarta Sans (woff2 latin y latin-ext). |
| `tools/check-brand.js` | Revisión automática: colores, tipografía, degradados y sombras. |
| `plantillas/CLAUDE.md` | Copiar a cada proyecto para que Claude lea el manual. |
| `plantillas/revision-de-marca.yml` | Copiar a `.github/workflows/` de cada proyecto. |

## Conectar el kit a un proyecto

```
git submodule add https://github.com/hormigasystem/branding brand
git commit -m "Agregar kit de marca"
```

## Actualizar un proyecto cuando cambie el kit

```
git submodule update --remote brand
git add brand
git commit -m "Actualizar kit de marca"
```

Revisa que todo se vea bien antes de publicar.
