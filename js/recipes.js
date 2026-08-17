/* =============================================================
   recipes.js  —  Recetas paso a paso
   Clave = texto EXACTO del campo "dish" en menus.js.
   Cada receta: { tiempo, ingredientes[], pasos[] }.
   Las porciones por persona siguen indicándose en la tarjeta del menú.
   ============================================================= */

const RECETAS = {
  /* ---------- DESAYUNOS ---------- */
  "Huevos revueltos con pavo y aguacate + café proteico": {
    tiempo: "10 min",
    opciones: [
      { n: "Opción 1 — Clásica", items: ["2 huevos", "2 rebanadas (60 g) de pechuga de pavo ahumada", "½ aguacate (75 g) en rodajas", "1 taza de vegetales verdes", "Café + 120 ml de leche proteica delactosada"] },
      { n: "Opción 2 — Con pan masa madre", items: ["3 huevos revueltos", "2 rebanadas (60 g) de pan masa madre tostado", "½ aguacate untado (75 g)", "Café con leche proteica"], nota: "Si tienes frijoles molidos, unta 3 cdas en vez del aguacate." },
      { n: "Opción 3 — Alta proteína", items: ["2 huevos duros", "1 scoop (30 g) de whey disuelto en el café con leche", "½ aguacate (75 g)", "1 rebanada (30 g) de pan masa madre"] },
    ],
    ingredientes: ["Huevos de pastoreo", "Pechuga de pavo ahumada", "½ aguacate", "Vegetales verdes", "Sal, pimienta", "Café + leche proteica delactosada"],
    pasos: [
      "Batir los huevos con sal y pimienta.",
      "Saltear en sartén con spray de aceite; agregar el pavo picado.",
      "Servir con aguacate en rodajas y vegetales verdes al lado.",
      "Preparar el café con leche proteica delactosada (12 g).",
    ],
  },
  "Waffle salado de avena con roast beef + café proteico": {
    tiempo: "15 min",
    opciones: [
      { n: "Opción 1 — Waffle de avena", items: ["⅓ taza (35 g) de avena Tosh", "1 huevo", "60 ml de leche de almendra", "3 rebanadas (60 g) de roast beef o pavo", "Café con leche proteica"] },
      { n: "Opción 2 — Con pan masa madre", items: ["2 rebanadas (60 g) de pan masa madre tostado", "2 huevos duros en rodajas", "3 rebanadas de roast beef", "½ aguacate (75 g)"] },
      { n: "Opción 3 — Rápida con creatina", items: ["2 huevos revueltos", "60 g de roast beef", "1 taza de vegetales salteados", "Café con 5 g de creatina y leche proteica"], nota: "La creatina (5 g) se disuelve bien en el café con leche." },
    ],
    ingredientes: ["⅓ taza de avena Tosh", "1 huevo", "Sal, pizca de bicarbonato", "Leche de coco/almendra", "¼ cdta de royal", "Roast beef / pavo", "Café proteico"],
    pasos: [
      "Licuar avena, huevo, sal, bicarbonato, royal y un chorrito de leche hasta formar mezcla.",
      "Cocinar en waflera hasta dorar.",
      "Rellenar o acompañar con las tajadas de roast beef o pavo.",
      "Servir con café con leche proteica.",
    ],
  },
  "Torta de huevo con vegetales + tortirrica + café proteico": {
    tiempo: "12 min",
    opciones: [
      { n: "Opción 1 — Con tortirrica", items: ["2 huevos", "1 taza de kale y hongos", "2 tortirricas", "Café con leche proteica"] },
      { n: "Opción 2 — Con pan masa madre", items: ["2 huevos", "1 taza de vegetales", "1 rebanada (30 g) de pan masa madre", "½ aguacate (75 g)"] },
      { n: "Opción 3 — Extra proteica", items: ["3 claras + 1 huevo", "1 taza de vegetales", "40 g de queso feta", "Café con leche proteica"] },
    ],
    ingredientes: ["Huevos", "Kale", "Hongos", "Cebolla", "Sal, pimienta", "Tortirricas", "Café proteico"],
    pasos: [
      "Saltear vegetales picados con spray de aceite.",
      "Agregar los huevos batidos y cocinar como torta, volteando una vez.",
      "Acompañar con tortirricas y café con leche proteica.",
    ],
  },
  "Pancake proteico + huevos revueltos + café proteico": {
    tiempo: "15 min",
    opciones: [
      { n: "Opción 1 — Pancake proteico", items: ["½ taza (45 g) de avena", "1 huevo", "½ scoop (15 g) de whey", "canela y vainilla", "2 huevos revueltos aparte"] },
      { n: "Opción 2 — Sin avena", items: ["2 huevos + 2 claras", "1 scoop (30 g) de whey en el café con leche", "1 rebanada de pan masa madre", "½ aguacate (75 g)"] },
      { n: "Opción 3 — Con fruta", items: ["1 pancake proteico", "½ taza (75 g) de piña o melón", "1 cda de mantequilla de almendras"] },
    ],
    ingredientes: ["½ taza de avena", "1 huevo", "½ scoop whey Dymatize", "Bicarbonato, royal", "Canela, vainilla", "Huevos extra", "Café proteico"],
    pasos: [
      "Licuar avena, huevo, whey, pizca de bicarbonato, royal, canela y vainilla.",
      "Cocinar el pancake en sartén con spray, a fuego medio.",
      "Aparte, revolver los huevos con vegetales.",
      "Servir con café con leche proteica.",
    ],
  },
  "Torta de huevo con arroz fortificado + café proteico": {
    tiempo: "15 min",
    opciones: [
      { n: "Opción 1 — Torta con arroz", items: ["2 huevos", "½ taza (90 g) de arroz bio fortificado", "chile dulce y cebolla al gusto", "Café con leche proteica"] },
      { n: "Opción 2 — Enrollado (Lucía)", items: ["2 huevos", "½ taza de arroz fortificado", "1 tortilla de trigo", "3 cdas de salsa de tomate natural"] },
      { n: "Opción 3 — Baja en carbo (Diana)", items: ["3 huevos", "1 taza de vegetales salteados", "½ aguacate (75 g)"] },
    ],
    ingredientes: ["Huevos", "½ taza de arroz bio fortificado", "Chile dulce y cebolla", "Tortilla (para Lucía)", "Café proteico"],
    pasos: [
      "Saltear el arroz fortificado con chile dulce y cebolla picados.",
      "Hacer una torta fina de huevo en el sartén.",
      "Rellenar con el arroz salteado; enrollar en tortilla (Lucía) o comer directo (Diana).",
      "Acompañar con café con leche proteica.",
    ],
  },
  "Batido verde + huevos": {
    tiempo: "8 min",
    opciones: [
      { n: "Opción 1 — Batido verde", items: ["1 taza de kale", "½ pepino", "½ manzana verde", "1 scoop (30 g) de whey", "200 ml de agua o leche de almendra", "hielo", "2 huevos cocidos"] },
      { n: "Opción 2 — Batido cremoso", items: ["1 scoop (30 g) de whey", "200 ml de leche de almendra", "1 cda de mantequilla de almendras", "½ banano", "2 huevos duros"] },
      { n: "Opción 3 — Sin licuadora", items: ["2 huevos revueltos", "1 rebanada de pan masa madre", "½ aguacate (75 g)", "café con 5 g de creatina"] },
    ],
    ingredientes: ["Kale o espinaca", "Pepino", "½ manzana verde", "1 scoop whey", "Agua o leche de almendras", "Hielo", "Huevos"],
    pasos: [
      "Licuar kale, pepino, manzana, whey y líquido con hielo hasta suavizar.",
      "Cocinar los huevos al gusto (revueltos o cocidos).",
      "Servir de inmediato.",
    ],
  },
  "Omelette de vegetales con queso + café proteico": {
    tiempo: "12 min",
    opciones: [
      { n: "Opción 1 — Con feta", items: ["2 huevos", "1 taza de hongos y kale", "40 g de queso feta", "Café con leche proteica"] },
      { n: "Opción 2 — Con pan", items: ["2 huevos", "1 taza de vegetales", "1 rebanada de pan masa madre", "½ aguacate (75 g)"] },
      { n: "Opción 3 — Con pavo", items: ["3 huevos", "60 g de pavo picado", "1 taza de vegetales"] },
    ],
    ingredientes: ["Huevos", "Hongos crimini", "Kale", "Queso feta", "Sal, pimienta", "Café proteico"],
    pasos: [
      "Saltear hongos y kale con spray de aceite.",
      "Verter los huevos batidos, cocinar y agregar queso feta en el centro.",
      "Doblar el omelette y servir con café con leche proteica.",
    ],
  },

  /* ---------- ALMUERZOS ---------- */
  "Fajitas de res salteadas con vegetales": {
    tiempo: "20 min",
    opciones: [
      { n: "Opción 1 — Fajitas clásicas", items: ["150 g de bistec de solomito en tiras (Diana) / 170 g (Lucía)", "1 chile dulce", "½ cebolla morada", "1 zucchini", "1 cdta de aceite de oliva", "2 tazas de ensalada verde"] },
      { n: "Opción 2 — Con arroz (Lucía)", items: ["150–170 g de res en tiras", "vegetales salteados", "½ taza (90 g) de arroz", "ensalada"] },
      { n: "Opción 3 — Bowl", items: ["150 g de res", "1 taza de vegetales", "½ aguacate (75 g)", "pico de gallo"] },
    ],
    ingredientes: ["Bistec de solomito en tiras", "Chile dulce", "Cebolla morada", "Zucchini", "Sal, pimienta, ajo en polvo", "1-2 cdtas aceite de oliva", "Ensalada verde"],
    pasos: [
      "Condimentar la carne en tiras con sal, pimienta y ajo.",
      "Saltear a fuego alto en poco aceite hasta sellar; reservar.",
      "Saltear los vegetales en tiras hasta que queden al dente.",
      "Combinar carne y vegetales; servir con ensalada verde (y arroz para Lucía).",
    ],
  },
  "Crema de brócoli con pollo a la plancha": {
    tiempo: "25 min",
    opciones: [
      { n: "Opción 1 — Crema + pollo", items: ["2 tazas de brócoli", "1 diente de ajo", "1 taza de caldo de pollo", "150 g de pechuga (Diana) / 170 g (Lucía)"] },
      { n: "Opción 2 — Con leche de almendra", items: ["2 tazas de brócoli", "100 ml de leche de almendra", "150 g de pollo a la plancha"] },
      { n: "Opción 3 — Con arroz (Lucía)", items: ["crema de brócoli", "150–170 g de pollo", "½ taza (90 g) de arroz"] },
    ],
    ingredientes: ["Brócoli", "Ajo", "Caldo de pollo", "Filete de pechuga", "Sal, pimienta, perejil", "Leche de almendras (opcional)"],
    pasos: [
      "Hervir el brócoli con ajo y caldo hasta suave; licuar y sazonar.",
      "Salpimentar el pollo y cocinar a la plancha 4-5 min por lado.",
      "Servir la crema con el pollo encima o al lado (y arroz/frijoles para Lucía).",
    ],
  },
  "Pasta con carne molida y salsa de tomate": {
    tiempo: "25 min",
    opciones: [
      { n: "Opción 1 — Pasta boloñesa (Lucía)", items: ["150 g de carne molida 95% magra", "½ taza de salsa de tomate", "¾ taza (75 g) de pasta cocida", "1 taza de brócoli y zanahoria"] },
      { n: "Opción 2 — Sobre vegetales (Diana)", items: ["150 g de carne molida", "½ taza de salsa de tomate", "2 tazas de zucchini en tiras (como fideos)"] },
      { n: "Opción 3 — Con arroz", items: ["150 g de carne molida en salsa", "½ taza (90 g) de arroz", "ensalada"] },
    ],
    ingredientes: ["Carne molida 95% magra", "Salsa de tomate", "Cebolla, ajo", "Brócoli y zanahoria", "Pasta espagueti", "Sal, pimienta, hierbas italianas"],
    pasos: [
      "Sofreír cebolla y ajo; agregar la carne molida y cocinar.",
      "Incorporar salsa de tomate y hierbas; dejar reducir.",
      "Cocinar la pasta al dente (solo la porción de Lucía).",
      "Servir la carne sobre pasta (Lucía) o sobre vegetales (Diana).",
    ],
  },
  "Sopa de pollo con papa y vegetales": {
    tiempo: "35 min",
    opciones: [
      { n: "Opción 1 — Sopa completa", items: ["150 g de pechuga", "1 papa mediana (Lucía) / sin papa (Diana)", "1 chayote", "1 zanahoria", "caldo, ajo y culantro"] },
      { n: "Opción 2 — Extra vegetales (Diana)", items: ["150 g de pollo", "2 tazas de chayote, zanahoria y brócoli", "sin papa"] },
      { n: "Opción 3 — Con arroz (Lucía)", items: ["sopa de pollo", "½ taza de arroz cocido añadido al servir"] },
    ],
    ingredientes: ["Filete de pechuga", "Papa blanca", "Chayote, zanahoria", "El Arreo mix (caldo), ajo, culantro", "Sal, pimienta"],
    pasos: [
      "Cocinar el pollo en caldo con ajo y olores.",
      "Agregar papa y vegetales; hervir hasta suaves.",
      "Rectificar sal; servir (Diana sin papa, más vegetales; Lucía con arroz).",
    ],
  },
  "Tilapia a la plancha con puré de vegetales": {
    tiempo: "20 min",
    opciones: [
      { n: "Opción 1 — Tilapia al limón", items: ["150 g de filete de tilapia", "jugo de ½ limón mandarino", "1 chayote y 1 zanahoria en puré", "1 cdta de mantequilla ligera", "2 tazas de ensalada"] },
      { n: "Opción 2 — Con vegetales asados", items: ["150 g de tilapia con jugo de ½ limón y ajo", "1 taza de zucchini y chile asados"] },
      { n: "Opción 3 — Con arroz (Lucía)", items: ["150–170 g de tilapia al limón", "½ taza (90 g) de arroz", "ensalada"], nota: "El limón realza el sabor y evita que el pescado sepa fuerte: exprime al cocinar y otro poco al servir." },
    ],
    ingredientes: ["Filete de tilapia", "Limón mandarino", "Chayote", "Zanahoria", "Sal, pimienta, mantequilla ligera", "Ensalada"],
    pasos: [
      "Salpimentar la tilapia y cocinar a la plancha con unas gotas de limón, 3-4 min por lado.",
      "Hervir chayote y zanahoria y hacer puré con un toque de mantequilla ligera.",
      "Servir con ensalada (puré de papa solo para Lucía).",
    ],
  },
  "Res al horno con vegetales asados": {
    tiempo: "30 min",
    opciones: [
      { n: "Opción 1 — New York con vegetales", items: ["150 g de New York steak (Diana) / 180 g (Lucía)", "1 zucchini", "1 chile dulce", "½ cebolla morada", "1 cdta de aceite de oliva"] },
      { n: "Opción 2 — Con camote (Lucía)", items: ["150–180 g de res", "vegetales asados", "½ camote (100 g) al horno"] },
      { n: "Opción 3 — Con ensalada (Diana)", items: ["150 g de res", "2 tazas de ensalada", "½ aguacate (75 g)"] },
    ],
    ingredientes: ["New York steak", "Zucchini", "Chile dulce", "Cebolla morada", "Sal, pimienta, ajo", "Aceite de oliva"],
    pasos: [
      "Precalentar el horno a 200 °C.",
      "Condimentar la carne y los vegetales; colocar en bandeja con spray.",
      "Hornear 18-22 min según término deseado.",
      "Servir (Diana solo vegetales; Lucía con arroz o camote).",
    ],
  },
  "Meal prep: pollo desmechado con vegetales (cocinar de más)": {
    tiempo: "40 min (rinde 2-3 días)",
    opciones: [
      { n: "Opción 1 — Pollo desmechado base", items: ["600 g de pechuga (rinde 2–3 días)", "cebolla, chile, culantro", "caldo y ajo", "chayote y zanahoria"] },
      { n: "Opción 2 — Mechada en tomate", items: ["pollo desmechado", "1 taza de salsa de tomate", "chile dulce"] },
      { n: "Opción 3 — Para bowls", items: ["pollo desmechado (150 g por porción)", "½ taza de arroz (Lucía)", "½ aguacate (75 g)", "vegetales"] },
    ],
    ingredientes: ["Varios filetes de pechuga", "Cebolla, chile, culantro", "Caldo, ajo", "Chayote, zanahoria", "Sal, pimienta"],
    pasos: [
      "Cocinar el pollo en caldo con olores hasta que se deshaga.",
      "Desmechar y guardar en porciones para la semana.",
      "Cocinar vegetales aparte; porcionar en recipientes.",
      "Refrigerar/congelar etiquetado por día.",
    ],
  },

  /* ---------- CENAS ---------- */
  "Pollo a la plancha con chayote y zanahoria": {
    tiempo: "20 min",
    opciones: [
      { n: "Opción 1 — Plancha simple", items: ["150 g de pechuga", "1 chayote", "1 zanahoria", "ajo, sal y pimienta"] },
      { n: "Opción 2 — Con ½ papa (Lucía)", items: ["150 g de pollo", "chayote y zanahoria", "½ papa cocida"] },
      { n: "Opción 3 — Con ensalada", items: ["150 g de pollo", "2 tazas de ensalada", "½ aguacate (75 g)"] },
    ],
    ingredientes: ["Filete de pechuga", "Chayote", "Zanahoria", "Sal, pimienta, ajo", "Aceite en spray"],
    pasos: [
      "Salpimentar el pollo y cocinar a la plancha.",
      "Saltear o hervir chayote y zanahoria al dente.",
      "Servir (½ papa solo para Lucía). Dejar listo antes de la clase.",
    ],
  },
  "Wrap de pollo asado (dejar preparado — ambas con clase)": {
    tiempo: "15 min (armar con antelación)",
    opciones: [
      { n: "Opción 1 — Wrap en tortilla (Lucía)", items: ["120 g de pollo asado desmechado", "1 tortilla de trigo", "30 g de queso mozzarella", "lechuga, tomate, pepinillo"] },
      { n: "Opción 2 — En hojas de lechuga (Diana)", items: ["120 g de pollo asado", "hojas de lechuga como tortilla", "30 g de queso", "tomate"] },
      { n: "Opción 3 — Con atún", items: ["1 lata (80 g escurrido) de atún en agua", "1 tortilla o lechuga", "½ aguacate (75 g)"] },
    ],
    ingredientes: ["Pollo asado desmechado", "Tortilla (Lucía)", "Queso mozzarella", "Lechuga, tomate, pepinillo"],
    pasos: [
      "Mezclar el pollo con un poco de queso.",
      "Armar el wrap con lechuga y tomate (Lucía en tortilla; Diana en hojas de lechuga).",
      "Envolver y refrigerar listo para tomar antes de clase.",
    ],
  },
  "Salmón al horno con espárragos (Diana con clase virtual: dejar listo)": {
    tiempo: "20 min",
    opciones: [
      { n: "Opción 1 — Salmón al limón y ajo", items: ["150 g de salmón", "jugo de ½ limón", "1 diente de ajo", "8 espárragos", "1 zucchini", "1 cdta de aceite de oliva"] },
      { n: "Opción 2 — Con ensalada", items: ["150 g de salmón al limón", "2 tazas de ensalada verde", "½ aguacate (75 g)"] },
      { n: "Opción 3 — Con camote (Lucía)", items: ["150–170 g de salmón al limón", "espárragos", "½ camote (100 g) al horno"], nota: "Exprime limón sobre el salmón antes de hornear y otro poco al servir." },
    ],
    ingredientes: ["Salmón", "Espárragos", "Zucchini", "Limón, ajo", "Sal, pimienta, aceite de oliva"],
    pasos: [
      "Precalentar el horno a 200 °C.",
      "Colocar salmón y vegetales en bandeja; sazonar con limón, ajo y aceite.",
      "Hornear 12-15 min. Dejar listo para calentar durante la clase.",
    ],
  },
  "Sopa de carne con vegetales (dejar hecha desde la tarde)": {
    tiempo: "45 min",
    opciones: [
      { n: "Opción 1 — Sopa de carne", items: ["150 g de carne para sopa", "1 taza de brócoli, chayote y zanahoria", "caldo, ajo, culantro"] },
      { n: "Opción 2 — Con camote (Lucía)", items: ["sopa de carne", "½ camote (100 g) en cubos"] },
      { n: "Opción 3 — Extra proteica", items: ["carne para sopa + 1 huevo duro", "vegetales", "sin almidón (Diana)"] },
    ],
    ingredientes: ["El Arreo mix para sopas", "Brócoli, chayote, zanahoria", "Camote (Lucía)", "Caldo, ajo, culantro", "Sal, pimienta"],
    pasos: [
      "Cocinar la carne en caldo con olores hasta suave.",
      "Agregar vegetales y hervir.",
      "Rectificar sal; dejar hecha desde la tarde para ambas.",
    ],
  },
  "Canelones o revuelto de atún con ensalada": {
    tiempo: "20 min",
    opciones: [
      { n: "Opción 1 — Revuelto de atún (Diana)", items: ["1 lata (80 g escurrido) de atún en agua", "½ cebolla y chile", "3 cdas de salsa de tomate", "2 tazas de ensalada"] },
      { n: "Opción 2 — Canelones (Lucía)", items: ["atún con salsa de tomate", "3 canelones", "40 g de queso"] },
      { n: "Opción 3 — Ensalada de atún", items: ["1 lata de atún", "2 tazas de vegetales", "½ aguacate (75 g)", "jugo de ½ limón"] },
    ],
    ingredientes: ["Atún Sardimar en agua", "Cebolla, chile", "Salsa de tomate", "Canelones (Lucía)", "Ensalada verde"],
    pasos: [
      "Sofreír cebolla y chile; agregar el atún escurrido y salsa de tomate.",
      "Rellenar canelones (Lucía) o servir el revuelto sobre ensalada (Diana).",
      "Servir con 2 tazas de ensalada.",
    ],
  },
  "Cena libre balanceada / batido de proteína": {
    tiempo: "5-15 min",
    opciones: [
      { n: "Opción 1 — Batido de proteína", items: ["1 scoop (30 g) de whey", "200 ml de leche de almendra", "hielo", "canela"] },
      { n: "Opción 2 — Proteína + vegetales", items: ["150 g de proteína magra a elección", "2 tazas de vegetales"] },
      { n: "Opción 3 — Ligera", items: ["2 huevos duros", "1 taza de vegetales", "½ aguacate (75 g)"] },
    ],
    ingredientes: ["Proteína a elección + vegetales", "o 1 scoop whey + leche de almendras"],
    pasos: [
      "Elegir una proteína magra con vegetales, o preparar un batido de proteína.",
      "Mantener la cena ligera y dentro de la ventana (antes de 6 p. m.).",
    ],
  },
  "Crema de vegetales con proteína": {
    tiempo: "25 min",
    opciones: [
      { n: "Opción 1 — Crema + pollo", items: ["2 tazas de brócoli y zucchini", "1 diente de ajo", "1 taza de caldo", "150 g de pechuga"] },
      { n: "Opción 2 — Con pan (Lucía)", items: ["crema de vegetales", "150 g de proteína", "1 rebanada de pan masa madre"] },
      { n: "Opción 3 — Con whey", items: ["crema de vegetales", "1 scoop (30 g) de whey en batido aparte"] },
    ],
    ingredientes: ["Brócoli, zucchini", "Ajo, caldo", "Filete de pechuga", "Sal, pimienta, hierbas"],
    pasos: [
      "Hervir los vegetales con ajo y caldo; licuar y sazonar.",
      "Cocinar la proteína a la plancha.",
      "Servir la crema con la proteína (pan integral solo para Lucía).",
    ],
  },
};
