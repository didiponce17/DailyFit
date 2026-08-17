/* =============================================================
   storage.js  —  Persistencia local (localStorage)
   Guarda el progreso de tareas, agua y notas por fecha.
   No usa servidor: todo vive en el navegador de la usuaria.
   ============================================================= */

const STORAGE_KEY = "planNutricional.v1";

function _leerTodo() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function _guardarTodo(obj) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
}

/* Clave de fecha local (YYYY-MM-DD) para el día seleccionado.
   Usa la fecha local (no UTC) para evitar desfases de zona horaria. */
function claveFecha(fecha = new Date()) {
  const y = fecha.getFullYear();
  const m = String(fecha.getMonth() + 1).padStart(2, "0");
  const d = String(fecha.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/* Devuelve el registro de un día (o uno vacío). */
function registroDia(fechaISO) {
  const todo = _leerTodo();
  return (
    todo[fechaISO] || {
      tareas: {},        // { tareaId: true/false }
      agua: {},          // { "diana-04:45": true, ... }
      comidas: {},       // { "desayuno": true, ... }
      ejercicio: {},     // { ejercicioId: true/false }
      suplementos: {},   // { suplementoId: true/false }
      alarmas: {},       // { alarmaId: true/false } actividad realizada
      quemadas: {},      // { diana: 250, lucia: 300 } kcal quemadas
      quemadasImg: {},   // { diana: dataURL, lucia: dataURL } foto opcional
      notas: "",
    }
  );
}

/* Actualiza una parte del registro de un día. */
function actualizarDia(fechaISO, cambios) {
  const todo = _leerTodo();
  const actual = registroDia(fechaISO);
  todo[fechaISO] = { ...actual, ...cambios };
  _guardarTodo(todo);
  return todo[fechaISO];
}

/* Alterna un checkbox dentro de una sección (tareas/agua/comidas). */
function alternar(fechaISO, seccion, itemId) {
  const dia = registroDia(fechaISO);
  const seccionObj = { ...(dia[seccion] || {}) };
  seccionObj[itemId] = !seccionObj[itemId];
  return actualizarDia(fechaISO, { [seccion]: seccionObj });
}

/* Guarda las calorías quemadas por una persona en un día. */
function setQuemadas(fechaISO, personaId, valor) {
  const dia = registroDia(fechaISO);
  const quemadas = { ...(dia.quemadas || {}) };
  quemadas[personaId] = Math.max(0, Number(valor) || 0);
  return actualizarDia(fechaISO, { quemadas });
}

/* Guarda (o borra con null) la foto de calorías quemadas de una persona. */
function setQuemadasImg(fechaISO, personaId, dataURL) {
  const dia = registroDia(fechaISO);
  const imgs = { ...(dia.quemadasImg || {}) };
  if (dataURL) imgs[personaId] = dataURL;
  else delete imgs[personaId];
  return actualizarDia(fechaISO, { quemadasImg: imgs });
}

/* Resumen de progreso (porcentaje de tareas + comidas completadas). */
function progresoDia(fechaISO, totalItems) {
  const dia = registroDia(fechaISO);
  const hechas =
    Object.values(dia.tareas || {}).filter(Boolean).length +
    Object.values(dia.comidas || {}).filter(Boolean).length;
  if (!totalItems) return 0;
  return Math.round((hechas / totalItems) * 100);
}

/* Exportar / importar todo el progreso (respaldo manual). */
function exportarJSON() {
  return JSON.stringify(_leerTodo(), null, 2);
}
function importarJSON(texto) {
  const obj = JSON.parse(texto);
  _guardarTodo(obj);
}
