/* =============================================================
   nutrition.js  —  Tabla de calorías por alimento (despensa)
   Valores APROXIMADOS por porción común de cada producto del
   folder /Alimentos. Sirven para estimar/medir las calorías de
   las recetas y del menú, y para el objetivo de déficit calórico
   (pérdida de grasa/peso) con suficiente proteína (masa muscular).
   Fuentes: etiquetas de los productos y tablas estándar (USDA/CR).
   ============================================================= */

const ALIMENTOS_KCAL = [
  {
    grupo: "🥩 Carnes (res, cerdo, pollo, pavo)",
    items: [
      { nombre: "Bistec de Solomito", porcion: "150 g cocido", kcal: 210 },
      { nombre: "Bistec de Solomo", porcion: "150 g cocido", kcal: 240 },
      { nombre: "Bistec Vuelta de Lomo", porcion: "150 g cocido", kcal: 225 },
      { nombre: "New York Steak", porcion: "150 g cocido", kcal: 330 },
      { nombre: "Rib Eye Steak", porcion: "150 g cocido", kcal: 390 },
      { nombre: "Carne Molida 95% magra", porcion: "150 g cocida", kcal: 210 },
      { nombre: "El Arreo Mix (res para sopa)", porcion: "150 g cocida", kcal: 270 },
      { nombre: "Filete de Lomo de Cerdo", porcion: "150 g cocido", kcal: 210 },
      { nombre: "Costilla de Cerdo", porcion: "150 g cocida", kcal: 420 },
      { nombre: "Salchichón Don Cristóbal", porcion: "2 rodajas (40 g)", kcal: 120 },
      { nombre: "Filete de Pechuga Entera (pollo)", porcion: "150 g cocido", kcal: 180 },
      { nombre: "Fast Fixin' Nuggets de Pollo", porcion: "4 unidades (80 g)", kcal: 210 },
      { nombre: "Pechuga de Pavo Ahumada", porcion: "2 rebanadas (60 g)", kcal: 60 },
    ],
  },
  {
    grupo: "🐟 Pescados y mariscos",
    items: [
      { nombre: "Salmón", porcion: "150 g", kcal: 300 },
      { nombre: "Tilapia Congelada", porcion: "150 g", kcal: 145 },
      { nombre: "Atún Sardimar en agua", porcion: "1 lata (80 g escurrido)", kcal: 90 },
      { nombre: "Atún Sardimar en aceite de soya", porcion: "1 lata (80 g escurrido)", kcal: 160 },
      { nombre: "Atún Sardimar trocitos con vegetales", porcion: "1 lata (80 g)", kcal: 120 },
    ],
  },
  {
    grupo: "🥚 Huevos y lácteos",
    items: [
      { nombre: "Huevos de Pastoreo", porcion: "1 unidad", kcal: 72 },
      { nombre: "Leche con Proteína Delactosada", porcion: "1 taza (240 ml)", kcal: 120 },
      { nombre: "Leche de Almendras Vainilla", porcion: "1 taza (240 ml)", kcal: 40 },
      { nombre: "Nikkos Kéfir", porcion: "1 taza (200 ml)", kcal: 110 },
      { nombre: "Nikkos Yogurt Griego Natural", porcion: "¾ taza (110 g)", kcal: 90 },
      { nombre: "Nikkos Yogurt Griego Vainilla", porcion: "¾ taza (110 g)", kcal: 110 },
      { nombre: "Queso crema Dos Pinos delactomy", porcion: "2 cdas (30 g)", kcal: 90 },
      { nombre: "Queso Feta", porcion: "30 g", kcal: 75 },
      { nombre: "Queso Mozzarella Rallado", porcion: "30 g", kcal: 85 },
      { nombre: "Mantequilla Dos Pinos", porcion: "1 cdta (5 g)", kcal: 36 },
    ],
  },
  {
    grupo: "🍚 Granos y carbohidratos",
    items: [
      { nombre: "Arroz bio fortificado", porcion: "½ taza cocido (90 g)", kcal: 130 },
      { nombre: "Arroz Roland para Sushi", porcion: "½ taza cocido (90 g)", kcal: 140 },
      { nombre: "Avena Tosh manzana-canela", porcion: "⅓ taza seca (35 g)", kcal: 130 },
      { nombre: "Pan Integral con Semillas (Brohders)", porcion: "1 rebanada", kcal: 90 },
      { nombre: "Pan Sourdough Masa Madre", porcion: "1 rebanada (30 g)", kcal: 80 },
      { nombre: "Pasta Espagueti", porcion: "¾ taza cocida (75 g)", kcal: 110 },
      { nombre: "Tortilla Tortirica", porcion: "1 unidad", kcal: 120 },
      { nombre: "Papa Blanca Nacional", porcion: "½ taza (100 g)", kcal: 85 },
      { nombre: "Camote", porcion: "½ (100 g)", kcal: 90 },
      { nombre: "Yuca", porcion: "100 g cocida", kcal: 160 },
      { nombre: "Plátano Maduro", porcion: "½ (75 g)", kcal: 90 },
      { nombre: "Cereal Jacks Trijuela", porcion: "¾ taza (30 g)", kcal: 120 },
      { nombre: "Granola con Almendras y Arándanos", porcion: "2 cdas (20 g)", kcal: 90 },
      { nombre: "Galleta María", porcion: "1 unidad", kcal: 30 },
      { nombre: "Galleta Soda", porcion: "1 unidad", kcal: 25 },
      { nombre: "Galletas de Arroz Integral", porcion: "1 unidad", kcal: 35 },
      { nombre: "Nutri Grain Barras", porcion: "1 barra", kcal: 120 },
      { nombre: "Empanizador Roland panko", porcion: "3 cdas (20 g)", kcal: 70 },
    ],
  },
  {
    grupo: "🥦 Verduras",
    items: [
      { nombre: "Apio", porcion: "1 tallo", kcal: 8 },
      { nombre: "Brócoli", porcion: "1 taza", kcal: 30 },
      { nombre: "Cebolla Morada", porcion: "½ unidad", kcal: 20 },
      { nombre: "Cebollino", porcion: "2 cdas", kcal: 2 },
      { nombre: "Chayote", porcion: "1 taza", kcal: 25 },
      { nombre: "Chile Dulce", porcion: "½ unidad", kcal: 15 },
      { nombre: "Chile Jalapeño", porcion: "1 unidad", kcal: 4 },
      { nombre: "Culantro", porcion: "al gusto", kcal: 1 },
      { nombre: "Espárragos", porcion: "6 unidades", kcal: 20 },
      { nombre: "Hongo Blanco", porcion: "1 taza", kcal: 20 },
      { nombre: "Hongo Crimini", porcion: "1 taza", kcal: 20 },
      { nombre: "Kale", porcion: "1 taza", kcal: 10 },
      { nombre: "Ensalada Lechuga Mixta", porcion: "2 tazas", kcal: 15 },
      { nombre: "Pepino", porcion: "½ unidad", kcal: 8 },
      { nombre: "Perejil", porcion: "al gusto", kcal: 2 },
      { nombre: "Remolacha", porcion: "1 cocida", kcal: 35 },
      { nombre: "Tomate", porcion: "1 unidad", kcal: 22 },
      { nombre: "Zanahoria", porcion: "1 unidad", kcal: 25 },
      { nombre: "Zucchini", porcion: "½ unidad", kcal: 15 },
      { nombre: "Jengibre", porcion: "1 rodaja", kcal: 5 },
      { nombre: "Alcachofas Marinadas (Manuel Mateo)", porcion: "100 g", kcal: 60 },
      { nombre: "Vlasic Pepinillo en Rodajas", porcion: "5 rodajas", kcal: 5 },
    ],
  },
  {
    grupo: "🍎 Frutas",
    items: [
      { nombre: "Aguacate", porcion: "½ (75 g)", kcal: 120 },
      { nombre: "Banano", porcion: "1 unidad", kcal: 105 },
      { nombre: "Arándanos Secos", porcion: "1 cda", kcal: 40 },
      { nombre: "Ciruela", porcion: "1 unidad", kcal: 30 },
      { nombre: "Frutas Silvestres", porcion: "½ taza", kcal: 40 },
      { nombre: "Kiwi Sun Gold", porcion: "1 unidad", kcal: 42 },
      { nombre: "Limón Mandarino", porcion: "1 unidad (jugo)", kcal: 10 },
      { nombre: "Mango", porcion: "½ taza", kcal: 50 },
      { nombre: "Manzana Verde", porcion: "1 unidad", kcal: 80 },
      { nombre: "Melón", porcion: "½ taza", kcal: 30 },
      { nombre: "Piña", porcion: "½ taza", kcal: 40 },
      { nombre: "Uva Verde sin Semillas", porcion: "½ taza", kcal: 50 },
    ],
  },
  {
    grupo: "🫘 Legumbres y untables",
    items: [
      { nombre: "Frijol Santa Cruz molido rojo", porcion: "½ taza (120 g)", kcal: 150 },
      { nombre: "Mantequilla de Almendras Cremosa", porcion: "1 cda (16 g)", kcal: 100 },
      { nombre: "Mantequilla de Maní Cremosa", porcion: "1 cda (16 g)", kcal: 95 },
      { nombre: "St Dalfour Mermelada", porcion: "1 cdta", kcal: 10 },
    ],
  },
  {
    grupo: "🫒 Aceites y condimentos",
    items: [
      { nombre: "Aceite de Oliva Extra Virgen", porcion: "1 cdta (5 ml)", kcal: 40 },
      { nombre: "Aceite Oliva Great Value (spray)", porcion: "1 spray", kcal: 5 },
      { nombre: "Ajos", porcion: "1 diente", kcal: 4 },
      { nombre: "Sal gruesa himalaya / Sal Sol", porcion: "al gusto", kcal: 0 },
      { nombre: "Paprika / Pimienta Negra", porcion: "al gusto", kcal: 2 },
      { nombre: "Vinagre de Arroz Kikkoman", porcion: "1 cdta", kcal: 2 },
      { nombre: "Salsa Kikkoman Soya (reducida sodio)", porcion: "1 cdta", kcal: 3 },
      { nombre: "Salsa Worcestershire", porcion: "1 cdta", kcal: 5 },
      { nombre: "Salsa Criolla Lizano Suave", porcion: "1 cdta", kcal: 5 },
      { nombre: "Salsa picante Ajinka", porcion: "1 cdta", kcal: 2 },
      { nombre: "Sirope Maple Sugar Free", porcion: "1 cdta", kcal: 5 },
    ],
  },
  {
    grupo: "💊 Suplementos",
    items: [
      { nombre: "Dymatize ISO100 (whey)", porcion: "1 scoop (30 g)", kcal: 110 },
      { nombre: "Creatina Green Sport", porcion: "1 scoop (5 g)", kcal: 0 },
      { nombre: "Youtheory Colágeno", porcion: "1 porción", kcal: 35 },
      { nombre: "Electrolitos (fresa-kiwi / lima-limón)", porcion: "1 sobre", kcal: 15 },
      { nombre: "Vitamina C Efervescente", porcion: "1 tableta", kcal: 10 },
      { nombre: "Complejo B Efervescente", porcion: "1 tableta", kcal: 5 },
    ],
  },
  {
    grupo: "☕ Bebidas",
    items: [
      { nombre: "Café Kapiwo / Starbucks (negro)", porcion: "1 taza", kcal: 5 },
      { nombre: "Florida's Natural Jugo de Naranja", porcion: "½ taza (120 ml)", kcal: 55 },
    ],
  },
  {
    grupo: "🍮 Postres",
    items: [
      { nombre: "Flan Coco / Vainilla Caramelo", porcion: "1 porción", kcal: 150 },
      { nombre: "Gelatina Diet (todas)", porcion: "1 taza", kcal: 10 },
    ],
  },
];

/* Mapa plano nombre→kcal por porción (para estimaciones rápidas). */
const ALIMENTO_KCAL_MAP = (() => {
  const m = {};
  ALIMENTOS_KCAL.forEach((g) => g.items.forEach((it) => { m[it.nombre] = { porcion: it.porcion, kcal: it.kcal }; }));
  return m;
})();
