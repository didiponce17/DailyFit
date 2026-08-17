/* =============================================================
   menus.js  —  Menú semanal COMPARTIDO
   Una sola comida se cocina para ambas; cada tarjeta muestra la
   porción de Diana (bajo carbo) y de Lucía (estructurado) según
   su plan. Basado en la canasta básica y en los planes de la
   Dra. Karla Solís.
   Estructura por día:
     preworkout, desayuno, meriendaAM, almuerzo, meriendaPM, cena
   Cada comida: { dish, base[], diana, lucia }
   ============================================================= */

const MENU_SEMANAL = [
  /* ---------------- LUNES ---------------- */
  {
    dia: "Lunes",
    preworkout: {
      dish: "½ taza de fruta (antes de entrenar)",
      base: ["Piña", "Mango"],
      diana: "½ taza de piña o mango",
      lucia: "½ taza de piña o mango",
      kcal: { diana: 60, lucia: 60 },
    },
    desayuno: {
      dish: "Huevos revueltos con pavo y aguacate + café proteico",
      base: ["Huevos de Pastoreo", "Pechuga de Pavo Ahumada", "Aguacate", "Ensalada Lechuga Mixta"],
      diana: "3 huevos + 2 tajadas de pavo + ½ aguacate + vegetales. Café con leche proteica.",
      lucia: "2 huevos + 2 tajadas de pavo + 1 pan integral + ½ taza de fruta. Café con leche proteica.",
      kcal: { diana: 360, lucia: 400 },
    },
    meriendaAM: {
      dish: "Yogurt griego con arándanos",
      base: ["Nikkos Yogurt Griego Natural Descremado", "Arándanos Secos", "Mantequilla de Almendras Cremosa"],
      diana: "¾ taza yogurt natural + 1 cda de mantequilla de almendras.",
      lucia: "¾ taza yogurt natural + ½ taza fruta + galletas de arroz (1 almidón).",
      kcal: { diana: 200, lucia: 260 },
    },
    almuerzo: {
      dish: "Fajitas de res salteadas con vegetales",
      base: ["Bistec de Solomito", "Chile Dulce", "Cebolla Morada", "Zucchini", "Ensalada Lechuga Mixta"],
      diana: "150 g (1 taza) de fajitas + 2 tazas de ensalada verde. Sin arroz.",
      lucia: "90 g de fajitas + 2 tazas de ensalada + ⅔ taza de arroz.",
      kcal: { diana: 420, lucia: 520 },
    },
    meriendaPM: {
      dish: "Rollitos de pavo y queso",
      base: ["Pechuga de Pavo Ahumada", "Queso Feta", "Pepino"],
      diana: "3 tajadas de pavo + queso feta + pepino.",
      lucia: "2 tajadas de pavo + 1 pan integral (Lucía tiene clase presencial: dejar listo).",
      kcal: { diana: 150, lucia: 200 },
    },
    cena: {
      dish: "Pollo a la plancha con chayote y zanahoria",
      base: ["Filete de Pechuga Entera", "Chayote", "Zanahoria"],
      diana: "1 taza de pollo + 2 tazas de vegetales. (Cena ligera / batido opcional).",
      lucia: "½ taza pollo + ½ papa + 2 tazas de vegetales. Dejar cocinado antes de clase.",
      kcal: { diana: 310, lucia: 320 },
    },
  },
  /* ---------------- MARTES ---------------- */
  {
    dia: "Martes",
    preworkout: { dish: "½ taza de fruta", base: ["Piña", "Melón"], diana: "½ taza de fruta", lucia: "½ taza de fruta", kcal: { diana: 60, lucia: 60 } },
    desayuno: {
      dish: "Waffle salado de avena con roast beef + café proteico",
      base: ["Avena Tosh sin azúcar", "Huevos de Pastoreo", "Leche de Almendras", "Pechuga de Pavo Ahumada"],
      diana: "Waffle (⅓ taza avena + 1 huevo) + 4 tajadas de pavo/roast beef + ½ aguacate.",
      lucia: "Waffle (⅓ taza avena + 1 huevo) + 2 tajadas de pavo + ½ taza fruta.",
      kcal: { diana: 360, lucia: 390 },
    },
    meriendaAM: {
      dish: "Kéfir con fruta",
      base: ["Nikkos Kéfir sin lactosa", "Kiwi Sun Gold", "Mantequilla de Almendras Cremosa"],
      diana: "1 taza kéfir + 1 cda de mantequilla de almendras.",
      lucia: "1 taza kéfir + 1 kiwi + galletas de arroz.",
      kcal: { diana: 190, lucia: 250 },
    },
    almuerzo: {
      dish: "Crema de brócoli con pollo a la plancha",
      base: ["Brócoli", "Filete de Pechuga Entera", "Ajos", "Perejil"],
      diana: "Crema de vegetales + 1 taza de pollo. 2 tazas de vegetales.",
      lucia: "Crema de vegetales + 90 g pollo + ⅓ taza arroz.",
      kcal: { diana: 410, lucia: 520 },
    },
    meriendaPM: {
      dish: "Tortilla con carne mechada",
      base: ["Tortilla Tortirica", "Carne Molida 95% Magro", "Cebolla Morada"],
      diana: "¼ taza carne mechada + vegetales (sin tortilla).",
      lucia: "1 tortilla + ¼ taza carne mechada.",
      kcal: { diana: 160, lucia: 200 },
    },
    cena: {
      dish: "Wrap de pollo asado (dejar preparado — ambas con clase)",
      base: ["Tortilla Tortirica", "Filete de Pechuga Entera", "Queso Mozzarella Rallado", "Ensalada Lechuga Mixta", "Tomate"],
      diana: "½ taza pollo + queso + 2 tazas de lechuga y tomate (sin tortilla).",
      lucia: "1 tortilla + ½ taza pollo + ¼ taza queso + lechuga y tomate.",
      kcal: { diana: 320, lucia: 360 },
    },
  },
  /* ---------------- MIÉRCOLES ---------------- */
  {
    dia: "Miércoles",
    preworkout: { dish: "½ taza de fruta", base: ["Mango"], diana: "½ taza de mango", lucia: "½ taza de mango", kcal: { diana: 60, lucia: 60 } },
    desayuno: {
      dish: "Torta de huevo con vegetales + tortirrica + café proteico",
      base: ["Huevos de Pastoreo", "Kale", "Hongo Blanco", "Tortilla Tortirica"],
      diana: "Torta de 3 huevos con vegetales + 2 tortirricas + ½ aguacate.",
      lucia: "Torta de 2 huevos con vegetales + 2 tortirricas + ½ taza fruta.",
      kcal: { diana: 360, lucia: 400 },
    },
    meriendaAM: {
      dish: "Manzana con mantequilla de almendras",
      base: ["Manzana Verde", "Mantequilla de Almendras Cremosa"],
      diana: "½ manzana + 2 cdtas mantequilla de almendras.",
      lucia: "1 manzana + 2 cdtas mantequilla de almendras + galletas de arroz.",
      kcal: { diana: 190, lucia: 250 },
    },
    almuerzo: {
      dish: "Pasta con carne molida y salsa de tomate",
      base: ["Pasta Espagueti", "Carne Molida 95% Magro", "Tomate", "Brócoli", "Zanahoria"],
      diana: "¾ taza carne molida + 1 taza de brócoli y zanahoria (sin pasta).",
      lucia: "¾ taza carne molida + ⅔ taza de pasta + 1 taza de vegetales.",
      kcal: { diana: 410, lucia: 520 },
    },
    meriendaPM: {
      dish: "Pan integral con pavo y queso",
      base: ["Brohders Pan Integral con Semillas", "Pechuga de Pavo Ahumada", "Queso Mozzarella Rallado"],
      diana: "Pavo + queso enrollado con pepinillo (sin pan).",
      lucia: "1 pan integral + 1 tajada de pavo + 1 queso.",
      kcal: { diana: 150, lucia: 200 },
    },
    cena: {
      dish: "Salmón al horno con espárragos (Diana con clase virtual: dejar listo)",
      base: ["Salmón", "Espárragos", "Zucchini"],
      diana: "1 taza de salmón + 2 tazas de vegetales.",
      lucia: "½ taza salmón + ½ camote + 2 tazas de vegetales.",
      kcal: { diana: 340, lucia: 360 },
    },
  },
  /* ---------------- JUEVES ---------------- */
  {
    dia: "Jueves",
    preworkout: { dish: "½ taza de fruta", base: ["Piña"], diana: "½ taza de piña", lucia: "½ taza de piña", kcal: { diana: 60, lucia: 60 } },
    desayuno: {
      dish: "Pancake proteico + huevos revueltos + café proteico",
      base: ["Avena Tosh sin azúcar", "Huevos de Pastoreo", "Dymatize ISO100 Vainilla (whey)"],
      diana: "Pancake (½ taza avena + 1 huevo + ½ scoop whey) + 2 huevos revueltos con vegetales.",
      lucia: "Pancake (½ taza avena + 1 huevo) + 2 huevos + ½ taza fruta.",
      kcal: { diana: 370, lucia: 400 },
    },
    meriendaAM: {
      dish: "Yogurt con granola",
      base: ["Nikkos Yogurt Griego de Vainilla", "Granola con Almendras y Arándanos sin azúcar"],
      diana: "¾ taza yogurt + 1 cda de granola sin azúcar.",
      lucia: "¾ taza yogurt + granola sin azúcar (1 almidón).",
      kcal: { diana: 190, lucia: 250 },
    },
    almuerzo: {
      dish: "Sopa de pollo con papa y vegetales",
      base: ["El Arreo Mix para Sopas", "Filete de Pechuga Entera", "Papa Blanca Nacional", "Chayote", "Zanahoria"],
      diana: "1 taza de pollo + 2 tazas de vegetales (sin papa).",
      lucia: "1 taza de sopa de pollo con papa + ⅓ taza arroz.",
      kcal: { diana: 400, lucia: 500 },
    },
    meriendaPM: {
      dish: "Galleta soda con pavo (dejar listo — ambas con clase)",
      base: ["Galleta Soda", "Pechuga de Pavo Ahumada"],
      diana: "2 tajadas de pavo + pepino (sin galleta).",
      lucia: "1 paquete de galleta soda + 2 tajadas de pavo.",
      kcal: { diana: 150, lucia: 200 },
    },
    cena: {
      dish: "Sopa de carne con vegetales (dejar hecha desde la tarde)",
      base: ["El Arreo Mix para Sopas", "Brócoli", "Chayote", "Zanahoria"],
      diana: "½ taza trocitos de carne + 2 tazas de vegetales.",
      lucia: "½ taza carne + ½ camote + 2 tazas de vegetales.",
      kcal: { diana: 320, lucia: 340 },
    },
  },
  /* ---------------- VIERNES ---------------- */
  {
    dia: "Viernes",
    preworkout: { dish: "½ taza de fruta", base: ["Melón", "Mango"], diana: "½ taza de fruta", lucia: "½ taza de fruta", kcal: { diana: 60, lucia: 60 } },
    desayuno: {
      dish: "Torta de huevo con arroz fortificado + café proteico",
      base: ["Huevos de Pastoreo", "Arroz bio fortificado", "Tortilla Tortirica", "Aguacate"],
      diana: "Torta de 2 huevos rellena de ½ taza de arroz salteado con vegetales (sin tortilla) + ½ aguacate.",
      lucia: "Burrito: 1 tortilla + torta de 2 huevos + ½ taza de arroz + ½ taza fruta.",
      kcal: { diana: 360, lucia: 410 },
    },
    meriendaAM: {
      dish: "Batido con fruta y whey",
      base: ["Dymatize ISO100 Vainilla (whey)", "Frutas Silvestres", "Leche de Almendras"],
      diana: "Batido: 1 scoop whey + ½ taza frutos rojos + leche de almendras.",
      lucia: "Batido: 1 scoop whey + ½ taza frutos rojos + leche de almendras + ½ banano.",
      kcal: { diana: 200, lucia: 260 },
    },
    almuerzo: {
      dish: "Tilapia a la plancha con puré de vegetales",
      base: ["Tilapia Congelada", "Chayote", "Zanahoria", "Ensalada Lechuga Mixta"],
      diana: "1 taza de tilapia + 2 tazas de vegetales (sin papa).",
      lucia: "90 g tilapia + 1 taza puré de papa + vegetales.",
      kcal: { diana: 400, lucia: 500 },
    },
    meriendaPM: {
      dish: "Pan integral con roast beef",
      base: ["Pan Sourdough Masa Madre", "Bistec Vuelta de Lomo", "Tomate", "Pepinillo en Rodajas"],
      diana: "Roast beef + tomate y pepinillo (sin pan).",
      lucia: "1 pan integral + 2 tajadas de roast beef + tomate.",
      kcal: { diana: 150, lucia: 200 },
    },
    cena: {
      dish: "Canelones o revuelto de atún con ensalada",
      base: ["Atún Sardimar trozos en agua", "Ensalada Lechuga Mixta", "Zucchini"],
      diana: "1 taza de atún revuelto con vegetales + 2 tazas de ensalada.",
      lucia: "Pasta rellena con ¼ taza de atún + 2 tazas de ensalada.",
      kcal: { diana: 330, lucia: 360 },
    },
  },
  /* ---------------- SÁBADO ---------------- */
  {
    dia: "Sábado",
    preworkout: { dish: "Descanso activo — fruta opcional", base: ["Melón"], diana: "½ taza de melón (opcional).", lucia: "½ taza de melón (opcional).", kcal: { diana: 60, lucia: 60 } },
    desayuno: {
      dish: "Batido verde + huevos",
      base: ["Kale", "Pepino", "Manzana Verde", "Dymatize ISO100 Vainilla (whey)", "Huevos de Pastoreo"],
      diana: "Batido verde (kale, pepino, ½ manzana, 1 scoop whey) + 2 huevos.",
      lucia: "Batido verde + 2 huevos + 1 pan integral.",
      kcal: { diana: 350, lucia: 400 },
    },
    meriendaAM: { dish: "Fruta y mantequilla de almendras", base: ["Uva Verde sin Semillas", "Mantequilla de Almendras Cremosa"], diana: "½ taza uvas + 1 cda de mantequilla de almendras.", lucia: "1 taza uvas + 1 cda de mantequilla de almendras.", kcal: { diana: 190, lucia: 240 } },
    almuerzo: {
      dish: "Res al horno con vegetales asados",
      base: ["New York Steak", "Zucchini", "Chile Dulce", "Cebolla Morada"],
      diana: "150 g res + 2 tazas de vegetales asados.",
      lucia: "90 g res + vegetales asados + ⅔ taza arroz o camote.",
      kcal: { diana: 430, lucia: 520 },
    },
    meriendaPM: { dish: "Yogurt proteico", base: ["Nikkos Yogurt Griego Natural Descremado"], diana: "¾ taza yogurt + canela.", lucia: "¾ taza yogurt + fruta.", kcal: { diana: 160, lucia: 200 } },
    cena: {
      dish: "Cena libre balanceada / batido de proteína",
      base: ["Dymatize ISO100 Vainilla (whey)"],
      diana: "Batido de proteína o cena ligera de vegetales + proteína.",
      lucia: "Cena ligera con 1 almidón permitido.",
      kcal: { diana: 300, lucia: 340 },
    },
  },
  /* ---------------- DOMINGO ---------------- */
  {
    dia: "Domingo",
    preworkout: { dish: "Descanso — hidratación", base: [], diana: "Agua + electrolitos.", lucia: "Agua + electrolitos.", kcal: { diana: 0, lucia: 0 } },
    desayuno: {
      dish: "Omelette de vegetales con queso + café proteico",
      base: ["Huevos de Pastoreo", "Hongo Crimini", "Kale", "Queso Feta"],
      diana: "Omelette de 3 huevos con vegetales y queso feta + ½ aguacate.",
      lucia: "Omelette de 2 huevos con vegetales + 1 pan integral + ½ taza fruta.",
      kcal: { diana: 370, lucia: 410 },
    },
    meriendaAM: { dish: "Fruta de temporada", base: ["Kiwi Sun Gold", "Ciruela"], diana: "1 taza de fruta picada.", lucia: "1 taza de fruta picada.", kcal: { diana: 180, lucia: 240 } },
    almuerzo: {
      dish: "Meal prep: pollo desmechado con vegetales (cocinar de más)",
      base: ["Filete de Pechuga Entera", "Chayote", "Zanahoria", "Ensalada Lechuga Mixta"],
      diana: "1 taza pollo desmechado + 2 tazas de vegetales.",
      lucia: "90 g pollo + ⅔ taza arroz + vegetales.",
      kcal: { diana: 420, lucia: 520 },
    },
    meriendaPM: { dish: "Batido o fruta", base: ["Frutas Silvestres", "Dymatize ISO100 Vainilla (whey)"], diana: "Batido whey + frutos rojos.", lucia: "Batido whey + frutos rojos + ½ banano.", kcal: { diana: 190, lucia: 240 } },
    cena: {
      dish: "Crema de vegetales con proteína",
      base: ["Brócoli", "Zucchini", "Filete de Pechuga Entera"],
      diana: "Crema de vegetales + 1 taza de proteína.",
      lucia: "Crema de vegetales + ½ taza proteína + 1 pan integral.",
      kcal: { diana: 330, lucia: 360 },
    },
  },
];
