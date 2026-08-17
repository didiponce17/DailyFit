/* =============================================================
   workouts.js  —  Rutinas de ejercicio
   Gimnasio (Lun–Vie split), clase de jumping (Sáb) y rutinas en
   casa (Dom o segunda sesión). Con series, repeticiones y peso
   recomendado. Los pesos son ORIENTATIVOS: ajústalos para que
   las últimas 2 repeticiones sean retadoras con buena técnica.
   Equipo disponible en casa: caminadora, trampolín, mat, ligas,
   mancuernas, pesas de tobillo/muñeca, banca y kettlebell.
   ============================================================= */

/* ---------- RUTINA DE GIMNASIO POR DÍA (Lun–Vie) ---------- */
const RUTINA_GYM = {
  Lunes: {
    foco: "Piernas 🦵",
    calentamiento: "5–8 min caminadora + movilidad de cadera y tobillos.",
    ejercicios: [
      { id: "gym-lun-1", nombre: "Sentadilla (barra o mancuernas)", series: 4, reps: "12", peso: "Barra 20–30 kg o mancuernas 6–10 kg c/u" },
      { id: "gym-lun-2", nombre: "Prensa de piernas", series: 4, reps: "12", peso: "Peso que rete las últimas reps" },
      { id: "gym-lun-3", nombre: "Peso muerto rumano", series: 3, reps: "12", peso: "Barra/mancuernas moderado" },
      { id: "gym-lun-4", nombre: "Zancadas (lunges)", series: 3, reps: "12 x pierna", peso: "Mancuernas 5–8 kg" },
      { id: "gym-lun-5", nombre: "Extensión de cuádriceps", series: 3, reps: "15", peso: "Moderado" },
      { id: "gym-lun-6", nombre: "Curl femoral", series: 3, reps: "15", peso: "Moderado" },
      { id: "gym-lun-7", nombre: "Elevación de pantorrillas", series: 4, reps: "20", peso: "Ligero-moderado" },
    ],
  },
  Martes: {
    foco: "Cuerpo completo 🏋️",
    calentamiento: "5 min cardio + activación con liga.",
    ejercicios: [
      { id: "gym-mar-1", nombre: "Sentadilla goblet (kettlebell)", series: 3, reps: "12", peso: "Kettlebell 8–12 kg" },
      { id: "gym-mar-2", nombre: "Press de pecho con mancuernas", series: 3, reps: "12", peso: "5–9 kg c/u" },
      { id: "gym-mar-3", nombre: "Remo con mancuerna", series: 3, reps: "12 x lado", peso: "6–10 kg" },
      { id: "gym-mar-4", nombre: "Peso muerto", series: 3, reps: "10", peso: "Moderado-alto" },
      { id: "gym-mar-5", nombre: "Press militar de hombros", series: 3, reps: "12", peso: "4–7 kg c/u" },
      { id: "gym-mar-6", nombre: "Plancha", series: 3, reps: "40 s", peso: "Peso corporal" },
    ],
  },
  Miércoles: {
    foco: "Pecho 💪",
    calentamiento: "5 min cardio + rotaciones de hombro.",
    ejercicios: [
      { id: "gym-mie-1", nombre: "Press de banca (barra o mancuernas)", series: 4, reps: "10", peso: "Retador con técnica" },
      { id: "gym-mie-2", nombre: "Press inclinado con mancuernas", series: 3, reps: "12", peso: "5–8 kg c/u" },
      { id: "gym-mie-3", nombre: "Aperturas (flyes)", series: 3, reps: "15", peso: "4–6 kg c/u" },
      { id: "gym-mie-4", nombre: "Flexiones (push-ups)", series: 3, reps: "máx", peso: "Peso corporal (rodillas si hace falta)" },
      { id: "gym-mie-5", nombre: "Cruce de poleas / crossover", series: 3, reps: "12", peso: "Ligero-moderado" },
      { id: "gym-mie-6", nombre: "Tríceps en polea", series: 3, reps: "15", peso: "Moderado" },
      { id: "gym-mie-7", nombre: "Abdominales (crunch)", series: 3, reps: "20", peso: "Peso corporal" },
    ],
  },
  Jueves: {
    foco: "Espalda 🔙",
    calentamiento: "5 min remo/cardio + activación dorsal con liga.",
    ejercicios: [
      { id: "gym-jue-1", nombre: "Jalón al pecho (lat pulldown)", series: 4, reps: "12", peso: "Retador" },
      { id: "gym-jue-2", nombre: "Remo sentado en polea", series: 4, reps: "12", peso: "Moderado" },
      { id: "gym-jue-3", nombre: "Remo con barra", series: 3, reps: "10", peso: "Moderado-alto" },
      { id: "gym-jue-4", nombre: "Pull-over con mancuerna", series: 3, reps: "12", peso: "6–8 kg" },
      { id: "gym-jue-5", nombre: "Face pull", series: 3, reps: "15", peso: "Ligero" },
      { id: "gym-jue-6", nombre: "Curl de bíceps", series: 3, reps: "12", peso: "4–7 kg c/u" },
      { id: "gym-jue-7", nombre: "Hiperextensiones lumbares", series: 3, reps: "15", peso: "Peso corporal" },
    ],
  },
  Viernes: {
    foco: "Glúteos 🍑",
    calentamiento: "5 min cardio + activación de glúteo con liga.",
    ejercicios: [
      { id: "gym-vie-1", nombre: "Hip thrust (empuje de cadera)", series: 4, reps: "12", peso: "Barra/peso retador" },
      { id: "gym-vie-2", nombre: "Sentadilla sumo", series: 4, reps: "12", peso: "Kettlebell/mancuerna 10–16 kg" },
      { id: "gym-vie-3", nombre: "Peso muerto rumano", series: 3, reps: "12", peso: "Moderado" },
      { id: "gym-vie-4", nombre: "Patada de glúteo en polea", series: 3, reps: "15 x pierna", peso: "Ligero-moderado" },
      { id: "gym-vie-5", nombre: "Abducción de cadera (máquina)", series: 4, reps: "20", peso: "Moderado" },
      { id: "gym-vie-6", nombre: "Puente de glúteo", series: 3, reps: "20", peso: "Peso corporal / disco" },
      { id: "gym-vie-7", nombre: "Zancada búlgara", series: 3, reps: "12 x pierna", peso: "Mancuernas 5–8 kg" },
    ],
  },
  Sábado: {
    foco: "Clase de Jumping en trampolín 🤸 (8:00 a. m.)",
    calentamiento: "Incluida en la clase.",
    ejercicios: [
      { id: "gym-sab-1", nombre: "Clase de jumping (cardio en trampolín)", series: 1, reps: "45–60 min", peso: "Seguir al instructor" },
      { id: "gym-sab-2", nombre: "Hidratación con electrolitos", series: 1, reps: "durante la clase", peso: "1 sobre en agua" },
      { id: "gym-sab-3", nombre: "Estiramiento final", series: 1, reps: "5–10 min", peso: "—" },
    ],
  },
  Domingo: {
    foco: "Descanso o rutina en casa 🏠",
    calentamiento: "Ver rutinas en casa (elige una).",
    ejercicios: [],
  },
};

/* ---------- RUTINAS EN CASA (Domingo o segunda sesión) ---------- */
const RUTINAS_CASA = [
  {
    id: "casa-fullbody",
    nombre: "Cuerpo completo en casa",
    tipo: "Fuerza",
    duracion: "35–45 min",
    equipo: ["Mancuernas", "Kettlebell", "Banca", "Mat"],
    ejercicios: [
      { id: "casa-fb-1", nombre: "Sentadilla goblet", series: 4, reps: "12", peso: "Kettlebell 8–12 kg" },
      { id: "casa-fb-2", nombre: "Press de pecho en banca (mancuernas)", series: 3, reps: "12", peso: "5–9 kg c/u" },
      { id: "casa-fb-3", nombre: "Remo con mancuernas", series: 3, reps: "12", peso: "6–10 kg" },
      { id: "casa-fb-4", nombre: "Peso muerto rumano (mancuernas)", series: 3, reps: "12", peso: "Moderado" },
      { id: "casa-fb-5", nombre: "Press de hombros de pie", series: 3, reps: "12", peso: "4–7 kg c/u" },
      { id: "casa-fb-6", nombre: "Curl de bíceps", series: 3, reps: "15", peso: "4–6 kg c/u" },
      { id: "casa-fb-7", nombre: "Plancha", series: 3, reps: "40 s", peso: "Peso corporal" },
    ],
  },
  {
    id: "casa-cardio",
    nombre: "Cardio en casa (quema-grasa)",
    tipo: "Cardio",
    duracion: "25–35 min",
    equipo: ["Caminadora", "Trampolín"],
    ejercicios: [
      { id: "casa-cd-1", nombre: "Caminata inclinada en caminadora", series: 1, reps: "20 min", peso: "Inclinación 5–8%, ritmo moderado" },
      { id: "casa-cd-2", nombre: "Rebotes en trampolín", series: 3, reps: "3 min", peso: "Ritmo constante" },
      { id: "casa-cd-3", nombre: "Jumping jacks", series: 3, reps: "30", peso: "Peso corporal" },
      { id: "casa-cd-4", nombre: "Rodillas altas", series: 3, reps: "30 s", peso: "Peso corporal" },
      { id: "casa-cd-5", nombre: "Intervalos en caminadora", series: 8, reps: "1 min rápido / 1 min suave", peso: "Ajustar velocidad" },
    ],
  },
  {
    id: "casa-piernas-gluteos",
    nombre: "Piernas y glúteos en casa",
    tipo: "Fuerza",
    duracion: "35 min",
    equipo: ["Mancuernas", "Ligas", "Banca", "Pesas de tobillo"],
    ejercicios: [
      { id: "casa-pg-1", nombre: "Sentadilla con mancuernas", series: 4, reps: "15", peso: "6–10 kg" },
      { id: "casa-pg-2", nombre: "Zancadas", series: 3, reps: "12 x pierna", peso: "5–8 kg" },
      { id: "casa-pg-3", nombre: "Hip thrust en banca (mancuerna)", series: 4, reps: "15", peso: "Mancuerna 8–14 kg" },
      { id: "casa-pg-4", nombre: "Puente de glúteo con liga", series: 3, reps: "20", peso: "Liga media" },
      { id: "casa-pg-5", nombre: "Abducción de cadera con liga", series: 3, reps: "20", peso: "Liga media" },
      { id: "casa-pg-6", nombre: "Patada de glúteo con pesa de tobillo", series: 3, reps: "15 x pierna", peso: "1–2 kg" },
      { id: "casa-pg-7", nombre: "Elevación de pantorrillas", series: 4, reps: "20", peso: "Peso corporal / mancuerna" },
    ],
  },
  {
    id: "casa-brazos-torso",
    nombre: "Brazos y torso en casa",
    tipo: "Fuerza",
    duracion: "30 min",
    equipo: ["Mancuernas", "Ligas", "Banca"],
    ejercicios: [
      { id: "casa-bt-1", nombre: "Press de hombros con mancuernas", series: 3, reps: "12", peso: "4–7 kg c/u" },
      { id: "casa-bt-2", nombre: "Curl de bíceps", series: 3, reps: "15", peso: "4–6 kg c/u" },
      { id: "casa-bt-3", nombre: "Fondos de tríceps en banca", series: 3, reps: "15", peso: "Peso corporal" },
      { id: "casa-bt-4", nombre: "Remo con mancuernas", series: 3, reps: "12", peso: "6–10 kg" },
      { id: "casa-bt-5", nombre: "Elevaciones laterales", series: 3, reps: "15", peso: "3–5 kg c/u" },
      { id: "casa-bt-6", nombre: "Aperturas con liga", series: 3, reps: "15", peso: "Liga media" },
    ],
  },
  {
    id: "casa-pilates",
    nombre: "Pilates / Core en mat",
    tipo: "Pilates",
    duracion: "25–30 min",
    equipo: ["Mat", "Pesas de tobillo/muñeca (opcional)", "Liga (opcional)"],
    ejercicios: [
      { id: "casa-pl-1", nombre: "The Hundred (bombeo de brazos)", series: 1, reps: "100 pulsos", peso: "Peso corporal" },
      { id: "casa-pl-2", nombre: "Roll up", series: 3, reps: "8", peso: "Peso corporal" },
      { id: "casa-pl-3", nombre: "Círculos de pierna (leg circles)", series: 3, reps: "8 x pierna", peso: "Tobillera ligera opcional" },
      { id: "casa-pl-4", nombre: "Bird dog", series: 3, reps: "12", peso: "Peso corporal" },
      { id: "casa-pl-5", nombre: "Puente de cadera (pilates)", series: 3, reps: "15", peso: "Peso corporal / liga" },
      { id: "casa-pl-6", nombre: "Plancha lateral", series: 3, reps: "30 s x lado", peso: "Peso corporal" },
      { id: "casa-pl-7", nombre: "Estiramiento final y respiración", series: 1, reps: "5 min", peso: "—" },
    ],
  },
];

/* Consejo general de progresión de cargas. */
const CONSEJO_PESO = "Ajusta el peso para que las últimas 2 repeticiones sean retadoras con buena técnica. Sube el peso cuando completes todas las series con facilidad. Prioriza la técnica sobre la carga.";
