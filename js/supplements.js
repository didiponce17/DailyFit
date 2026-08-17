/* =============================================================
   supplements.js  —  Plan de suplementos e hidratación asistida
   Ingesta de efervescentes, colágeno y creatina a lo largo de la
   semana. Compartidos por ambas (se toman juntas).
   Cada suplemento es marcable por día en la app.
   Nota: orientativo; ante dudas consultar con la nutricionista.
   ============================================================= */

const SUPLEMENTOS = [
  {
    id: "colageno",
    nombre: "Colágeno (Youtheory)",
    dosis: "Dosis del envase (≈ 6 tabletas o 1 medida)",
    hora: "07:15",
    momento: "Con el desayuno / café de la mañana",
    dias: "Diario",
    aplicaTodos: true,
    nota: "Apoya piel, articulaciones y recuperación. Constancia diaria.",
  },
  {
    id: "creatina",
    nombre: "Creatina (Green Sport)",
    dosis: "3–5 g (1 medida)",
    hora: "Post-entreno / con batido",
    momento: "Después del gimnasio o con la merienda",
    dias: "Diario (también días sin gym)",
    aplicaTodos: true,
    nota: "Lo importante es tomarla TODOS los días, no solo al entrenar. Tomar con agua.",
  },
  {
    id: "vitc",
    nombre: "Vitamina C efervescente",
    dosis: "1 tableta en agua",
    hora: "07:15",
    momento: "En la mañana con el desayuno",
    dias: "Diario",
    aplicaTodos: true,
    nota: "Antioxidante; apoya el sistema inmune.",
  },
  {
    id: "complejob",
    nombre: "Complejo B efervescente",
    dosis: "1 tableta en agua",
    hora: "09:30",
    momento: "Media mañana",
    dias: "Diario",
    aplicaTodos: true,
    nota: "Energía y metabolismo. No tomar muy tarde (puede activar).",
  },
  {
    id: "electrolitos",
    nombre: "Electrolitos (fresa-kiwi / lima-limón)",
    dosis: "1 sobre/tableta en agua",
    hora: "06:00",
    momento: "Durante o después del entrenamiento",
    dias: "Días de ejercicio (Lun–Sáb)",
    aplicaTodos: false,
    diasActivos: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
    nota: "Reponen sales tras sudar. Alternar sabores.",
  },
  {
    id: "whey",
    nombre: "Proteína whey (Dymatize ISO100)",
    dosis: "1 scoop (≈ 25 g proteína)",
    hora: "Post-entreno",
    momento: "En batido tras el gimnasio o como merienda",
    dias: "Según menú (batidos / pancake)",
    aplicaTodos: false,
    diasActivos: ["Jueves", "Viernes", "Sábado", "Domingo"],
    nota: "Ayuda a cubrir la proteína y preservar músculo.",
  },
];

/* Devuelve true si el suplemento aplica ese día de la semana. */
function suplementoAplica(sup, nombreDia) {
  if (sup.aplicaTodos) return true;
  return (sup.diasActivos || []).includes(nombreDia);
}
