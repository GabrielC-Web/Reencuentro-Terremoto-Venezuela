# Textos e i18n

> Para qué sirve este documento: cambiar **cualquier texto visible** de la app y
> entender cómo se agregaría otro idioma.

## Principio: ningún texto vive en los componentes

Todas las cadenas que el usuario ve están en **un solo archivo**:
[`src/lib/i18n/es.json`](../src/lib/i18n/es.json). Los componentes nunca
escriben texto literal; lo leen del diccionario `dict`.

```tsx
import { dict } from "@/lib/i18n/config";

<h1>{dict.home.heroTitle}</h1>     // ✅ así
<h1>Juntos te encontramos</h1>     // ❌ nunca así
```

Esto permite revisar/corregir toda la copia en un lugar y, más adelante,
traducir sin tocar componentes.

## Cómo cambiar un texto

1. Encuentra la clave. Si ves `{dict.home.heroTitle}` en un componente, abre
   `es.json` y busca `home` → `heroTitle`.
2. Edita el valor (el texto a la derecha de los dos puntos).
3. Listo. No hay que tocar el componente.

> Tip para buscar al revés: si ves un texto en pantalla y no sabes su clave,
> busca ese texto dentro de `es.json`.

## Mapa del diccionario (claves de primer nivel)

| Clave | Contenido |
| --- | --- |
| `app` | nombre y eslogan de la marca |
| `nav` | etiquetas de la navegación inferior |
| `common` | textos compartidos ("Volver", "opcional", "Reportado el"…) |
| `category` | nombres de las categorías (adult/elder/minor/pet) |
| `status` | nombres de los estados de un caso |
| `resourceType` | nombres de los tipos de recurso |
| `home` | textos de la home (hero, estadísticas, casos recientes) |
| `report` | formulario de reporte y muro de login |
| `search` | búsqueda, filtros, título genérico de menores |
| `detail` | ficha de detalle, banner de menores, formulario de verificación |
| `library` | biblioteca de recursos y sus pestañas |
| `profile` | pantalla de perfil y su muro de login |

## ⚠️ Acoplamiento clave: enums ↔ etiquetas

Las secciones `category`, `status` y `resourceType` del diccionario **no son
textos sueltos**: sus claves deben coincidir exactamente con los valores de los
tipos en [`lib/types/index.ts`](../src/lib/types/index.ts).

```
CaseStatus = "searching" | "found_alive" | ...
                  │              │
es.json → status: { "searching": "En búsqueda", "found_alive": "...", ... }
```

El puente entre ambos es [`lib/case-display.ts`](../src/lib/case-display.ts),
que hace `dict.status[status]`. Por eso, **si agregas un estado o categoría
nuevo, tienes que agregar también su entrada aquí** (ver la receta en
[02-modelo-de-datos.md](02-modelo-de-datos.md#recetas-cómo-cambiar-el-modelo)).

## Cómo funciona por dentro (config.ts)

[`lib/i18n/config.ts`](../src/lib/i18n/config.ts) es minimalista:

- Importa `es.json` y lo expone como `dict` (el diccionario activo).
- Define el tipo `Dictionary` a partir del JSON, así que **el autocompletado y
  los errores de TypeScript salen solos**: si escribes `dict.home.heroTitel`
  (con error), TS te lo marca.
- `getDictionary(locale)` existe para el futuro multi-idioma, pero hoy solo hay
  un locale (`es`).

Como el JSON se empaqueta en el bundle, `dict` funciona igual en Server y en
Client Components, sin `fetch` ni `async`.

## Agregar un idioma (ej. inglés)

Hoy `es` es el único locale, pero la estructura ya está lista:

1. Crea `src/lib/i18n/en.json` con **las mismas claves** que `es.json`,
   traducidas. (Como `Dictionary` se infiere de `es.json`, mantener las mismas
   claves es obligatorio; TS te ayudará.)
2. Regístralo en `config.ts`: agrégalo a `locales` y a `dictionaries`.
3. La parte de verdad: hoy `dict` es **una constante con el locale por
   defecto**. Para cambiar de idioma en runtime hay que decidir una estrategia
   (segmento `[locale]` en la URL al estilo App Router, o un contexto/preferencia
   de usuario) y hacer que los componentes llamen a `getDictionary(locale)` en
   vez de usar la constante `dict`. Ese refactor es el grueso del trabajo; el
   andamiaje de archivos ya está hecho.

## Nota sobre fechas

Las fechas no pasan por el diccionario: se formatean con `formatDate()` en
[`lib/utils.ts`](../src/lib/utils.ts), que usa `toLocaleDateString("es-VE", …)`.
Si agregas idiomas, ese locale (`"es-VE"`) también debería volverse dinámico.

## Relacionado

- [[02-modelo-de-datos]] — los enums que estas etiquetas traducen
- [[04-estilos-y-tema]] — el otro "archivo único" de configuración (colores)
