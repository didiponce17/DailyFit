/* =============================================================
   schedule.js  —  Horario semanal, cocina y meal prep
   Tareas marcables por día que respetan clases y gimnasio.
   ============================================================= */

/* Bloques fijos de rutina del día (informativo).
   Horario estructurado y balanceado: reparte agua y comidas a lo
   largo del día, cierra la ventana de comida a las 6 p. m. y deja
   tiempo para dormir temprano (se levantan 4:30 a. m.). */
const BLOQUES_DIA = [
  { hora: "04:30", texto: "Despertar + 1 vaso de agua (con electrolitos en día de gym)", tipo: "agua" },
  { hora: "04:45", texto: "½ taza de fruta pre-entreno", tipo: "comida" },
  { hora: "05:00", texto: "Gimnasio juntas 💪 (sábado: jumping 8:00 a. m.)", tipo: "gimnasio" },
  { hora: "06:15", texto: "Regreso + ducha + 1 vaso de agua", tipo: "agua" },
  { hora: "06:45", texto: "Desayuno + suplementos (colágeno + creatina post-entreno)", tipo: "comida" },
  { hora: "07:15", texto: "Inicio jornada laboral (desde casa)", tipo: "trabajo" },
  { hora: "09:30", texto: "Merienda de la mañana + 1–2 vasos de agua", tipo: "comida" },
  { hora: "12:30", texto: "Almuerzo + 1–2 vasos de agua", tipo: "comida" },
  { hora: "15:30", texto: "Merienda de la tarde + agua", tipo: "comida" },
  { hora: "17:00", texto: "Cena temprana (dentro de la ventana)", tipo: "comida" },
  { hora: "18:00", texto: "🔴 Cierra la ventana de comida — solo líquidos permitidos", tipo: "rutina" },
  { hora: "18:00", texto: "Clases (Diana Mar/Mié/Jue · Lucía Lun/Mar/Jue)", tipo: "clase" },
  { hora: "20:00", texto: "Última hidratación del día: agua o té sin azúcar", tipo: "agua" },
  { hora: "20:45", texto: "Preparar lo del día siguiente + estiramiento suave", tipo: "rutina" },
  { hora: "21:30", texto: "🌙 A dormir (≈ 7 h de sueño antes de las 4:30 a. m.)", tipo: "descanso" },
];

/* Tareas de cocina/preparación por día.
   "prep" = dejar listo la noche anterior o el fin de semana.
   Se tiene en cuenta que en días de clase conviene adelantar la cena. */
const TAREAS_SEMANA = {
  Lunes: [
    { id: "lun-des", texto: "Hacer desayuno (huevos + pavo)", cuando: "07:00" },
    { id: "lun-alm", texto: "Cocinar almuerzo (fajitas de res)", cuando: "11:30" },
    { id: "lun-cena-prep", texto: "🌙 Lucía tiene clase presencial: dejar la cena de pollo lista antes de las 17:30", cuando: "17:00", prep: true },
    { id: "lun-agua", texto: "Completar meta de agua del día", cuando: "todo el día" },
  ],
  Martes: [
    { id: "mar-des", texto: "Hacer waffle salado de avena", cuando: "07:00" },
    { id: "mar-alm", texto: "Cocinar crema de brócoli + pollo", cuando: "11:30" },
    { id: "mar-cena-prep", texto: "🌙 Ambas con clase: dejar los wraps armados/listos para calentar", cuando: "17:00", prep: true },
    { id: "mar-agua", texto: "Completar meta de agua del día", cuando: "todo el día" },
  ],
  Miércoles: [
    { id: "mie-des", texto: "Hacer torta de huevo con vegetales", cuando: "07:00" },
    { id: "mie-alm", texto: "Cocinar pasta con carne molida", cuando: "11:30" },
    { id: "mie-cena-prep", texto: "🌙 Diana con clase virtual: dejar el salmón y espárragos listos", cuando: "17:00", prep: true },
    { id: "mie-agua", texto: "Completar meta de agua del día", cuando: "todo el día" },
  ],
  Jueves: [
    { id: "jue-des", texto: "Hacer pancake proteico + huevos", cuando: "07:00" },
    { id: "jue-alm", texto: "Cocinar sopa de garbanzos con pollo", cuando: "11:30" },
    { id: "jue-cena-prep", texto: "🌙 Ambas con clase: dejar la sopa de carne hecha desde la tarde", cuando: "16:00", prep: true },
    { id: "jue-agua", texto: "Completar meta de agua del día", cuando: "todo el día" },
  ],
  Viernes: [
    { id: "vie-des", texto: "Hacer burrito de torta de huevo con pinto", cuando: "07:00" },
    { id: "vie-alm", texto: "Cocinar tilapia a la plancha", cuando: "11:30" },
    { id: "vie-cena", texto: "Preparar cena de atún / canelones", cuando: "18:30" },
    { id: "vie-agua", texto: "Completar meta de agua del día", cuando: "todo el día" },
  ],
  Sábado: [
    { id: "sab-gym", texto: "🤸 Clase de jumping en trampolín en el gym (8:00 a. m.)", cuando: "08:00" },
    { id: "sab-des", texto: "Batido verde + huevos", cuando: "09:30" },
    { id: "sab-alm", texto: "Res al horno con vegetales", cuando: "12:30" },
    { id: "sab-prep-veg", texto: "🥗 MEAL PREP: lavar y cortar vegetales de la semana", cuando: "tarde", prep: true },
    { id: "sab-agua", texto: "Completar meta de agua del día", cuando: "todo el día" },
  ],
  Domingo: [
    { id: "dom-des", texto: "Omelette de vegetales con queso", cuando: "08:00" },
    { id: "dom-prep-pollo", texto: "🍗 MEAL PREP: cocinar pollo desmechado y proteína extra para 2–3 días", cuando: "mediodía", prep: true },
    { id: "dom-prep-porciones", texto: "📦 Porcionar proteínas y armar recipientes de la semana", cuando: "tarde", prep: true },
    { id: "dom-compras", texto: "🛒 Revisar canasta básica y anotar faltantes", cuando: "tarde", prep: true },
    { id: "dom-agua", texto: "Completar meta de agua del día", cuando: "todo el día" },
  ],
};

const DIAS_ORDEN = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
const DIAS_ENTRENO = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
