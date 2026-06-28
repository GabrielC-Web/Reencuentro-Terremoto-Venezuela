# Componentes

> Para qué sirve este documento: catálogo de las piezas de UI. **Antes de crear
> un componente nuevo, revisa si ya existe uno aquí.**

Los componentes están en [`src/components/`](../src/components/), agrupados por
función. Hay dos grupos: **primitivos reutilizables** (`ui/`) y **componentes de
función** (`home/`, `buscar/`, `reportar/`, `biblioteca/`, `layout/`).

## Primitivos reutilizables — `components/ui/`

Estos son los ladrillos. Úsalos en vez de escribir `<button>`/`<input>` crudos,
así el estilo se mantiene coherente y centralizado.

| Componente | Para qué | Notas clave |
| --- | --- | --- |
| [`Button`](../src/components/ui/Button.tsx) | botones y CTAs | Si le pasas `href`, renderiza un `<Link>` (navegación); si no, un `<button>`. Variantes: `primary`, `secondary`, `ghost`, `danger`, `report`. Tamaños: `sm`/`md`/`lg`. `fullWidth` para ancho completo. |
| [`Badge`](../src/components/ui/Badge.tsx) | etiquetas tipo pastilla | Variantes de color: `danger`, `success`, `warning`, `info`, `accent`, `neutral`. Es lo que pinta estados y categorías. |
| [`Card`](../src/components/ui/Card.tsx) | contenedor de tarjeta | superficie + borde + redondeo estándar. |
| [`Input`](../src/components/ui/Input.tsx) | campo de texto con label | |
| [`Textarea`](../src/components/ui/Textarea.tsx) | texto multilínea con label | |
| [`Select`](../src/components/ui/Select.tsx) | desplegable con label | recibe `options: { value, label }[]`. |
| [`Alert`](../src/components/ui/Alert.tsx) | mensaje destacado | variantes `success`/`warning`/etc.; con `title` opcional. |

> Para cambiar **cómo se ve** un botón (no solo su color de token), edita sus
> objetos `variants`/`sizes` dentro de `Button.tsx`. Mismo patrón en `Badge.tsx`
> (`variantStyles`). Ver [04-estilos-y-tema.md](04-estilos-y-tema.md).

## Layout — `components/layout/`

Se montan en `app/layout.tsx` (navbar) o en cada página (cabecera).

- [`TopBar`](../src/components/layout/TopBar.tsx) — cabecera. En la home muestra
  marca + campana de notificaciones; en pantallas internas muestra botón
  "volver" + título. Props: `title`, `showBack`, `backHref`, `right` (slot a la
  derecha, p. ej. el badge de sesión en `/reportar`).
- [`BottomNavbar`](../src/components/layout/BottomNavbar.tsx) — navegación
  principal. **Barra inferior fija en móvil**, **barra lateral delgada en
  escritorio** (mismo componente, responsivo). Resalta la ruta activa con
  `usePathname()`. Para agregar/quitar/reordenar pestañas, edita el array
  `items`. ⚠️ El orden importa: "Reportar" está en el centro a propósito (2
  ítems a cada lado) para que su botón destacado quede centrado en móvil.

## Componentes por pantalla

### Home — `components/home/`
- [`HeroSection`](../src/components/home/HeroSection.tsx) — bloque emocional + CTA a buscar.
- [`QuickStats`](../src/components/home/QuickStats.tsx) — tres cifras. ⚠️ Son
  **números fijos** (`247`, `38`, `12`) escritos en el array `stats`, no
  calculados de los datos. Cuando haya backend, conéctalos a cifras reales.
- [`RecentCases`](../src/components/home/RecentCases.tsx) — usa
  `getRecentCases()` de los mocks.

### Buscar — `components/buscar/`
- [`SearchBar`](../src/components/buscar/SearchBar.tsx) — input de búsqueda controlado.
- [`FilterBar`](../src/components/buscar/FilterBar.tsx) — chips de categoría y
  estado. Expone los tipos `CategoryFilter`/`StatusFilter`. Para ofrecer más
  filtros rápidos, edita `categoryOptions`/`statusOptions`.
- [`ResultsGrid`](../src/components/buscar/ResultsGrid.tsx) — rejilla de tarjetas (o estado vacío).
- [`CaseCard`](../src/components/buscar/CaseCard.tsx) — tarjeta resumen, enlaza a `/buscar/:id`.
- [`CaseDetail`](../src/components/buscar/CaseDetail.tsx) — ficha completa.
  Incluye compartir (`navigator.share` con copia al portapapeles como
  fallback) y contactar al reportante.
- [`MinorRestrictionGate`](../src/components/buscar/MinorRestrictionGate.tsx) —
  formulario de verificación de identidad para casos de menores.

> ⚠️ `CaseCard` y `CaseDetail` implementan la **protección de menores**
> (ocultan nombre/foto/contacto si `isMinor`). Léelo en
> [02-modelo-de-datos.md](02-modelo-de-datos.md#️-regla-de-negocio-protección-de-menores)
> antes de modificarlos.

### Reportar — `components/reportar/`
- [`AuthGate`](../src/components/reportar/AuthGate.tsx) — muro de login (modal).
  Reutilizable: ver [03-auth-y-login.md](03-auth-y-login.md).
- [`ReportForm`](../src/components/reportar/ReportForm.tsx) — formulario. ⚠️ Hoy
  **no envía nada**: `handleSubmit` solo muestra un mensaje de éxito. La subida
  de foto/video usa `URL.createObjectURL` para previsualizar localmente; aún no
  sube nada a ningún servidor.

### Biblioteca — `components/biblioteca/`
- [`ResourceSection`](../src/components/biblioteca/ResourceSection.tsx) — lista una audiencia.
- [`ResourceCard`](../src/components/biblioteca/ResourceCard.tsx) — tarjeta de un recurso.

## Cómo decidir dónde poner un componente nuevo

1. ¿Es genérico y lo usarán varias pantallas (botón, modal, tabla)? → `ui/`.
2. ¿Es específico de una pantalla? → la carpeta de esa función
   (`buscar/`, `home/`…).
3. ¿Es estructura global (cabecera, navegación)? → `layout/`.

## Relacionado

- [[04-estilos-y-tema]] — los tokens que estos componentes consumen
- [[02-modelo-de-datos]] — los tipos que reciben como props
- [[03-auth-y-login]] — `AuthGate` y las pantallas protegidas
