/* =============================================================
   alarms.js  —  Alarmas para Garmin y celular
   Horarios sugeridos alineados con el itinerario del día
   (04:30–21:30). Cada alarma indica QUÉ hacer cuando suene, y en
   la app se puede marcar la actividad como realizada (por día).
   Configura estas horas manualmente en el reloj Garmin
   (Reloj ▸ Alarmas) y en la app de reloj/alarmas del celular.
   ============================================================= */

const ALARMAS = [
  {
    id: "al-despertar",
    hora: "04:30",
    icono: "⏰",
    etiqueta: "Despertar",
    accion: "Levantarse y tomar 300 ml de agua. Ir al baño y activarse.",
  },
  {
    id: "al-fruta",
    hora: "04:45",
    icono: "🍌",
    etiqueta: "Snack pre-entreno",
    accion: "Comer una fruta ligera (½ banano o piña) para tener energía.",
  },
  {
    id: "al-entreno",
    hora: "05:00",
    icono: "🏋️",
    etiqueta: "Entrenamiento",
    accion: "Iniciar la rutina del gimnasio del día (Lun–Vie). Calentar primero.",
  },
  {
    id: "al-desayuno",
    hora: "06:45",
    icono: "🍳",
    etiqueta: "Desayuno + suplementos",
    accion: "Desayunar dentro de la ventana. Tomar colágeno, creatina (en el café con leche), vitamina C y complejo B.",
  },
  {
    id: "al-trabajo",
    hora: "07:15",
    icono: "💻",
    etiqueta: "Inicio de jornada",
    accion: "Empezar a trabajar. Botella de agua a la vista.",
  },
  {
    id: "al-merienda1",
    hora: "09:30",
    icono: "🫐",
    etiqueta: "Merienda de media mañana",
    accion: "Snack proteico ligero + vaso de agua.",
  },
  {
    id: "al-almuerzo",
    hora: "12:30",
    icono: "🍽️",
    etiqueta: "Almuerzo",
    accion: "Almorzar según el menú del día. Tomar electrolitos si toca.",
  },
  {
    id: "al-merienda2",
    hora: "15:30",
    icono: "🥜",
    etiqueta: "Merienda de la tarde",
    accion: "Snack ligero + agua. Prepara la cena si es día de clase.",
  },
  {
    id: "al-cena",
    hora: "17:00",
    icono: "🌆",
    etiqueta: "Cena (dentro de la ventana)",
    accion: "Cenar antes de que cierre la ventana de alimentación (18:00).",
  },
  {
    id: "al-ventana",
    hora: "18:00",
    icono: "🚪",
    etiqueta: "Cierre de ventana / clases",
    accion: "Se cierra la ventana: solo líquidos permitidos. Inician las clases.",
  },
  {
    id: "al-hidratacion",
    hora: "20:00",
    icono: "💧",
    etiqueta: "Última hidratación",
    accion: "Último vaso de agua o té sin azúcar del día.",
  },
  {
    id: "al-preparar",
    hora: "20:45",
    icono: "🧴",
    etiqueta: "Preparar el día siguiente",
    accion: "Dejar lista la ropa de gym, la botella y el desayuno. Rutina de higiene.",
  },
  {
    id: "al-dormir",
    hora: "21:30",
    icono: "😴",
    etiqueta: "Dormir",
    accion: "A la cama para ~7 horas de sueño antes de las 4:30.",
  },
];
