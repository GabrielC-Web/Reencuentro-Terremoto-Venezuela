# Auth y login

> Para qué sirve este documento: entender cómo está **simulado** el login hoy y
> exactamente **qué cambiar para conectar Supabase Auth** (Google).

## Estado actual: login simulado

**No hay autenticación real.** El flujo está "cableado" visualmente pero no
toca ningún servidor:

- Hay un usuario ficticio fijo en
  [`lib/mock/user.ts`](../src/lib/mock/user.ts) → `MOCK_USER` (Karla Martínez).
- El componente [`AuthGate`](../src/components/reportar/AuthGate.tsx) es un
  modal que tapa la pantalla con un botón "Continuar con Google".
- Al pulsar ese botón, **no se llama a Google**: simplemente se setea estado
  local (`useState`) con el usuario mock y se deja ver la pantalla.

### Dónde se usa el muro de login

Dos pantallas están "detrás" del `AuthGate`:

| Pantalla | Archivo | Qué desbloquea |
| --- | --- | --- |
| Reportar | [`app/reportar/page.tsx`](../src/app/reportar/page.tsx) | el formulario de reporte |
| Perfil | [`app/perfil/page.tsx`](../src/app/perfil/page.tsx) | datos de cuenta + "mis reportes" |

Ambas siguen el mismo patrón:

```tsx
const [user, setUser] = useState<...>(null);   // sesión simulada
if (!user) {
  return <AuthGate onLogin={() => setUser(MOCK_USER)} onCancel={...} />;
}
// ...pantalla protegida...
```

> Consecuencia importante: como la "sesión" es `useState`, **se pierde al
> recargar** y **no se comparte entre pantallas**. Esto es esperado en la demo;
> desaparece al integrar Supabase.

## Cómo encontrar todo lo que hay que cambiar

Busca en el código el marcador:

```
TODO(auth):
```

Cada uno señala una línea que debe migrar al login real. Hoy están en:

- [`lib/mock/user.ts`](../src/lib/mock/user.ts) — el usuario debe venir de la
  sesión (`supabase.auth.getUser()`), no de una constante.
- [`app/perfil/page.tsx`](../src/app/perfil/page.tsx) — derivar `user` de la
  sesión real; el sign-out debe llamar a `supabase.auth.signOut()`.
- [`lib/mock/cases.ts`](../src/lib/mock/cases.ts) → `getCasesByReporter()` —
  hoy filtra por **nombre** (`reporterName`); debe filtrar por el **id** del
  usuario autenticado.

## Plan de integración con Supabase Auth

Las dependencias ya están instaladas (`@supabase/ssr`, `@supabase/supabase-js`)
y existe [`supabase/config.toml`](../supabase/config.toml). Falta el código.

> ⚠️ Antes de escribir clientes de Supabase con Next 16, lee la guía de Next en
> `node_modules/next/dist/docs/` (la integración de `@supabase/ssr` depende de
> cómo Next maneja cookies/headers, que cambió respecto a versiones anteriores).

### Pasos sugeridos

1. **Variables de entorno.** Crea `.env.local` (ya está en `.gitignore`) con la
   URL y la clave anónima de tu proyecto Supabase. **No** comitees claves.

2. **Clientes de Supabase.** Crea los helpers de `@supabase/ssr`:
   - uno para Server Components / rutas,
   - uno para Client Components (navegador).
   Convención sugerida: `src/lib/supabase/server.ts` y
   `src/lib/supabase/client.ts`.

3. **Proveedor Google.** Habilítalo en el panel de Supabase y en
   `[auth.external.google]` de `config.toml`. Configura las URLs de redirect
   (ya hay `site_url` apuntando a `http://127.0.0.1:3000`).

4. **Ruta de callback OAuth.** Crea la ruta que intercambia el código por
   sesión (típicamente `app/auth/callback/route.ts`). Revisa la guía de Next 16
   para el formato de Route Handlers en esta versión.

5. **Reemplaza el muro simulado.** En `reportar` y `perfil`:
   - en vez de `useState`, lee la sesión real;
   - el botón del `AuthGate` debe disparar
     `supabase.auth.signInWithOAuth({ provider: "google" })`;
   - protege también del lado servidor (no confíes solo en ocultar la UI).

6. **Sustituye el usuario.** Borra `MOCK_USER` y deriva nombre/email/fecha de la
   sesión. Cambia `getCasesByReporter(name)` por una consulta filtrada por el
   `id` del usuario.

### El componente `AuthGate` probablemente se reutiliza tal cual

`AuthGate` ya está bien desacoplado: recibe `onLogin` y `onCancel` como props.
Para integrarlo, basta con pasarle un `onLogin` que dispare el OAuth real, en
vez del que setea el mock. Su `title`/`message` son configurables por prop
(perfil ya los sobreescribe), así que sirve para cualquier pantalla protegida.

## Relacionado

- [[02-modelo-de-datos]] — `getCasesByReporter` y el id del usuario
- [[07-roadmap-integraciones]] — Supabase end-to-end (datos + auth + storage)
