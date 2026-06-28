# Roadmap e integraciones pendientes

> Para qué sirve este documento: saber qué **dependencias ya están instaladas
> pero todavía NO conectadas**, y por dónde empezar cada integración. Es el mapa
> de "lo que falta".

## Estado de un vistazo

| Integración | Paquetes instalados | ¿Cableado? | Andamiaje presente |
| --- | --- | --- | --- |
| Datos reales (Supabase) | `@supabase/supabase-js`, `@supabase/ssr` | ❌ No | `supabase/config.toml` |
| Login Google (Supabase Auth) | (los de arriba) | ❌ No | `AuthGate`, marcadores `TODO(auth)` |
| Mapa / mapa de calor | `leaflet`, `leaflet.heat`, `@types/leaflet` | ❌ No | — |
| App instalable (PWA) | `serwist`, `@serwist/next` | ❌ No | — |
| Compresión de imágenes | `browser-image-compression` | ❌ No | subida local en `ReportForm` |

> Cómo verificarlo tú mismo: una búsqueda de `supabase`/`leaflet`/`serwist` en
> `src/` hoy solo aparece en **comentarios**, no en código ejecutable.

> ⚠️ **Recordatorio transversal:** este proyecto usa **Next.js 16**, que tiene
> cambios de API respecto a versiones previas. Para *cualquiera* de estas
> integraciones, lee primero la guía correspondiente en
> `node_modules/next/dist/docs/` (lo exige [`AGENTS.md`](../AGENTS.md)). Mucho
> tutorial de internet asume una versión anterior de Next.

## 1. Supabase (datos + auth + storage)

Es la integración grande. Ya hay `supabase/config.toml` con auth, storage y db
configurados para desarrollo local.

- **Datos:** reemplazar los mocks por consultas. Estrategia en
  [02-modelo-de-datos.md](02-modelo-de-datos.md#migrar-de-mocks-a-supabase-resumen).
- **Auth (Google):** pasos detallados en
  [03-auth-y-login.md](03-auth-y-login.md#plan-de-integración-con-supabase-auth).
- **Storage:** el bucket de Supabase Storage es el destino natural para las
  fotos/videos del `ReportForm` (hoy solo se previsualizan en el navegador).
- **Seguridad (RLS):** la protección de menores debe vivir también en políticas
  de base de datos, no solo en la UI. Ver la nota en
  [02-modelo-de-datos.md](02-modelo-de-datos.md#migrar-de-mocks-a-supabase-resumen).

Primeros archivos a crear (sugerencia de convención):
`src/lib/supabase/client.ts`, `src/lib/supabase/server.ts`,
`app/auth/callback/route.ts`, y un `.env.local` (ya ignorado por git).

## 2. Mapa de calor (Leaflet)

`leaflet` + `leaflet.heat` sugieren la intención de un **mapa de zonas con más
reportes**. Nada de esto existe aún en `src/`.

Puntos a tener en cuenta cuando se implemente:
- Leaflet toca el DOM/`window`, así que el mapa debe ir en un **Client
  Component** (`"use client"`) y normalmente cargarse de forma diferida para no
  romper el render del servidor.
- El CSS de Leaflet hay que importarlo.
- La fuente de los puntos serán las coordenadas de los casos — hoy `Case` solo
  tiene `lastSeenLocation` como **texto libre**, no lat/long. Habría que añadir
  coordenadas al modelo (ver [02-modelo-de-datos.md](02-modelo-de-datos.md)).

## 3. PWA / app instalable (Serwist)

`serwist` + `@serwist/next` son para convertir la app en **instalable y con
soporte offline** (service worker).

Hoy [`next.config.ts`](../next.config.ts) está **vacío** (sin el wrapper de
Serwist) y no hay service worker ni manifest. Integrarlo implica configurar
`@serwist/next` en `next.config.ts`, crear el service worker y un
`manifest`. Sigue la doc de Serwist **y** verifica compatibilidad con Next 16.

## 4. Compresión de imágenes

`browser-image-compression` está pensado para **comprimir la foto en el
navegador antes de subirla** (ahorra ancho de banda, útil en zonas de desastre
con mala conexión). Encaja en
[`ReportForm`](../src/components/reportar/ReportForm.tsx), en `handleFile`,
justo antes de subir a Supabase Storage. Hoy ese flujo solo previsualiza el
archivo localmente.

## Datos "fijos" que deberán volverse reales

Aparte de las integraciones, hay valores hardcodeados que hoy son de demo:

- **Cifras de la home** (`247`, `38`, `12`) en
  [`QuickStats`](../src/components/home/QuickStats.tsx) — deben calcularse de los
  datos reales.
- **Envío del formulario** en `ReportForm` — hoy no persiste nada.
- **"Contactar reportante"** en `CaseDetail` — hoy muestra un `alert()` con el
  teléfono mock.

## Relacionado

- [[02-modelo-de-datos]] · [[03-auth-y-login]] · [[CONTRIBUTING]]
