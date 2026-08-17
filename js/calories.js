/* =============================================================
   calories.js  —  Sistema de conteo de calorías
   Cada comida del menú tiene kcal por persona (menus.js).
   El presupuesto diario = meta de la medición + calorías quemadas
   en la actividad física (que la usuaria ingresa o sube por foto).
   Consumidas = suma de las kcal de las comidas marcadas.
   Restantes = presupuesto − consumidas.
   ============================================================= */

/* Slots de comida contabilizables (coincide con MEAL_SLOTS de app.js). */
const SLOTS_KCAL = ["preworkout", "desayuno", "meriendaAM", "almuerzo", "meriendaPM", "cena"];

/* Meta base recomendada por la medición. */
function kcalMeta(personaId) {
  return PACIENTES[personaId]?.medicion?.kcalRecomendadas || 0;
}

/* Total planificado del día (todas las comidas del menú, marcadas o no). */
function kcalPlanDia(nombreDia, personaId) {
  const menu = MENU_SEMANAL.find((m) => m.dia === nombreDia) || MENU_SEMANAL[0];
  return SLOTS_KCAL.reduce((t, s) => t + (menu[s]?.kcal?.[personaId] || 0), 0);
}

/* Calorías ya consumidas (solo comidas marcadas). */
function kcalConsumidas(fechaISO, nombreDia, personaId) {
  const dia = registroDia(fechaISO);
  const menu = MENU_SEMANAL.find((m) => m.dia === nombreDia) || MENU_SEMANAL[0];
  return SLOTS_KCAL.reduce(
    (t, s) => t + (dia.comidas?.[s] ? menu[s]?.kcal?.[personaId] || 0 : 0),
    0
  );
}

/* Calorías quemadas registradas por la usuaria (actividad física). */
function kcalQuemadas(fechaISO, personaId) {
  const dia = registroDia(fechaISO);
  return Number(dia.quemadas?.[personaId]) || 0;
}

/* Presupuesto del día = meta + quemadas.
   Al quemar más, se puede comer un poco más manteniendo el déficit. */
function kcalPresupuesto(fechaISO, personaId) {
  return kcalMeta(personaId) + kcalQuemadas(fechaISO, personaId);
}

/* Calorías que quedan disponibles hoy. */
function kcalRestantes(fechaISO, nombreDia, personaId) {
  return kcalPresupuesto(fechaISO, personaId) - kcalConsumidas(fechaISO, nombreDia, personaId);
}
