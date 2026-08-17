/* =============================================================
   strength.js  —  Recomendación inteligente de peso (cargas)
   Calcula un peso de INICIO orientativo por ejercicio y persona a
   partir de sus mediciones (peso corporal, masa muscular, % grasa
   y puntuación física) y propone una regla de progresión segura.
   Los pesos registrados se guardan en su propia clave (no por día)
   para poder llevar el historial de cada persona.
   ⚠️ Orientativo: la técnica manda. Ante dudas, consulten a su
   entrenador/a. Suban de peso poco a poco.
   ============================================================= */

const STORAGE_PESOS = "planNutricional.pesos.v1";

/* Patrón de movimiento por ejercicio (solo los que llevan carga
   externa recomendable). Los que no aparecen usan peso corporal,
   ligas o son cardio/pilates y no muestran sugerencia de kg. */
const PATRON_EJERCICIO = {
  // Tren inferior
  "gym-lun-1": "sentadilla_barra",
  "gym-lun-2": "prensa",
  "gym-lun-3": "bisagra",
  "gym-lun-4": "zancada",
  "gym-lun-5": "ext_cuadriceps",
  "gym-lun-6": "curl_femoral",
  "gym-lun-7": "pantorrilla",
  "gym-mar-1": "goblet",
  "gym-mar-4": "bisagra",
  "gym-vie-1": "bisagra",
  "gym-vie-2": "sentadilla_manc",
  "gym-vie-3": "bisagra",
  "gym-vie-5": "abduccion",
  "gym-vie-7": "zancada",
  "casa-fb-1": "goblet",
  "casa-fb-4": "bisagra",
  "casa-pg-1": "sentadilla_manc",
  "casa-pg-2": "zancada",
  "casa-pg-3": "bisagra",
  "casa-pg-7": "pantorrilla",
  // Tren superior
  "gym-mar-2": "press_pecho_manc",
  "gym-mar-3": "remo_manc",
  "gym-mar-5": "press_hombro",
  "gym-mie-1": "press_banca_barra",
  "gym-mie-2": "press_pecho_manc",
  "gym-mie-3": "aperturas",
  "gym-mie-6": "triceps",
  "gym-jue-1": "jalon",
  "gym-jue-2": "remo_polea",
  "gym-jue-3": "remo_barra",
  "gym-jue-4": "pullover",
  "gym-jue-6": "curl_biceps",
  "casa-fb-2": "press_pecho_manc",
  "casa-fb-3": "remo_manc",
  "casa-fb-5": "press_hombro",
  "casa-fb-6": "curl_biceps",
  "casa-bt-1": "press_hombro",
  "casa-bt-2": "curl_biceps",
  "casa-bt-4": "remo_manc",
  "casa-bt-5": "lateral",
};

/* Config por patrón:
   frac       = fracción del peso corporal para una serie de trabajo (~12 reps)
   unidad     = "total" (carga total: barra/máquina) | "mancuerna" (por mano)
                | "implemento" (una sola pesa: kettlebell/mancuerna)
   incremento = subida sugerida al progresar (kg)
   min        = carga mínima razonable (kg)
   rango      = rango de repeticiones objetivo (texto) */
const PATRONES_FUERZA = {
  sentadilla_barra: { frac: 0.40, unidad: "total", incremento: 2.5, min: 10, rango: "10–12" },
  sentadilla_manc:  { frac: 0.20, unidad: "implemento", incremento: 2, min: 6, rango: "12–15" },
  prensa:           { frac: 1.00, unidad: "total", incremento: 5, min: 20, rango: "12" },
  bisagra:          { frac: 0.50, unidad: "total", incremento: 2.5, min: 10, rango: "10–12" },
  goblet:           { frac: 0.18, unidad: "implemento", incremento: 2, min: 6, rango: "12" },
  zancada:          { frac: 0.10, unidad: "mancuerna", incremento: 1, min: 3, rango: "12 x pierna" },
  ext_cuadriceps:   { frac: 0.30, unidad: "total", incremento: 2.5, min: 10, rango: "15" },
  curl_femoral:     { frac: 0.22, unidad: "total", incremento: 2.5, min: 7, rango: "15" },
  pantorrilla:      { frac: 0.35, unidad: "total", incremento: 2.5, min: 8, rango: "20" },
  abduccion:        { frac: 0.25, unidad: "total", incremento: 2.5, min: 10, rango: "20" },
  press_pecho_manc: { frac: 0.11, unidad: "mancuerna", incremento: 1, min: 3, rango: "12" },
  press_banca_barra:{ frac: 0.30, unidad: "total", incremento: 2.5, min: 10, rango: "10" },
  press_hombro:     { frac: 0.08, unidad: "mancuerna", incremento: 1, min: 3, rango: "12" },
  remo_manc:        { frac: 0.14, unidad: "mancuerna", incremento: 1, min: 4, rango: "12 x lado" },
  remo_polea:       { frac: 0.40, unidad: "total", incremento: 2.5, min: 12, rango: "12" },
  remo_barra:       { frac: 0.35, unidad: "total", incremento: 2.5, min: 10, rango: "10" },
  jalon:            { frac: 0.40, unidad: "total", incremento: 2.5, min: 12, rango: "12" },
  pullover:         { frac: 0.12, unidad: "implemento", incremento: 1, min: 4, rango: "12" },
  aperturas:        { frac: 0.05, unidad: "mancuerna", incremento: 1, min: 2, rango: "15" },
  triceps:          { frac: 0.15, unidad: "total", incremento: 2.5, min: 5, rango: "15" },
  curl_biceps:      { frac: 0.06, unidad: "mancuerna", incremento: 1, min: 2, rango: "12–15" },
  lateral:          { frac: 0.03, unidad: "mancuerna", incremento: 0.5, min: 1.5, rango: "15" },
};

function _clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function _redondear(v, paso) { return Math.round(v / paso) * paso; }

/* Factor de fuerza personal: mayor proporción de músculo => más carga.
   Referencia 0.60 (músculo/peso). Se acota entre 0.75 y 1.35 para
   mantener recomendaciones prudentes. */
function factorFuerza(p) {
  const mm = p.medicion?.masaMuscularKg || 0;
  const peso = p.pesoKg || 1;
  const ratio = mm / peso;
  return _clamp(ratio / 0.60, 0.75, 1.35);
}

/* Sugerencia de peso para una persona en un ejercicio.
   Devuelve null si el ejercicio no lleva carga recomendable. */
function pesoSugerido(personaId, ejercicioId) {
  const p = PACIENTES[personaId];
  if (!p) return null;
  const patronKey = PATRON_EJERCICIO[ejercicioId];
  if (!patronKey) return null;
  const cfg = PATRONES_FUERZA[patronKey];
  if (!cfg) return null;

  const bw = p.pesoKg;
  const factor = factorFuerza(p);
  const paso = cfg.unidad === "mancuerna" ? (cfg.incremento < 1 ? 0.5 : 1) : cfg.incremento;
  let kg = _redondear(bw * cfg.frac * factor, paso);
  if (kg < cfg.min) kg = cfg.min;

  const etiquetaUnidad =
    cfg.unidad === "mancuerna" ? "por mancuerna" :
    cfg.unidad === "implemento" ? "en una pesa" : "en total";

  const mm = p.medicion?.masaMuscularKg || 0;
  const pct = p.medicion?.porcentajeGrasa || 0;
  const porque =
    `Punto de partida calculado con tu peso corporal (${bw} kg), tu masa muscular ` +
    `(${mm} kg) y tu % de grasa (${pct}%). Factor de fuerza ${factor.toFixed(2)}. ` +
    `La última serie debe costarte 1–2 repeticiones con buena técnica. ` +
    `Sube ${cfg.incremento} kg cuando completes todas las series fácil; baja si no llegas al rango de reps.`;

  return {
    kg,
    unidad: cfg.unidad,
    etiquetaUnidad,
    incremento: cfg.incremento,
    rango: cfg.rango,
    texto: `${kg} kg ${etiquetaUnidad}`,
    porque,
  };
}

/* ---------- Registro de pesos usados (historial por persona) ---------- */
function _leerPesos() {
  try { return JSON.parse(localStorage.getItem(STORAGE_PESOS)) || {}; }
  catch { return {}; }
}
function _guardarPesos(obj) { localStorage.setItem(STORAGE_PESOS, JSON.stringify(obj)); }

function pesoRegistrado(personaId, ejercicioId) {
  const todo = _leerPesos();
  return todo[personaId]?.[ejercicioId] ?? "";
}

function setPesoRegistrado(personaId, ejercicioId, kg) {
  const todo = _leerPesos();
  if (!todo[personaId]) todo[personaId] = {};
  const val = Number(kg);
  if (kg === "" || isNaN(val) || val <= 0) delete todo[personaId][ejercicioId];
  else todo[personaId][ejercicioId] = val;
  _guardarPesos(todo);
  return todo;
}

/* ¿Debe mostrar la persona subir de peso? Compara lo registrado con
   lo sugerido para dar retroalimentación simple. */
function consejoProgresion(personaId, ejercicioId) {
  const sug = pesoSugerido(personaId, ejercicioId);
  if (!sug) return "";
  const reg = pesoRegistrado(personaId, ejercicioId);
  if (reg === "" ) return "";
  const cfg = PATRONES_FUERZA[PATRON_EJERCICIO[ejercicioId]];
  if (reg >= sug.kg) return `Cuando estas ${reg} kg te resulten fáciles en todas las series, prueba ${_redondear(reg + cfg.incremento, cfg.incremento)} kg.`;
  return `Vas construyendo base. Meta cercana: ${sug.kg} kg ${sug.etiquetaUnidad}.`;
}
