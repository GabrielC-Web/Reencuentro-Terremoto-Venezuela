# Cómo contribuir (trabajo en equipo)

> Para qué sirve este documento: que **varias personas trabajen a la vez** sin
> pisarse, y que cualquiera sepa **dónde tocar** para cada tipo de cambio.

## Antes de empezar

```bash
npm install
npm run dev      # http://localhost:3000
```

Otros comandos: `npm run build`, `npm run start`, `npm run lint`.

Requisitos: Node 18.18+ (recomendado 20+). Si vas a conectar Supabase, crea tu
`.env.local` (ya ignorado por git) — ver
[03-auth-y-login.md](03-auth-y-login.md).

## "Quiero cambiar X" → ve a aquí

| Quiero… | Archivo(s) | Doc |
| --- | --- | --- |
| cambiar un **texto** | `src/lib/i18n/es.json` | [05](05-i18n-y-textos.md) |
| cambiar un **color / la fuente / redondeos** | `src/app/globals.css` (`@theme`) | [04](04-estilos-y-tema.md) |
| agregar/quitar un **campo de datos** | `src/lib/types/index.ts` + `src/lib/mock/` | [02](02-modelo-de-datos.md) |
| agregar un **estado o categoría** | `types` + `es.json` + `case-display.ts` | [02](02-modelo-de-datos.md) |
| editar los **datos de ejemplo** | `src/lib/mock/*.ts` | [02](02-modelo-de-datos.md) |
| conectar **login real** | buscar `TODO(auth):` | [03](03-auth-y-login.md) |
| conectar **Supabase / mapa / PWA** | — | [07](07-roadmap-integraciones.md) |
| agregar una **pantalla** | nueva carpeta en `src/app/` | [01](01-arquitectura.md) |
| agregar una **pestaña de navegación** | `BottomNavbar.tsx` (`items`) | [06](06-componentes-ui.md) |
| crear un **botón/badge/input** | reutiliza `src/components/ui/` | [06](06-componentes-ui.md) |

## Reglas del proyecto (resumen)

Estas convenciones existen para que el código sea predecible. Respétalas:

1. **Textos solo en `es.json`.** Nunca escribas texto visible directo en un
   componente. → [05](05-i18n-y-textos.md)
2. **Colores solo vía tokens** (`bg-surface`, `text-muted`…). Nunca hex ni
   colores Tailwind por defecto en un componente. → [04](04-estilos-y-tema.md)
3. **Etiquetas y colores de estado/categoría** se centralizan en
   `lib/case-display.ts`. No los repitas.
4. **Server Component por defecto.** Agrega `"use client"` solo si necesitas
   estado/eventos. → [01](01-arquitectura.md)
5. **Protección de menores** (`isMinor`): es una regla de negocio sensible, no
   un detalle estético. Si tocas `CaseCard`/`CaseDetail`, no rompas el ocultado
   de nombre/foto/contacto. → [02](02-modelo-de-datos.md)
6. **Reutiliza `components/ui/`** antes de crear un primitivo nuevo.
7. **Lee la guía de Next 16** en `node_modules/next/dist/docs/` antes de escribir
   código nuevo de Next (rutas, params, route handlers cambiaron). → [`AGENTS.md`](../AGENTS.md)

## Trabajar en paralelo sin conflictos

La estructura está pensada para minimizar choques entre ramas:

- **Por pantalla:** cada feature vive en su carpeta (`components/buscar/`,
  `home/`…). Dos personas en pantallas distintas casi no se tocan.
- **Cuidado con los archivos "compartidos"** — son imanes de conflictos de
  merge. Coordínense si varias personas tocan a la vez:
  - `src/lib/i18n/es.json` (todos los textos)
  - `src/app/globals.css` (todo el tema)
  - `src/lib/types/index.ts` (el modelo)
  - `src/lib/mock/*.ts` (los datos)
- **Una rama por tarea.** La rama principal es `main`. Trabaja en una rama
  aparte y abre PR.
- **Verifica antes de subir:** `npm run lint` y `npm run build` deberían pasar.
  El build de TypeScript es tu red de seguridad: muchos errores de "olvidé
  actualizar el otro archivo acoplado" salen ahí.

## Estilo de commits

El historial usa prefijos tipo `feat:`, `style:`, `chore:`. Mantén esa línea
(Conventional Commits) para que el log sea legible.

## Mapa de la documentación

| Doc | Tema |
| --- | --- |
| [01-arquitectura.md](01-arquitectura.md) | visión general, carpetas, Server/Client, Next 16 |
| [02-modelo-de-datos.md](02-modelo-de-datos.md) | tipos, mocks, protección de menores, recetas |
| [03-auth-y-login.md](03-auth-y-login.md) | login simulado y cómo conectar Supabase Auth |
| [04-estilos-y-tema.md](04-estilos-y-tema.md) | tokens de color, tipografía, re-estilado |
| [05-i18n-y-textos.md](05-i18n-y-textos.md) | diccionario de textos, idiomas |
| [06-componentes-ui.md](06-componentes-ui.md) | catálogo de componentes |
| [07-roadmap-integraciones.md](07-roadmap-integraciones.md) | lo instalado pero no conectado |
