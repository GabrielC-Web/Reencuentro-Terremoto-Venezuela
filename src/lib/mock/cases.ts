import type { Case } from "@/lib/types";

// Fictional cases used across the app. No backend — imported directly.
// Minors: `name` is undefined, `description` is generic (no name revealed),
// and `identifyingMarks` carries identifiable physical details.
export const cases: Case[] = [
  // ── Adults ─────────────────────────────────────────────────────────────
  {
    id: "RVZ-4587",
    category: "adult",
    status: "searching",
    name: "María González Pérez",
    approximateAge: "34-38 años",
    lastSeenLocation: "Caracas, sector La Florida",
    approximateDate: "2026-06-18",
    description:
      "Estatura media, contextura delgada, cabello castaño largo. Vestía una blusa blanca y jeans azules al momento de la desaparición.",
    identifyingMarks: "Lunar visible sobre el labio superior derecho.",
    photo: undefined,
    reporterName: "José González",
    reporterContact: "+58 412 555 1187",
    reportedAt: "2026-06-19",
    isMinor: false,
  },
  {
    id: "RVZ-4612",
    category: "adult",
    status: "found_alive",
    name: "Luis Rodríguez Marcano",
    approximateAge: "41 años",
    lastSeenLocation: "Maracay, av. Las Delicias",
    approximateDate: "2026-06-17",
    description:
      "Hombre de complexión robusta, 1.80 m aprox., barba corta. Llevaba camisa a cuadros y botas de trabajo.",
    identifyingMarks: "Cicatriz en el antebrazo izquierdo.",
    photo: undefined,
    reporterName: "Carmen Marcano",
    reporterContact: "+58 414 555 9023",
    reportedAt: "2026-06-18",
    isMinor: false,
  },
  {
    id: "RVZ-4633",
    category: "adult",
    status: "in_hospital",
    name: "Daniela Suárez Rivas",
    approximateAge: "27 años",
    lastSeenLocation: "Valencia, urbanización San José",
    approximateDate: "2026-06-19",
    description:
      "Mujer joven, cabello negro recogido, estatura baja. Vestía ropa deportiva gris.",
    identifyingMarks: "Tatuaje de una golondrina en la muñeca derecha.",
    photo: undefined,
    reporterName: "Pedro Suárez",
    reporterContact: "+58 416 555 4471",
    reportedAt: "2026-06-20",
    isMinor: false,
  },

  // ── Elders ─────────────────────────────────────────────────────────────
  {
    id: "RVZ-4701",
    category: "elder",
    status: "searching",
    name: "Ramón Antonio Bermúdez",
    approximateAge: "70-75 años",
    lastSeenLocation: "Caracas, Petare zona baja",
    approximateDate: "2026-06-16",
    description:
      "Adulto mayor de cabello canoso, usa lentes y bastón. Vestía suéter beige y pantalón marrón.",
    identifyingMarks: "Camina con leve cojera en la pierna derecha.",
    photo: undefined,
    reporterName: "Gloria Bermúdez",
    reporterContact: "+58 412 555 2208",
    reportedAt: "2026-06-17",
    isMinor: false,
  },
  {
    id: "RVZ-4718",
    category: "elder",
    status: "in_shelter",
    name: "Carmen Rosa Villalobos",
    approximateAge: "68 años",
    lastSeenLocation: "Barquisimeto, centro",
    approximateDate: "2026-06-18",
    description:
      "Señora de baja estatura, cabello blanco corto. Vestía bata floreada azul.",
    identifyingMarks: "Marca de nacimiento en la mejilla izquierda.",
    photo: undefined,
    reporterName: "Andrea Villalobos",
    reporterContact: "+58 414 555 6634",
    reportedAt: "2026-06-19",
    isMinor: false,
  },
  {
    id: "RVZ-4729",
    category: "elder",
    status: "found_deceased",
    name: "Eduardo Linares Mota",
    approximateAge: "79 años",
    lastSeenLocation: "Caracas, El Valle",
    approximateDate: "2026-06-15",
    description:
      "Hombre mayor delgado, calvo, estatura media. Usaba audífono en el oído derecho.",
    identifyingMarks: "Cicatriz quirúrgica en el pecho.",
    photo: undefined,
    reporterName: "Mónica Linares",
    reporterContact: "+58 416 555 8890",
    reportedAt: "2026-06-16",
    isMinor: false,
  },

  // ── Minors (no name, identifying marks populated) ───────────────────────
  {
    id: "RVZ-4805",
    category: "minor",
    status: "searching",
    name: undefined,
    approximateAge: "6-8 años",
    lastSeenLocation: "Caracas, sector Catia",
    approximateDate: "2026-06-18",
    description:
      "Menor de contextura delgada, cabello castaño rizado. Vestía franela amarilla y short azul.",
    identifyingMarks: "Pequeña cicatriz en la ceja izquierda.",
    photo: undefined,
    reporterName: "Equipo Reencuentros",
    reporterContact: "+58 412 555 0001",
    reportedAt: "2026-06-19",
    isMinor: true,
  },
  {
    id: "RVZ-4811",
    category: "minor",
    status: "in_shelter",
    name: undefined,
    approximateAge: "3-4 años",
    lastSeenLocation: "Maracay, sector Caña de Azúcar",
    approximateDate: "2026-06-19",
    description:
      "Menor de baja estatura, cabello negro lacio. Llevaba pijama con estampado de estrellas.",
    identifyingMarks: "Lunar en la mejilla izquierda.",
    photo: undefined,
    reporterName: "Equipo Reencuentros",
    reporterContact: "+58 412 555 0002",
    reportedAt: "2026-06-20",
    isMinor: true,
  },
  {
    id: "RVZ-4827",
    category: "minor",
    status: "found_alive",
    name: undefined,
    approximateAge: "10-12 años",
    lastSeenLocation: "Valencia, sector La Isabelica",
    approximateDate: "2026-06-17",
    description:
      "Menor de estatura media, cabello castaño claro corto. Vestía uniforme escolar azul.",
    identifyingMarks: "Cicatriz pequeña en la barbilla y un diente frontal partido.",
    photo: undefined,
    reporterName: "Equipo Reencuentros",
    reporterContact: "+58 412 555 0003",
    reportedAt: "2026-06-18",
    isMinor: true,
  },

  // ── Pets ───────────────────────────────────────────────────────────────
  {
    id: "RVZ-4901",
    category: "pet",
    status: "searching",
    name: "Toby",
    approximateAge: "3 años",
    lastSeenLocation: "Caracas, sector Chacao",
    approximateDate: "2026-06-18",
    description:
      "Perro mestizo tamaño mediano, pelaje marrón con manchas blancas en el pecho. Llevaba collar rojo con placa.",
    identifyingMarks: "Oreja derecha caída, oreja izquierda erguida.",
    photo: undefined,
    reporterName: "Valentina Ortega",
    reporterContact: "+58 414 555 3312",
    reportedAt: "2026-06-19",
    isMinor: false,
  },
  {
    id: "RVZ-4912",
    category: "pet",
    status: "found_alive",
    name: "Michi",
    approximateAge: "2 años",
    lastSeenLocation: "Maracay, urbanización El Limón",
    approximateDate: "2026-06-17",
    description:
      "Gato atigrado gris, pelaje corto, ojos verdes. Sin collar al momento de la pérdida.",
    identifyingMarks: "Mancha blanca en forma de corbata bajo el cuello.",
    photo: undefined,
    reporterName: "Héctor Pacheco",
    reporterContact: "+58 416 555 7745",
    reportedAt: "2026-06-18",
    isMinor: false,
  },
  {
    id: "RVZ-4925",
    category: "pet",
    status: "in_shelter",
    name: "Luna",
    approximateAge: "5 años",
    lastSeenLocation: "Barquisimeto, sector Las Trinitarias",
    approximateDate: "2026-06-19",
    description:
      "Perra labrador color arena, tamaño grande, muy mansa. Llevaba collar azul sin placa.",
    identifyingMarks: "Cicatriz pequeña en la pata trasera izquierda.",
    photo: undefined,
    reporterName: "Gabriela Mendoza",
    reporterContact: "+58 412 555 1199",
    reportedAt: "2026-06-20",
    isMinor: false,
  },

  // ── Reported by the mock signed-in user (see lib/mock/user.ts) ──────────
  // These give the profile's "Mis reportes" section content to display.
  {
    id: "RVZ-4950",
    category: "adult",
    status: "searching",
    name: "Andrés Martínez Salas",
    approximateAge: "45 años",
    lastSeenLocation: "Caracas, sector Los Palos Grandes",
    approximateDate: "2026-06-18",
    description:
      "Hombre de estatura media, cabello negro con canas, contextura delgada. Vestía camisa azul y pantalón de vestir gris.",
    identifyingMarks: "Cicatriz pequeña sobre la ceja derecha.",
    photo: undefined,
    reporterName: "Karla Martínez",
    reporterContact: "+58 414 555 7781",
    reportedAt: "2026-06-19",
    isMinor: false,
  },
  {
    id: "RVZ-4951",
    category: "pet",
    status: "found_alive",
    name: "Canela",
    approximateAge: "4 años",
    lastSeenLocation: "Caracas, sector Los Palos Grandes",
    approximateDate: "2026-06-19",
    description:
      "Perra mestiza color canela, tamaño mediano, muy juguetona. Llevaba collar verde con placa.",
    identifyingMarks: "Mancha blanca en la pata delantera derecha.",
    photo: undefined,
    reporterName: "Karla Martínez",
    reporterContact: "+58 414 555 7781",
    reportedAt: "2026-06-20",
    isMinor: false,
  },
];

/** Find a single case by its public id (e.g. "RVZ-4587"). */
export function getCaseById(id: string): Case | undefined {
  return cases.find((c) => c.id === id);
}

/** Most recent cases first, limited to `count`. */
export function getRecentCases(count = 4): Case[] {
  return [...cases]
    .sort((a, b) => b.reportedAt.localeCompare(a.reportedAt))
    .slice(0, count);
}

/**
 * Cases reported by a given person, most recent first.
 *
 * TODO(auth): this matches on `reporterName` as a mock stand-in. The real
 * implementation should query by the authenticated user's id, not their name.
 */
export function getCasesByReporter(reporterName: string): Case[] {
  return cases
    .filter((c) => c.reporterName === reporterName)
    .sort((a, b) => b.reportedAt.localeCompare(a.reportedAt));
}
