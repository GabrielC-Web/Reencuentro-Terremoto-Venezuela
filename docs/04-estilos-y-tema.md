# Estilos y tema

> Para qué sirve este documento: cambiar **colores, tipografía, redondeos y el
> look general** sin romper la coherencia visual.

## Cómo funciona el sistema de color (Tailwind v4 + tokens)

Todos los colores y radios del proyecto se definen **una sola vez**, como
variables CSS, en el bloque `@theme` de
[`src/app/globals.css`](../src/app/globals.css):

```css
@theme {
  --color-bg: #0a0e1a;       /* fondo de la app */
  --color-surface: #141b2d;  /* tarjetas, paneles */
  --color-accent: #4f76ff;   /* azul de marca */
  --color-accent-2: #8b5cf6; /* violeta de marca */
  /* ...semánticos, texto, radios... */
}
```

Tailwind v4 lee ese bloque y **genera automáticamente utilidades** a partir de
cada token. Es decir, `--color-surface` te da las clases `bg-surface`,
`text-surface`, `border-surface`, etc. Por eso en los componentes ves
`className="bg-surface text-muted border-line"` y **nunca** colores crudos.

### Cambiar un color de toda la app

Edita el valor del token en `@theme`. Eso es todo — se propaga a cada lugar que
use esa utilidad. Ejemplo: para volver el azul de marca más turquesa, cambia
`--color-accent`. No busques y reemplaces por componentes.

## Paleta actual (referencia)

| Token | Clase Tailwind | Uso |
| --- | --- | --- |
| `--color-bg` | `bg-bg` | fondo general (navy muy oscuro) |
| `--color-surface` | `bg-surface` | tarjetas, cabecera, navbar |
| `--color-surface-2` | `bg-surface-2` | superficies hundidas (inputs, chips) |
| `--color-line` | `border-line` | bordes y divisores |
| `--color-accent` | `*-accent` | azul de marca (CTA, foco) |
| `--color-accent-2` | `*-accent-2` | violeta de marca (acentos, links activos) |
| `--color-pink` | `*-pink` | rosa (botón "Reportar", gradientes) |
| `--color-info` | `*-info` | azul informativo |
| `--color-danger` | `*-danger` | rojo (errores, "en búsqueda") |
| `--color-success` | `*-success` | verde (éxito, "encontrado con vida") |
| `--color-warning` | `*-warning` | ámbar (avisos, "en hospital") |
| `--color-fg` | `text-fg` | texto principal |
| `--color-muted` | `text-muted` | texto secundario |
| `--color-faint` | `text-faint` | texto terciario / metadatos |

Radios:

| Token | Uso |
| --- | --- |
| `--radius-card` (16px) | tarjetas y paneles → `rounded-[var(--radius-card)]` |
| `--radius-control` (12px) | botones, inputs → `rounded-[var(--radius-control)]` |

## Tipografía

La fuente es **Inter**, cargada en
[`app/layout.tsx`](../src/app/layout.tsx) con `next/font/google` y expuesta como
`--font-inter`, que el tema usa en `--font-sans`. Para cambiar de fuente,
reemplaza la importación en `layout.tsx` y actualiza `--font-sans` en `@theme`.

## El tema es oscuro por diseño

`globals.css` fija `color-scheme: dark` y un fondo con un sutil resplandor
índigo arriba (el `radial-gradient` en `body`). No hay modo claro implementado.
Si en el futuro se quiere modo claro, el camino correcto es **duplicar los
tokens** bajo un selector (ej. `:root[data-theme="light"]`), no cambiar clases
en los componentes.

## Patrones visuales que se repiten (cópialos para mantener coherencia)

- **Gradiente de marca:** `bg-gradient-to-r from-accent to-accent-2`
  (botón primario, tabs activos, links activos del navbar).
- **Gradiente de alerta/reporte:** `from-danger to-pink` (botón "Reportar",
  burbuja central del navbar).
- **Tarjeta estándar:** `rounded-[var(--radius-card)] border border-line
  bg-surface`.
- **Anillo de foco accesible:** ya está global en `globals.css`
  (`:focus-visible`); no lo redefinas por componente.

## ¿Dónde cambiar qué?

| Quiero cambiar… | Toca esto |
| --- | --- |
| un color global | el token en `@theme` de `globals.css` |
| el redondeo de tarjetas/botones | `--radius-card` / `--radius-control` |
| la fuente | `layout.tsx` + `--font-sans` |
| el fondo / resplandor | la regla `body` en `globals.css` |
| el aspecto de un botón concreto | sus `variants` en [`components/ui/Button.tsx`](../src/components/ui/Button.tsx) (ver doc 06) |
| el aspecto de los badges de estado | `variantStyles` en [`components/ui/Badge.tsx`](../src/components/ui/Badge.tsx) y el mapeo en [`lib/case-display.ts`](../src/lib/case-display.ts) |

## Regla de oro

Si te encuentras escribiendo un color hex (`#…`) o una clase de color de
Tailwind por defecto (`bg-blue-500`) dentro de un componente, **párate**: casi
siempre la respuesta es usar (o crear) un token en `@theme`. Eso mantiene el
re-estilado futuro en un solo archivo.

## Relacionado

- [[06-componentes-ui]] — los primitivos (Button, Badge…) que consumen estos tokens
