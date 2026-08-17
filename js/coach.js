/* =============================================================
   coach.js  —  Componente de coaching y motivación
   Mensajes rotativos, métodos de hábitos y "victorias sin báscula".
   ============================================================= */

/* Frases motivacionales (una por día, rota con la fecha). */
const FRASES_COACH = [
  "El progreso, no la perfección. Un día imperfecto sigue sumando. 🌱",
  "No estás a dieta: estás construyendo una versión más fuerte de ti. 💪",
  "La constancia vence a la intensidad. Pequeños pasos, todos los días.",
  "Cada vaso de agua y cada comida balanceada es un voto por quien quieres ser.",
  "Cocinar juntas es cuidarse juntas. El equipo hace el hábito. 🤝",
  "La grasa se va en silencio mientras tú confías en el proceso.",
  "Descansar también entrena. Duerme bien, hidrátate, respira.",
  "Hoy solo tienes que ganar el día de hoy. Mañana se cuida solo.",
  "No cuentes solo kilos: cuenta energía, fuerza y ánimo.",
  "Comer suficiente proteína es cuidar tu músculo. Prioriza tu plato.",
  "La disciplina es amor propio en acción. 🧘",
  "Un tropiezo no borra tu avance. Vuelve al siguiente plato, sin culpa.",
];

/* Métodos de coaching (tips de hábitos y mindfulness eating). */
const METODOS_COACH = [
  { titulo: "Apilar hábitos (habit stacking)", texto: "Une un hábito nuevo a uno existente: 'Después de servir el café, preparo mi primer vaso de agua'." },
  { titulo: "Regla de los 2 minutos", texto: "Empieza tan pequeño que sea imposible fallar: cortar solo un vegetal ya cuenta." },
  { titulo: "Mindful eating", texto: "Come sin pantallas, mastica despacio y nota cuándo llega la saciedad (plan de la Dra.: mindfulness eating)." },
  { titulo: "Victorias sin báscula", texto: "Celebra ropa más holgada, mejor sueño, más energía en el gimnasio. La grasa baja aunque el peso no." },
  { titulo: "Prep del fin de semana", texto: "Domingo: proteínas cocidas y vegetales cortados. La semana se cuida sola." },
  { titulo: "80/20 sin culpa", texto: "Si el 80% de las comidas cumple el plan, el 20% flexible no arruina nada. Sigue al siguiente plato." },
  { titulo: "Agua antes que hambre", texto: "Antes de un antojo, toma agua y espera 10 minutos. Muchas veces era sed." },
];

/* Devuelve la frase del día según la fecha (determinista). */
function fraseDelDia(fecha = new Date()) {
  const dias = Math.floor(fecha.getTime() / 86400000);
  return FRASES_COACH[dias % FRASES_COACH.length];
}

/* Mensaje personalizado por paciente según su meta principal. */
function mensajePaciente(paciente) {
  if (paciente.plan === "bajo_carbo") {
    return "Tu enfoque: mayor déficit con proteína alta y almidones bajos. Vas por la reducción de grasa más importante. Paso a paso, sin presión.";
  }
  return "Tu enfoque: mantener músculo mientras afinas grasa. Tienes buena base muscular; la constancia hará el resto.";
}
