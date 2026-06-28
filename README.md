# Reencuentros Venezuela

Plataforma humanitaria para centralizar **reportes y búsquedas de personas y
mascotas** tras el terremoto de Venezuela (junio 2026).

> ⚠️ **Estado actual: frontend de demostración.** Hoy todos los datos son
> **ficticios** (viven en archivos `.ts`) y el login está **simulado**. Hay
> dependencias instaladas (Supabase, Leaflet, Serwist…) que **aún no están
> conectadas** — son andamiaje para el futuro. Ver
> [docs/07-roadmap-integraciones.md](docs/07-roadmap-integraciones.md).

## Inicio rápido

```bash
npm install
npm run dev      # http://localhost:3000
```

Otros comandos: `npm run build` · `npm run start` · `npm run lint`
Requisitos: Node.js 18.18+ (recomendado 20+).

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
lucide-react · i18n ligero basado en diccionario (`es.json`).

## 📚 Documentación

Este proyecto fue construido para **ser continuado por otras personas** (cambiar
el modelo de datos, integrar login, re-estilar…). La documentación vive en
[`docs/`](docs/) y explica cómo alterar cada pieza:

| Doc | ¿Cuándo leerlo? |
| --- | --- |
| [01 · Arquitectura](docs/01-arquitectura.md) | Empieza aquí. Cómo está armado y dónde vive cada cosa. |
| [02 · Modelo de datos](docs/02-modelo-de-datos.md) | Cambiar campos, estados, categorías; protección de menores. |
| [03 · Auth y login](docs/03-auth-y-login.md) | Conectar el login real (Supabase / Google). |
| [04 · Estilos y tema](docs/04-estilos-y-tema.md) | Cambiar colores, fuente, redondeos. |
| [05 · Textos e i18n](docs/05-i18n-y-textos.md) | Editar cualquier texto; agregar idiomas. |
| [06 · Componentes](docs/06-componentes-ui.md) | Catálogo de piezas de UI reutilizables. |
| [07 · Roadmap e integraciones](docs/07-roadmap-integraciones.md) | Lo instalado pero aún no conectado. |
| [CONTRIBUTING](docs/CONTRIBUTING.md) | **Trabajar en equipo** + tabla "quiero cambiar X → ve aquí". |

¿Vas a cambiar algo concreto? Salta directo a la tabla
[**"Quiero cambiar X"**](docs/CONTRIBUTING.md#quiero-cambiar-x--ve-a-aquí).

## Estructura del proyecto (resumen)

```
src/
  app/         Rutas (App Router): home, buscar, reportar, biblioteca, perfil
  components/  UI agrupada por función (layout, ui, home, buscar, reportar, biblioteca)
  lib/         Datos y lógica: types, mock, i18n, case-display, utils
```

Mapa detallado en [docs/01-arquitectura.md](docs/01-arquitectura.md).

## Convenciones que debes conocer

- **Textos** solo en `src/lib/i18n/es.json` — nunca escritos a mano en componentes.
- **Colores** solo vía tokens del tema en `src/app/globals.css` — nunca hex crudos.
- **Server Components por defecto**; `"use client"` solo donde hay interactividad.
- **Next.js 16 difiere de versiones previas** — lee la guía en
  `node_modules/next/dist/docs/` antes de escribir código nuevo de Next (ver
  [`AGENTS.md`](AGENTS.md)).

## Aclaración

Todos los nombres, casos y recursos son **ficticios** y sirven solo para
demostración de la interfaz.
