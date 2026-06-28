# Arquitectura

> Para qué sirve este documento: entender **cómo está armado el proyecto** y
> **dónde vive cada cosa** antes de tocar código.

## En una frase

Es un **frontend de demostración** (Next.js App Router) que simula una
plataforma para reportar y buscar personas/mascotas tras un desastre. **Hoy no
hay backend**: todos los datos son ficticios y viven en archivos `.ts`. El
login y los envíos de formularios están "simulados" (cambian estado en el
navegador, no llaman a ningún servidor).

Hay dependencias ya instaladas (Supabase, Leaflet, Serwist…) que **todavía no
están conectadas**. Son andamiaje para el futuro — ver
[07-roadmap-integraciones.md](07-roadmap-integraciones.md).

## Stack

| Pieza | Versión | Para qué |
| --- | --- | --- |
| Next.js (App Router) | 16 | Framework / rutas / render |
| React | 19 | UI |
| TypeScript | 5 | Tipos del dominio y componentes |
| Tailwind CSS | v4 | Estilos (tokens en `globals.css`, ver [04](04-estilos-y-tema.md)) |
| lucide-react | 1.x | Íconos |

> ⚠️ **Next.js 16 no es el que conoces.** Hay cambios de API respecto a
> versiones anteriores. Antes de escribir código nuevo de Next, lee la guía
> relevante en `node_modules/next/dist/docs/`. Esto lo pide
> [`AGENTS.md`](../AGENTS.md) y aplica a humanos y a agentes IA por igual.

## Mapa de carpetas

```
src/
  app/                      ← Rutas (App Router). Cada carpeta = una URL.
    layout.tsx              ← Layout raíz: fuente, <body>, navbar global
    page.tsx                ← "/"        Home
    globals.css             ← Tema de color y estilos base (ver doc 04)
    buscar/page.tsx         ← "/buscar"      Búsqueda con filtros
    buscar/[id]/page.tsx    ← "/buscar/:id"  Detalle de un caso
    reportar/page.tsx       ← "/reportar"    Formulario (detrás de login)
    biblioteca/page.tsx     ← "/biblioteca"  Recursos humanitarios (tabs)
    perfil/page.tsx         ← "/perfil"      Cuenta + "mis reportes" (login)

  components/               ← Componentes React, agrupados por función
    layout/                 ← TopBar (cabecera), BottomNavbar (navegación)
    ui/                     ← Primitivos reutilizables (ver doc 06)
    home/                   ← Bloques de la home
    buscar/                 ← Búsqueda, tarjetas, detalle, gate de menores
    reportar/               ← Formulario de reporte + muro de login
    biblioteca/             ← Listado de recursos

  lib/                      ← Lógica y datos (sin JSX)
    types/index.ts          ← Tipos del dominio (Case, LibraryResource…) → doc 02
    mock/                   ← Datos ficticios: cases, library, user        → doc 02
    i18n/                   ← Todos los textos en español                   → doc 05
    case-display.ts         ← Mapea estado/categoría → etiqueta y color
    utils.ts                ← cn() (juntar clases) y formatDate()
```

Regla simple: **¿es una pantalla?** va en `app/`. **¿es una pieza visual
reutilizable?** va en `components/`. **¿es dato o lógica sin JSX?** va en `lib/`.

## Cómo fluyen los datos hoy

```
lib/mock/cases.ts  ──►  página (app/…)  ──►  componentes  ──►  pantalla
   (array de Case)       importa el array     CaseCard, etc.
```

No hay `fetch`, ni base de datos, ni API. Una página importa directamente el
array de `lib/mock/` y lo pasa a los componentes. Cuando se integre Supabase,
**este es el punto que cambia**: la página pedirá los datos a Supabase en vez de
importar el mock. Ver [02-modelo-de-datos.md](02-modelo-de-datos.md) y
[07-roadmap-integraciones.md](07-roadmap-integraciones.md).

## Server Components vs Client Components

Next App Router renderiza todo en el **servidor por defecto**. Un archivo solo
corre en el navegador si empieza con `"use client"` en la primera línea.

- **Sin `"use client"`** (Server Component): puede ser `async`, leer datos
  directamente, no puede usar `useState`/`onClick`. Ej.: `app/page.tsx`,
  `app/buscar/[id]/page.tsx`.
- **Con `"use client"`** (Client Component): tiene interactividad (estado,
  eventos, hooks). Ej.: `app/buscar/page.tsx` (filtros), `ReportForm`,
  `BottomNavbar` (resalta la ruta activa).

Pista práctica: empieza un componente como Server Component. Solo agrega
`"use client"` cuando necesites `useState`, `useEffect`, o manejadores de
eventos (`onClick`, `onChange`).

## Detalles propios de Next.js 16 que ya verás en el código

- **`params` es asíncrono.** En `buscar/[id]/page.tsx` se hace
  `const { id } = await params;`. Hay que `await`-earlo.
- **Rutas tipadas.** La firma `PageProps<"/buscar/[id]">` es un tipo *global*
  que Next genera; no se importa. Da autocompletado de los params de esa ruta.
- **Alias `@/`** apunta a `src/` (configurado en `tsconfig.json`). Por eso ves
  `import … from "@/components/ui/Button"`.

## Convenciones del proyecto

- **Textos:** ningún texto visible se escribe "a mano" en un componente. Todo
  sale del diccionario `dict` (ver [05-i18n-y-textos.md](05-i18n-y-textos.md)).
- **Colores:** nunca colores crudos tipo `#fff` o `bg-blue-500`. Se usan los
  tokens del tema (`bg-surface`, `text-muted`…). Ver
  [04-estilos-y-tema.md](04-estilos-y-tema.md).
- **Etiquetas y colores de estado/categoría:** se centralizan en
  `lib/case-display.ts`, no se repiten por cada componente.
- **Comentarios en código:** están en inglés (la prosa de estos docs, en
  español). Busca marcadores `TODO(auth):` para encontrar los puntos donde
  entra el login real.

## Por dónde seguir

- Cambiar **qué datos** se muestran → [02-modelo-de-datos.md](02-modelo-de-datos.md)
- Conectar **login real** → [03-auth-y-login.md](03-auth-y-login.md)
- Cambiar **colores / estilo** → [04-estilos-y-tema.md](04-estilos-y-tema.md)
- Cambiar **textos / agregar idioma** → [05-i18n-y-textos.md](05-i18n-y-textos.md)
- Reutilizar **componentes** → [06-componentes-ui.md](06-componentes-ui.md)
- Conectar Supabase / mapa / PWA → [07-roadmap-integraciones.md](07-roadmap-integraciones.md)
- Trabajar **en equipo** sin pisarse → [CONTRIBUTING.md](CONTRIBUTING.md)
