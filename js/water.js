/* =============================================================
   water.js  —  Cálculo e itinerario de hidratación
   Fórmula transparente basada en peso y actividad.
   ============================================================= */

/* Devuelve la meta de agua (litros) para una paciente en un día.
   Base: 35 ml por kg de peso corporal.
   Bono de entrenamiento: +500 ml en días de gimnasio (Lun–Vie).
   Redondeado a múltiplos de 250 ml (1 vaso). */
function metaAguaLitros(paciente, esDiaEntreno) {
  const base = paciente.pesoKg * 35;           // ml
  const bono = esDiaEntreno ? 500 : 0;         // ml
  const totalMl = Math.round((base + bono) / 250) * 250;
  return +(totalMl / 1000).toFixed(2);         // litros
}

/* Itinerario de hidratación repartido durante el día activo.
   Cada bloque tiene una hora sugerida y una fracción del total. */
const BLOQUES_AGUA = [
  { hora: "04:45", etiqueta: "Al despertar (pre-gimnasio)", frac: 0.10 },
  { hora: "06:00", etiqueta: "Durante el entrenamiento", frac: 0.12 },
  { hora: "07:15", etiqueta: "Con el desayuno", frac: 0.12 },
  { hora: "09:30", etiqueta: "Media mañana", frac: 0.12 },
  { hora: "12:00", etiqueta: "Con el almuerzo", frac: 0.14 },
  { hora: "14:30", etiqueta: "Media tarde", frac: 0.12 },
  { hora: "16:30", etiqueta: "Fin de jornada", frac: 0.12 },
  { hora: "18:30", etiqueta: "Antes de cenar / clase", frac: 0.10 },
  { hora: "20:00", etiqueta: "Cierre del día", frac: 0.06 },
];

/* Genera el itinerario en ml por bloque para una meta dada (litros). */
function itinerarioAgua(metaLitros) {
  const totalMl = metaLitros * 1000;
  return BLOQUES_AGUA.map((b) => ({
    ...b,
    ml: Math.round((totalMl * b.frac) / 50) * 50, // redondeo a 50 ml
  }));
}
