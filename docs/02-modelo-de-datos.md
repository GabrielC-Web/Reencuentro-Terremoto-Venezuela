# Modelo de datos

> Para qué sirve este documento: entender **qué forma tienen los datos** y
> **cómo cambiarlos** — agregar un campo, cambiar un estado, o reemplazar los
> mocks por una base de datos real.

## Las dos entidades

Todo el dominio son dos tipos, definidos en
[`src/lib/types/index.ts`](../src/lib/types/index.ts):

- **`Case`** — una persona o mascota reportada.
- **`LibraryResource`** — un recurso humanitario (refugio, hospital, centro de
  búsqueda…).

Y cuatro "enums" (uniones de strings) que clasifican:

| Tipo | Valores | Dónde se usa |
| --- | --- | --- |
| `Category` | `adult`, `elder`, `minor`, `pet` | tipo de caso |
| `CaseStatus` | `searching`, `found_alive`, `found_deceased`, `in_shelter`, `in_hospital` | estado del caso |
| `ResourceType` | `shelter`, `supply_center`, `hospital`, `connectivity`, `search_center` | tipo de recurso |
| `ResourceAudience` | `searcher`, `reported`, `both` | a quién sirve el recurso |

## Anatomía de un `Case`

```ts
interface Case {
  id: string;              // "RVZ-4587" — id público visible
  category: Category;      // adult | elder | minor | pet
  status: CaseStatus;      // searching | found_alive | ...
  name?: string;           // ⚠️ ausente para menores (ver abajo)
  approximateAge?: string; // texto libre: "65-70 años"
  lastSeenLocation: string;
  approximateDate: string; // ISO "YYYY-MM-DD"
  description: string;
  identifyingMarks?: string; // señas físicas (clave para menores sin nombre)
  photo?: string;          // URL; si falta, se muestra un ícono placeholder
  reporterName: string;
  reporterContact: string; // ⚠️ no se revela hasta verificar identidad
  reportedAt: string;      // ISO "YYYY-MM-DD"
  isMinor: boolean;        // gobierna la protección de menores
}
```

### ⚠️ Regla de negocio: protección de menores

Esto **no es cosmético, es el punto más sensible de la app**. Cuando
`isMinor === true`:

- **Nunca** se muestra `name` ni `photo` en alta resolución. La UI muestra un
  título genérico (`dict.search.minorTitle`, "Menor de edad") en su lugar.
- El detalle **no** revela `reporterName` ni `reporterContact`. En su lugar
  pide verificación de identidad mediante `MinorRestrictionGate`.
- Por eso en los datos mock los menores tienen `name: undefined` y apoyan la
  identificación en `identifyingMarks`.

Dónde está implementada esta regla (si cambias el modelo, revísalos todos):

- [`components/buscar/CaseCard.tsx`](../src/components/buscar/CaseCard.tsx) —
  `title = item.isMinor ? dict.search.minorTitle : item.name`
- [`components/buscar/CaseDetail.tsx`](../src/components/buscar/CaseDetail.tsx) —
  oculta foto, datos de contacto y muestra `MinorRestrictionGate`
- [`components/buscar/MinorRestrictionGate.tsx`](../src/components/buscar/MinorRestrictionGate.tsx)

## Dónde viven los datos hoy (mocks)

| Archivo | Exporta | Helpers |
| --- | --- | --- |
| [`lib/mock/cases.ts`](../src/lib/mock/cases.ts) | `cases: Case[]` | `getCaseById`, `getRecentCases`, `getCasesByReporter` |
| [`lib/mock/library.ts`](../src/lib/mock/library.ts) | `resources: LibraryResource[]` | `getSearcherResources`, `getReportedResources` |
| [`lib/mock/user.ts`](../src/lib/mock/user.ts) | `MOCK_USER` | — (ver [03-auth-y-login.md](03-auth-y-login.md)) |

Las páginas **importan estos arrays directamente**. No hay capa de red.

## Recetas: cómo cambiar el modelo

### Agregar un campo a `Case` (ej. `bloodType`)

1. Añádelo a la interfaz en [`lib/types/index.ts`](../src/lib/types/index.ts)
   (márcalo `?` si es opcional, para no romper los datos existentes).
2. TypeScript te marcará en rojo dónde haga falta. Llena el campo en los objetos
   de [`lib/mock/cases.ts`](../src/lib/mock/cases.ts) si es obligatorio.
3. Muéstralo donde corresponda (`CaseCard`, `CaseDetail`) y agrega su etiqueta
   al diccionario [`lib/i18n/es.json`](../src/lib/i18n/es.json) (ver
   [05](05-i18n-y-textos.md)). No escribas el texto a mano.

### Agregar un valor de estado o categoría (ej. nuevo `CaseStatus`)

Estos valores están **acoplados en tres lugares**. Si agregas uno y olvidas
otro, TypeScript te avisará (los `Record<…>` exigen todas las claves):

1. **El tipo** — agrega el valor en [`lib/types/index.ts`](../src/lib/types/index.ts).
2. **La etiqueta** — agrega su traducción en `status` / `category` dentro de
   [`lib/i18n/es.json`](../src/lib/i18n/es.json).
3. **El color** (solo estados) — agrega su `BadgeVariant` en `statusVariant`
   dentro de [`lib/case-display.ts`](../src/lib/case-display.ts).

Si quieres que aparezca como filtro rápido en la búsqueda, agrégalo también a
`statusOptions`/`categoryOptions` en
[`components/buscar/FilterBar.tsx`](../src/components/buscar/FilterBar.tsx).

### Cambiar los datos de ejemplo

Edita directamente los arrays en `lib/mock/`. Son datos ficticios de
demostración; cámbialos libremente para probar la UI.

## Migrar de mocks a Supabase (resumen)

> Detalle completo en [07-roadmap-integraciones.md](07-roadmap-integraciones.md).
> Aquí solo la estrategia desde el modelo de datos.

La idea es **no cambiar los tipos**: `Case` y `LibraryResource` siguen siendo el
contrato. Solo cambia *de dónde salen*.

1. Crea las tablas en Supabase que reflejen `Case` y `LibraryResource`.
2. Reemplaza cada `import { cases } from "@/lib/mock/cases"` por una consulta a
   Supabase que devuelva `Case[]`. Mantén la **misma firma** en los helpers
   (`getCaseById(id): Promise<Case | undefined>`, etc.) para que las páginas
   apenas cambien.
3. Aplica la protección de menores **también en el servidor / RLS**: hoy se
   confía en que el cliente no muestre el nombre, pero con datos reales el campo
   `name` y `reporterContact` de un menor **no deberían salir** de la base de
   datos hacia el público. Trátalo como requisito de seguridad, no de UI.

## Relacionado

- [[03-auth-y-login]] — el usuario y "mis reportes"
- [[05-i18n-y-textos]] — etiquetas acopladas a los enums
- [[07-roadmap-integraciones]] — conectar Supabase
