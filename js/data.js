/* =============================================================
   data.js  —  Datos base de la aplicación
   Perfiles de pacientes, canasta básica, metas y planes.
   Toda la información proviene de:
     - Mediciones Unique Health (07/08/2026)
     - Planes de la Dra. Karla Solís Mora (CPN 465-10)
     - Lista de alimentos (canasta básica) de la carpeta /Alimentos
   Edita este archivo para actualizar datos sin tocar la lógica.
   ============================================================= */

/* -------------------------------------------------------------
   NOTA IMPORTANTE SOBRE LOS PLANES
   Diana requiere el mayor déficit (−16 kg, 42.9% grasa) por lo
   que se le asigna el plan más bajo en carbohidratos
   ("Plan de alimentación"). Lucía (−5.2 kg, 29.3% grasa) usa el
   plan estructurado de 5 días (más balanceado en almidones).
   Si la nutricionista lo indicó al revés, intercambia el valor
   "plan" de cada paciente aquí abajo.
   ------------------------------------------------------------- */

const PACIENTES = {
  diana: {
    id: "diana",
    nombre: "Diana Ponce",
    color: "#7b2ff7",
    edad: 34,
    alturaCm: 154,
    pesoKg: 65.95,
    puntuacionFisica: 64,
    puntuacionTexto: "Requiere atención",
    plan: "bajo_carbo", // bajo en carbohidratos
    medicion: {
      fecha: "2026-08-07",
      aguaTotalKg: 27.6,
      masaGrasaKg: 28.3,
      masaProteicaKg: 7.4,
      mineralesKg: 2.6,
      imc: 27.7,
      porcentajeGrasa: 42.9,
      masaMuscularKg: 35.0,
      grasaVisceral: 13,
      edadCorporal: 38,
      pesoEstandarKg: 49.8,
      pesoIdealKg: 49.8,
      controlPesoKg: -16,
      controlGrasaKg: -16.8,
      controlMuscularKg: 0.8,
      kcalRecomendadas: 1536,
      gradoObesidad: "Exceso de peso",
    },
    horario: {
      trabajo: "07:00 – 16:00 (desde casa)",
      clases: { dias: ["Mar", "Mié", "Jue"], hora: "18:00 – 21:00", modalidad: "Virtual" },
    },
  },
  lucia: {
    id: "lucia",
    nombre: "Lucía Salas",
    color: "#00b894",
    edad: 31,
    alturaCm: 161,
    pesoKg: 63.7,
    puntuacionFisica: 77,
    puntuacionTexto: "Promedio",
    plan: "estructurado", // 5 días estructurado
    medicion: {
      fecha: "2026-08-07",
      aguaTotalKg: 33.0,
      masaGrasaKg: 19.7,
      masaProteicaKg: 8.9,
      mineralesKg: 3.1,
      imc: 24.5,
      porcentajeGrasa: 29.3,
      masaMuscularKg: 44.6,
      grasaVisceral: 9,
      edadCorporal: 30,
      pesoEstandarKg: 58.6,
      pesoIdealKg: 54.4,
      controlPesoKg: -5.2,
      controlGrasaKg: -5.2,
      controlMuscularKg: 0,
      kcalRecomendadas: 1744,
      gradoObesidad: "Estándar",
    },
    horario: {
      trabajo: "07:30 – 16:30 (desde casa)",
      clases: { dias: ["Lun", "Mar", "Jue"], hora: "18:00 – 21:00", modalidad: "Presencial (Universidad)" },
    },
  },
};

/* Metas compartidas del proceso (en orden de prioridad) */
const METAS = [
  { icono: "🔥", titulo: "Reducir grasa corporal", detalle: "Prioridad #1: bajar % de grasa de forma sostenida.", prioridad: 1 },
  { icono: "⚖️", titulo: "Perder peso", detalle: "Progreso gradual sin dietas extremas ni rebote.", prioridad: 2 },
  { icono: "🍬", titulo: "Disminuir el azúcar", detalle: "Preferir productos sin azúcar añadida y almidones altos en fibra.", prioridad: 3 },
  { icono: "💪", titulo: "Ganar masa muscular", detalle: "Suficiente proteína + gimnasio de lunes a viernes.", prioridad: 4 },
  { icono: "🧘", titulo: "Sin presión", detalle: "Hábitos y constancia por encima de la perfección.", prioridad: 5 },
];

/* Rutina base compartida (gimnasio y trabajo) */
const RUTINA_BASE = {
  gimnasio: "Lun–Vie 5:00–5:30 a. m. (piernas, cuerpo completo, pecho, espalda, glúteos). Sáb 8:00 a. m. clase de jumping. Dom en casa u opcional.",
  ayuno: "12 horas entre cena y desayuno (ej.: cenar 5–6 p. m., desayunar 6:45–7 a. m.).",
  descanso: "Dormir temprano: a la cama ≈ 9:30 p. m. para tener ~7 h de sueño antes de las 4:30 a. m.",
  nota: "Los tiempos de comida son intercambiables entre días. Servir siempre con tazas medidoras.",
};

/* Ventana de alimentación: se come dentro de la ventana; fuera de
   ella solo líquidos permitidos. */
const VENTANA_COMIDA = {
  inicio: "07:00",
  fin: "18:00",
  finHora: 18, // hora (24h) en que cierra la ventana
  permitidosDespues: [
    "Agua",
    "Té sin azúcar (manzanilla, cola de caballo)",
    "Café con leche proteica delactosada",
    "Infusiones sin azúcar",
  ],
};

/* -------------------------------------------------------------
   CANASTA BÁSICA  (carpeta /Alimentos)
   Clasificada por categoría para la generación de menús.
   ------------------------------------------------------------- */
const CANASTA = {
  proteinas: [
    "Huevos de Pastoreo", "Pechuga de Pavo Ahumada", "Filete de Pechuga Entera",
    "Carne Molida 95% Magro", "Bistec de Solomito", "Bistec Vuelta de Lomo",
    "Bistec de Solomo", "New York Steak", "Rib Eye Steak", "Filete de Lomo de Cerdo",
    "Costilla de Cerdo", "Salmón", "Tilapia Congelada",
    "Atún Sardimar en agua", "Queso Feta", "Queso Mozzarella Rallado",
    "Nikkos Yogurt Griego Natural Descremado", "Nikkos Yogurt Griego de Vainilla",
    "Nikkos Kéfir sin lactosa", "Leche con Proteína Delactosada",
    "Dymatize ISO100 Vainilla (whey)", "Youtheory Colágeno", "Fast Fixin' Nuggets de Pollo",
    "El Arreo Mix para Sopas", "Salchichón Don Cristóbal",
  ],
  almidones: [
    "Pan Brohders Integral con Semillas", "Pan Sourdough Masa Madre",
    "Tortilla Tortirica", "Galleta Soda", "Galleta María", "Galletas de Arroz Integral",
    "Avena Tosh sin azúcar", "Granola con Almendras y Arándanos sin azúcar",
    "Cereal Jacks 30% menos azúcar", "Nutri Grain Barras", "Arroz bio fortificado",
    "Pasta Espagueti", "Papa Blanca Nacional", "Camote", "Yuca", "Plátano Maduro",
  ],
  grasas: [
    "Aguacate", "Aceite de Oliva Extra Virgen", "Aceite de Oliva en Spray",
    "Mantequilla de Almendras Cremosa", "Mantequilla de Maní Cremosa",
    "Mantequilla Dos Pinos", "Queso crema Dos Pinos delactosado",
    "Queso Feta",
  ],
  vegetales: [
    "Ensalada Lechuga Mixta", "Kale", "Brócoli", "Zucchini", "Chayote", "Espárragos",
    "Zanahoria", "Tomate", "Pepino", "Chile Dulce", "Chile Jalapeño", "Cebolla Morada",
    "Cebollino", "Culantro", "Perejil", "Apio", "Hongo Blanco", "Hongo Crimini",
    "Remolacha", "Ajos", "Jengibre", "Alcachofas Marinadas", "Pepinillo en Rodajas",
  ],
  frutas: [
    "Mango", "Piña", "Melón", "Banano", "Manzana Verde", "Uva Verde sin Semillas",
    "Kiwi Sun Gold", "Ciruela", "Frutas Silvestres", "Arándanos Secos", "Limón Mandarino",
  ],
  bebidas: [
    "Café Starbucks Verona", "Café Kapiwo", "Leche de Almendras Vainilla",
    "Leche con Proteína Delactosada", "Florida's Natural Jugo de Naranja",
  ],
  suplementos: [
    "Dymatize ISO100 Vainilla (whey)", "Creatina Green Sport Nutrition",
    "Youtheory Colágeno", "Vitamina C Efervescente", "Complejo B Efervescente",
    "Electrolitos fresa-kiwi", "Electrolitos lima-limón",
  ],
  condimentos: [
    "Sal gruesa Himalaya", "Sal Sol Refinada", "Pimienta Negra", "Paprika",
    "Salsa Kikkoman Soya Reducida Sodio", "Salsa Worcestershire",
    "Sirope Maple Sugar Free", "St Dalfour Mermeladas", "Mostaza",
  ],
};

/* Café con leche de proteína — bebida favorita de la mañana */
const CAFE_MANANA = {
  nombre: "Café con leche delactosada + proteína (12 g)",
  detalle: "Café negro (Starbucks Verona o Kapiwo) con Leche con Proteína Delactosada (12 g de proteína). Sin azúcar; endulzar con Splenda/estevia si se desea.",
};
