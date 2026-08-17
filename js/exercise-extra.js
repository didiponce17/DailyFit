/* =============================================================
   exercise-extra.js  —  Imágenes de referencia y notas de postura
   Cada ejercicio (por id) puede tener:
     - una imagen de demostración (free-exercise-db, CC0, vía jsDelivr)
     - una nota breve de postura / técnica correcta
   La imagen carga desde un CDN; si falla, la tarjeta la oculta y
   deja el enlace "Ver demostración" (búsqueda en YouTube).
   ============================================================= */

const EJ_IMG_BASE = "https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/";

/* id de ejercicio -> carpeta de imagen en free-exercise-db */
const EJERCICIO_IMG_FOLDER = {
  "gym-lun-1": "Barbell_Full_Squat",
  "gym-lun-3": "Romanian_Deadlift",
  "gym-lun-4": "Dumbbell_Lunges",
  "gym-lun-5": "Leg_Extensions",
  "gym-lun-6": "Lying_Leg_Curls",
  "gym-lun-7": "Standing_Calf_Raises",
  "gym-mar-1": "Goblet_Squat",
  "gym-mar-2": "Dumbbell_Bench_Press",
  "gym-mar-3": "Bent_Over_Two-Dumbbell_Row",
  "gym-mar-4": "Barbell_Deadlift",
  "gym-mar-5": "Dumbbell_Shoulder_Press",
  "gym-mar-6": "Plank",
  "gym-mie-1": "Barbell_Bench_Press_-_Medium_Grip",
  "gym-mie-2": "Incline_Dumbbell_Press",
  "gym-mie-3": "Decline_Dumbbell_Flyes",
  "gym-mie-4": "Pushups",
  "gym-mie-5": "Cable_Crossover",
  "gym-mie-6": "Reverse_Grip_Triceps_Pushdown",
  "gym-mie-7": "Crunches",
  "gym-jue-1": "Wide-Grip_Lat_Pulldown",
  "gym-jue-2": "Seated_Cable_Rows",
  "gym-jue-3": "Bent_Over_Barbell_Row",
  "gym-jue-4": "Straight-Arm_Dumbbell_Pullover",
  "gym-jue-5": "Face_Pull",
  "gym-jue-6": "Dumbbell_Alternate_Bicep_Curl",
  "gym-jue-7": "Hyperextensions_Back_Extensions",
  "gym-vie-1": "Barbell_Hip_Thrust",
  "gym-vie-2": "Plie_Dumbbell_Squat",
  "gym-vie-3": "Romanian_Deadlift",
  "gym-vie-4": "Glute_Kickback",
  "gym-vie-5": "Thigh_Abductor",
  "gym-vie-6": "Butt_Lift_Bridge",
  "gym-vie-7": "Dumbbell_Rear_Lunge",
  "casa-fb-1": "Goblet_Squat",
  "casa-fb-2": "Dumbbell_Bench_Press",
  "casa-fb-3": "Bent_Over_Two-Dumbbell_Row",
  "casa-fb-4": "Romanian_Deadlift",
  "casa-fb-5": "Dumbbell_Shoulder_Press",
  "casa-fb-6": "Dumbbell_Alternate_Bicep_Curl",
  "casa-fb-7": "Plank",
  "casa-pg-1": "Dumbbell_Squat",
  "casa-pg-2": "Dumbbell_Lunges",
  "casa-pg-3": "Barbell_Hip_Thrust",
  "casa-pg-4": "Butt_Lift_Bridge",
  "casa-pg-5": "Thigh_Abductor",
  "casa-pg-6": "Glute_Kickback",
  "casa-pg-7": "Standing_Calf_Raises",
  "casa-bt-1": "Dumbbell_Shoulder_Press",
  "casa-bt-2": "Dumbbell_Alternate_Bicep_Curl",
  "casa-bt-3": "Bench_Dips",
  "casa-bt-4": "Bent_Over_Two-Dumbbell_Row",
  "casa-bt-5": "Seated_Side_Lateral_Raise",
  "casa-bt-6": "Decline_Dumbbell_Flyes",
  "casa-pl-6": "Push_Up_to_Side_Plank",
};

/* id de ejercicio -> nota breve de postura / técnica correcta */
const EJERCICIO_POSTURA = {
  "gym-lun-1": "Pies al ancho de hombros, pecho arriba. Baja empujando la cadera hacia atrás hasta muslos paralelos; rodillas apuntando a los pies, sin que se junten.",
  "gym-lun-2": "Espalda y glúteos pegados al respaldo, pies a la altura de los hombros. Baja controlada sin despegar la lumbar ni bloquear las rodillas al subir.",
  "gym-lun-3": "Piernas casi rectas. Lleva la cadera hacia atrás bajando la barra pegada a las piernas; espalda recta y sube apretando glúteos.",
  "gym-lun-4": "Da un paso al frente y baja la rodilla trasera hacia el piso. Tronco erguido; la rodilla delantera no pasa la punta del pie.",
  "gym-lun-5": "Espalda apoyada. Extiende las rodillas sin dar tirones, aprieta el cuádriceps arriba y baja lento.",
  "gym-lun-6": "Flexiona las rodillas llevando el talón al glúteo. Controla la bajada sin arquear la espalda.",
  "gym-lun-7": "De pie, sube sobre las puntas lo más alto posible, pausa arriba y baja lento estirando el gemelo.",
  "gym-mar-1": "Sostén la kettlebell contra el pecho. Baja en sentadilla con el tronco erguido y los codos entre las rodillas.",
  "gym-mar-2": "Acostada, baja las mancuernas a los lados del pecho con codos a ~45°. Empuja hacia arriba sin bloquear de golpe.",
  "gym-mar-3": "Apoya una mano y rodilla en la banca, espalda plana. Jala la mancuerna hacia la cadera llevando el codo atrás.",
  "gym-mar-4": "Barra pegada a las canillas, espalda recta. Empuja el piso con los pies y extiende cadera y rodillas a la vez.",
  "gym-mar-5": "Core firme. Empuja las mancuernas sobre la cabeza sin arquear la espalda baja.",
  "gym-mar-6": "Antebrazos bajo los hombros, cuerpo en línea recta. Aprieta abdomen y glúteos; no dejes caer la cadera.",
  "gym-mie-1": "Escápulas juntas y apoyadas. Baja la barra al pecho con codos a ~45° y empuja controlada.",
  "gym-mie-2": "Banca a 30–45°. Baja las mancuernas a la parte alta del pecho y empuja arriba sin chocarlas.",
  "gym-mie-3": "Codos ligeramente flexionados. Abre en arco amplio hasta sentir el pecho y regresa apretando.",
  "gym-mie-4": "Manos algo más anchas que los hombros, cuerpo recto. Baja el pecho con codos a ~45° (apoya rodillas si hace falta).",
  "gym-mie-5": "Ligera inclinación al frente. Junta las manos al centro apretando el pecho; controla la vuelta.",
  "gym-mie-6": "Codos pegados al cuerpo. Extiende los brazos hacia abajo y regresa lento sin mover los hombros.",
  "gym-mie-7": "Manos en el pecho. Sube los hombros contrayendo el abdomen sin tirar del cuello; baja lento.",
  "gym-jue-1": "Pecho arriba. Jala la barra hacia la clavícula llevando los codos abajo y atrás; controla la subida.",
  "gym-jue-2": "Espalda recta. Jala hacia el abdomen juntando las escápulas; no te balancees con la espalda baja.",
  "gym-jue-3": "Tronco inclinado ~45°, espalda plana. Jala la barra al abdomen bajo y baja controlada.",
  "gym-jue-4": "Acostada, baja la mancuerna por detrás de la cabeza con codos semiflexionados y regresa apretando dorsales/pecho.",
  "gym-jue-5": "Jala la cuerda hacia la cara separando las manos, codos altos. Aprieta la parte alta de la espalda.",
  "gym-jue-6": "Codos pegados al cuerpo. Sube sin balancearte y baja lento controlando el peso.",
  "gym-jue-7": "Sube el tronco hasta alinear con las piernas apretando glúteos; no hiperextiendas la espalda.",
  "gym-vie-1": "Espalda alta apoyada en la banca. Empuja con los talones subiendo la cadera hasta alinear tronco y muslos; aprieta glúteos arriba.",
  "gym-vie-2": "Pies anchos y puntas afuera. Baja manteniendo el pecho arriba y las rodillas hacia las puntas.",
  "gym-vie-3": "Cadera hacia atrás con piernas casi rectas, barra pegada a las piernas; espalda recta y sube apretando glúteos.",
  "gym-vie-4": "Lleva la pierna atrás y arriba apretando el glúteo, sin arquear la espalda; regresa controlada.",
  "gym-vie-5": "Sentada, abre las piernas contra la resistencia apretando el glúteo medio; regresa lento.",
  "gym-vie-6": "Acostada, empuja con talones subiendo la cadera y apretando glúteos; no arquees la lumbar.",
  "gym-vie-7": "Pie trasero sobre la banca. Baja recto la rodilla delantera manteniendo el tronco erguido.",
  "gym-sab-1": "Sigue el ritmo del instructor. Rebota con rodillas suaves y core activo; aterriza con toda la planta.",
  "gym-sab-2": "Hidrátate a sorbos pequeños durante la clase.",
  "gym-sab-3": "Estira piernas, cadera y espalda al terminar, sin rebotes.",
  "casa-fb-1": "Sostén la kettlebell contra el pecho. Baja en sentadilla con el tronco erguido y los codos entre las rodillas.",
  "casa-fb-2": "Acostada, baja las mancuernas a los lados del pecho con codos a ~45° y empuja arriba sin bloquear de golpe.",
  "casa-fb-3": "Espalda plana e inclinada. Jala las mancuernas hacia la cadera llevando los codos atrás.",
  "casa-fb-4": "Cadera hacia atrás, piernas casi rectas; baja las mancuernas pegadas a las piernas y sube apretando glúteos.",
  "casa-fb-5": "Core firme. Empuja las mancuernas sobre la cabeza sin arquear la espalda baja.",
  "casa-fb-6": "Codos pegados al cuerpo. Sube sin balancearte y baja lento.",
  "casa-fb-7": "Antebrazos bajo los hombros, cuerpo en línea recta. Aprieta abdomen y glúteos.",
  "casa-cd-1": "Postura erguida, no te sujetes fuerte de las barras. Paso firme y mirada al frente.",
  "casa-cd-2": "Rebotes suaves con el core activo y la mirada al frente.",
  "casa-cd-3": "Salta abriendo piernas y brazos coordinados; aterriza suave con las rodillas ligeramente flexionadas.",
  "casa-cd-4": "Lleva las rodillas a la altura de la cadera con el core firme y ritmo constante.",
  "casa-cd-5": "Alterna ritmo rápido y suave manteniendo buena postura y respiración.",
  "casa-pg-1": "Pies al ancho de hombros. Baja empujando la cadera atrás, pecho arriba, rodillas hacia los pies.",
  "casa-pg-2": "Paso al frente y baja la rodilla trasera; tronco erguido, rodilla delantera detrás de la punta del pie.",
  "casa-pg-3": "Espalda alta apoyada en la banca. Empuja con los talones subiendo la cadera y aprieta glúteos arriba.",
  "casa-pg-4": "Empuja con talones subiendo la cadera contra la liga; aprieta glúteos y no arquees la lumbar.",
  "casa-pg-5": "Acostada de lado o sentada, abre contra la liga apretando el glúteo medio; regresa lento.",
  "casa-pg-6": "Lleva la pierna atrás y arriba apretando el glúteo, sin arquear la espalda.",
  "casa-pg-7": "Sube sobre las puntas lo más alto posible, pausa arriba y baja lento.",
  "casa-bt-1": "Core firme. Empuja las mancuernas sobre la cabeza sin arquear la espalda.",
  "casa-bt-2": "Codos pegados al cuerpo. Sube sin balancearte y baja controlando.",
  "casa-bt-3": "Manos en la banca detrás. Baja flexionando los codos hacia atrás (no afuera) y sube estirando el tríceps.",
  "casa-bt-4": "Espalda plana e inclinada. Jala las mancuernas hacia la cadera llevando los codos atrás.",
  "casa-bt-5": "Sube las mancuernas a los lados hasta la altura de los hombros con codos suaves; baja lento.",
  "casa-bt-6": "Abre los brazos contra la liga apretando el pecho; controla la vuelta.",
  "casa-pl-1": "Boca arriba, piernas elevadas y hombros despegados. Bombea los brazos respirando en 5 tiempos.",
  "casa-pl-2": "Sube vértebra por vértebra hasta tocar los pies y baja controlada, sin impulso.",
  "casa-pl-3": "Una pierna arriba dibuja círculos controlados; mantén la cadera estable.",
  "casa-pl-4": "En 4 apoyos, extiende brazo y pierna opuestos manteniendo la espalda neutra y el core firme.",
  "casa-pl-5": "Sube la cadera vértebra por vértebra apretando glúteos y baja lento.",
  "casa-pl-6": "Apóyate en el antebrazo, cuerpo en línea recta. Sube la cadera y aprieta el core.",
  "casa-pl-7": "Respira profundo y estira suavemente todo el cuerpo.",
};

/* URL de imagen de referencia (o null si no hay). */
function imagenEjercicio(id) {
  const f = EJERCICIO_IMG_FOLDER[id];
  return f ? EJ_IMG_BASE + f + "/0.jpg" : null;
}

/* Enlace de búsqueda de demostración en YouTube, orientado a MUJERES.
   Se añade "mujeres" para priorizar tutoriales con instructoras y
   técnica adaptada a la anatomía femenina (evitar lesiones). */
function demoEjercicioURL(nombre) {
  const q = nombre + " mujeres técnica correcta evitar lesiones";
  return "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
}

/* Nota de postura (o cadena vacía). */
function posturaEjercicio(id) {
  return EJERCICIO_POSTURA[id] || "";
}

/* Consejos de técnica según la anatomía femenina (cadera más ancha,
   mayor ángulo Q en la rodilla, hombro más móvil) para prevenir
   lesiones. Se agrupan por tipo de movimiento. */
const _TIP_SENTADILLA = "Como la cadera femenina suele ser más ancha, abre los pies un poco más y empuja las rodillas hacia afuera (que no se metan hacia adentro) para cuidar las rodillas.";
const _TIP_ZANCADA = "Mantén la rodilla alineada con el segundo dedo del pie; evita que caiga hacia adentro (por el mayor ángulo de cadera es una tendencia común en mujeres).";
const _TIP_PRENSA = "Rodillas hacia afuera, en línea con los pies; no dejes que se junten al empujar.";
const _TIP_BISAGRA = "Espalda siempre neutra (ni redondeada ni muy arqueada); el movimiento nace de la cadera, no de la cintura.";
const _TIP_GLUTEO = "Mete un poco la pelvis (retroversión) y aprieta el abdomen para no arquear la espalda baja; el empuje sale del glúteo.";
const _TIP_PRESS = "Codos a ~45° (no abiertos a 90°) y escápulas juntas para cuidar el hombro; no arquees demasiado la espalda baja.";

const EJERCICIO_TIP_MUJER = {
  // Sentadillas
  "gym-lun-1": _TIP_SENTADILLA, "gym-mar-1": _TIP_SENTADILLA, "gym-vie-2": _TIP_SENTADILLA,
  "casa-fb-1": _TIP_SENTADILLA, "casa-pg-1": _TIP_SENTADILLA,
  // Zancadas / búlgara
  "gym-lun-4": _TIP_ZANCADA, "gym-vie-7": _TIP_ZANCADA, "casa-pg-2": _TIP_ZANCADA,
  // Prensa
  "gym-lun-2": _TIP_PRENSA,
  // Bisagra de cadera / peso muerto
  "gym-lun-3": _TIP_BISAGRA, "gym-mar-4": _TIP_BISAGRA, "gym-vie-3": _TIP_BISAGRA, "casa-fb-4": _TIP_BISAGRA,
  // Glúteos (hip thrust / puente)
  "gym-vie-1": _TIP_GLUTEO, "casa-pg-3": _TIP_GLUTEO, "gym-vie-6": _TIP_GLUTEO, "casa-pg-4": _TIP_GLUTEO,
  // Empujes (pecho / hombro)
  "gym-mie-1": _TIP_PRESS, "gym-mar-2": _TIP_PRESS, "gym-mie-2": _TIP_PRESS, "gym-mar-5": _TIP_PRESS,
  "casa-fb-2": _TIP_PRESS, "casa-fb-5": _TIP_PRESS, "casa-bt-1": _TIP_PRESS,
};

/* Consejo de técnica femenina para un ejercicio (o cadena vacía). */
function tipMujerEjercicio(id) {
  return EJERCICIO_TIP_MUJER[id] || "";
}
