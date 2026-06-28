# Reencuentros Venezuela

Plataforma humanitaria para centralizar **reportes y búsquedas de personas y mascotas** tras el terremoto de Venezuela (junio 2026).

> Frontend de demostración con **datos completamente mockeados** (sin backend ni llamadas reales a API).

## Stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS v4** (tokens de color en `globals.css` vía `@theme`)
- **lucide-react** (íconos)
- i18n ligero basado en un diccionario `es.json` (español como único locale, con estructura lista para agregar más)

## Requisitos

- Node.js 18.18+ (recomendado 20+)
- npm

## Instalación y ejecución

```bash
npm install
npm run dev      # http://localhost:3000
```

Otros comandos:

```bash
npm run build    # build de producción
npm run start    # servir el build
npm run lint     # eslint
```

## Estructura del proyecto

```
src/
  app/
    layout.tsx             # Layout raíz (fuente Inter, navbar global)
    page.tsx               # Home
    globals.css            # Paleta de colores y estilos base
    reportar/page.tsx      # Formulario de reporte (con AuthGate)
    buscar/page.tsx        # Búsqueda con filtros (client-side)
    buscar/[id]/page.tsx   # Detalle de un caso (params async)
    biblioteca/page.tsx    # Biblioteca de recursos (tabs)
  components/
    layout/                # TopBar, BottomNavbar
    ui/                    # Badge, Button, Card, Input, Select, Textarea, Alert
    home/                  # HeroSection, QuickStats, RecentCases
    reportar/              # ReportForm, AuthGate
    buscar/                # SearchBar, FilterBar, ResultsGrid, CaseCard,
                           # CaseDetail, MinorRestrictionGate
    biblioteca/            # ResourceSection, ResourceCard
  lib/
    i18n/                  # es.json (todas las strings) + config.ts
    mock/                  # cases.ts, library.ts (datos ficticios)
    types/                 # tipos del dominio
    case-display.ts        # mapeo de estado/categoría a etiquetas y colores
    utils.ts               # cn(), formatDate()
```

## Notas de diseño

- **Tema oscuro** con acento índigo→violeta. Los colores se exponen como
  utilidades de Tailwind (`bg-surface`, `text-muted`, `border-line`, etc.)
  desde el bloque `@theme` en `globals.css`.
- **Server Components por defecto**; `"use client"` solo donde hay
  interactividad (filtros, formularios, modal de login, tabs).
- **Navegación**: barra inferior fija en móvil y barra lateral discreta en
  escritorio.

## Protección de menores

Las fichas de menores de edad (`isMinor: true`) **nunca** muestran nombre ni
foto en alta resolución. El detalle exige verificación de identidad
(`MinorRestrictionGate`) y **no** revela los datos de contacto del reportante.

## i18n

Todas las cadenas visibles viven en `src/lib/i18n/es.json` y se consumen vía
`import { dict } from "@/lib/i18n/config"`. Para agregar un idioma, añade el
archivo de traducción y regístralo en `config.ts`.

## Aclaración

Todos los nombres, casos y recursos son **ficticios** y sirven solo para
demostración de la interfaz.
