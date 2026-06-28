import type { LibraryResource } from "@/lib/types";

// Fictional humanitarian resources. Split between people who are searching
// and people who were reported (and may be at a shelter/hospital).
export const resources: LibraryResource[] = [
  // ── For searchers ───────────────────────────────────────────────────────
  {
    id: "REC-001",
    type: "search_center",
    name: "Centro de Registro Nacional de Personas",
    address: "Caracas, Parque Central, Torre Este, planta baja",
    contact: "0800-BUSCAR-1",
    forAudience: "searcher",
    active: true,
    notes: "Atención de 7:00 a.m. a 7:00 p.m. todos los días.",
  },
  {
    id: "REC-002",
    type: "connectivity",
    name: "Línea de Información de Emergencia",
    address: "Atención telefónica nacional",
    contact: "0800-INFO-911",
    forAudience: "searcher",
    active: true,
    notes: "Reporta y consulta el estado de un caso por teléfono.",
  },
  {
    id: "REC-003",
    type: "search_center",
    name: "Punto de Coordinación de Búsqueda — Maracay",
    address: "Maracay, Estadio Hermanos Ghersi, acceso principal",
    contact: "+58 243 555 0101",
    forAudience: "searcher",
    active: true,
    notes: "Coordina con brigadas de rescate de la región central.",
  },
  {
    id: "REC-004",
    type: "search_center",
    name: "Mesa de Atención a Familiares — Valencia",
    address: "Valencia, Polideportivo Misael Delgado",
    contact: "+58 241 555 0202",
    forAudience: "searcher",
    active: false,
    notes: "Temporalmente cerrado por reubicación.",
  },

  // ── For people who were reported ─────────────────────────────────────────
  {
    id: "REC-101",
    type: "shelter",
    name: "Albergue Comunitario La Esperanza",
    address: "Caracas, Liceo Andrés Bello, sector San Bernardino",
    contact: "+58 212 555 0303",
    forAudience: "reported",
    active: true,
    notes: "Cuenta con alimentos, agua potable y atención psicológica.",
  },
  {
    id: "REC-102",
    type: "hospital",
    name: "Centro Médico de Campaña Central",
    address: "Maracay, terrenos de la Base Aérea, módulo 3",
    contact: "+58 243 555 0404",
    forAudience: "reported",
    active: true,
    notes: "Atención de heridos y registro de personas hospitalizadas.",
  },
  {
    id: "REC-103",
    type: "supply_center",
    name: "Punto de Distribución de Alimentos — El Valle",
    address: "Caracas, Cancha Deportiva El Valle",
    contact: undefined,
    forAudience: "reported",
    active: true,
    notes: "Entrega de comida y kits de higiene de 9:00 a.m. a 1:00 p.m.",
  },
  {
    id: "REC-104",
    type: "shelter",
    name: "Albergue Temporal Los Samanes",
    address: "Barquisimeto, Gimnasio Cubierto Las Trinitarias",
    contact: "+58 251 555 0505",
    forAudience: "reported",
    active: true,
    notes: "Refugio con insumos básicos y conexión a internet.",
  },
];

/** Resources relevant for people who are searching. */
export function getSearcherResources(): LibraryResource[] {
  return resources.filter(
    (r) => r.forAudience === "searcher" || r.forAudience === "both",
  );
}

/** Resources relevant for people who were reported. */
export function getReportedResources(): LibraryResource[] {
  return resources.filter(
    (r) => r.forAudience === "reported" || r.forAudience === "both",
  );
}
