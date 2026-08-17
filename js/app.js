/* =============================================================
   app.js  —  Orquestador de la interfaz
   Renderiza todas las secciones y conecta el almacenamiento.
   Requiere que se hayan cargado antes:
   data.js, menus.js, water.js, schedule.js, coach.js, storage.js
   ============================================================= */

const estado = {
  fecha: new Date(),
};

/* Nombre de día en español (Lunes..Domingo) a partir de una fecha. */
function nombreDia(fecha) {
  const map = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  return map[fecha.getDay()];
}

function menuDeDia(nombre) {
  return MENU_SEMANAL.find((m) => m.dia === nombre) || MENU_SEMANAL[0];
}

function esEntreno(nombre) {
  return DIAS_ENTRENO.includes(nombre);
}

/* ---------- Utilidades de UI ---------- */
function el(tag, attrs = {}, ...hijos) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === "class") node.className = v;
    else if (k === "html") node.innerHTML = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  });
  hijos.flat().forEach((h) => node.append(h?.nodeType ? h : document.createTextNode(h ?? "")));
  return node;
}

function checkbox(checked, onChange) {
  const c = el("input", { type: "checkbox", class: "form-check-input me-2" });
  c.checked = !!checked;
  c.addEventListener("change", () => onChange(c.checked));
  return c;
}

/* Reduce una imagen (File) a un dataURL pequeño (JPEG) para poder
   guardarla en localStorage sin exceder la cuota del navegador. */
function imagenReducida(file, maxLado, cb) {
  const reader = new FileReader();
  reader.onload = () => {
    const im = new Image();
    im.onload = () => {
      const escala = Math.min(1, maxLado / Math.max(im.width, im.height));
      const w = Math.round(im.width * escala);
      const h = Math.round(im.height * escala);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      canvas.getContext("2d").drawImage(im, 0, 0, w, h);
      cb(canvas.toDataURL("image/jpeg", 0.7));
    };
    im.src = reader.result;
  };
  reader.readAsDataURL(file);
}

/* Tarjeta de calorías por persona: meta + quemadas = presupuesto,
   consumidas (comidas marcadas) y restantes, con foto opcional. */
function tarjetaCalorias(p, fISO, nombre) {
  const meta = kcalMeta(p.id);
  const quemadas = kcalQuemadas(fISO, p.id);
  const consumidas = kcalConsumidas(fISO, nombre, p.id);
  const presupuesto = meta + quemadas;
  const restan = presupuesto - consumidas;
  const pct = presupuesto ? Math.min(100, Math.round((consumidas / presupuesto) * 100)) : 0;
  const excedido = restan < 0;
  const dia = registroDia(fISO);
  const img = dia.quemadasImg?.[p.id];

  const inputQ = el("input", {
    type: "number", min: "0", step: "10", inputmode: "numeric",
    class: "form-control form-control-sm", style: "max-width:120px",
  });
  inputQ.value = quemadas || "";
  inputQ.addEventListener("change", () => {
    setQuemadas(fISO, p.id, inputQ.value);
    renderInicio();
    renderMenu();
  });

  const file = el("input", { type: "file", accept: "image/*", class: "d-none" });
  file.addEventListener("change", (e) => {
    const f = e.target.files[0];
    if (!f) return;
    imagenReducida(f, 700, (dataURL) => {
      try {
        setQuemadasImg(fISO, p.id, dataURL);
        renderInicio();
      } catch {
        alert("La imagen es muy grande para guardarla. Prueba con una foto más pequeña.");
      }
    });
  });
  const btnFoto = el("label", { class: "btn btn-sm btn-outline-secondary mb-0" }, "📷 Foto", file);

  let preview = "";
  if (img) {
    preview = el("div", { class: "mt-2" },
      el("img", { src: img, class: "img-fluid rounded border", style: "max-height:120px" }),
      el("button", { class: "btn btn-sm btn-link text-danger d-block p-0", onclick: () => { setQuemadasImg(fISO, p.id, null); renderInicio(); } }, "Quitar foto")
    );
  }

  return el("div", { class: "col-md-6" },
    el("div", { class: "card h-100", style: `border-top:4px solid ${p.color}` },
      el("div", { class: "card-body" },
        el("div", { class: "d-flex justify-content-between align-items-center" },
          el("h6", { class: "mb-0", style: `color:${p.color}` }, `🔥 ${p.nombre}`),
          el("span", { class: `badge ${excedido ? "bg-danger" : ""}`, style: excedido ? "" : `background:${p.color}` },
            excedido ? `${Math.abs(restan)} kcal de más` : `${restan} kcal restantes`)
        ),
        el("div", { class: "progress my-2", style: "height:20px" },
          el("div", { class: "progress-bar", role: "progressbar", style: `width:${pct}%;background:${excedido ? "#d63031" : p.color}` }, `${consumidas} kcal`)
        ),
        el("div", { class: "small text-muted" }, `Meta ${meta} + quemadas ${quemadas} = presupuesto ${presupuesto} kcal`),
        el("hr", { class: "my-2" }),
        el("label", { class: "small fw-semibold d-block" }, "🏃 Calorías quemadas hoy (de tu reloj/app):"),
        el("div", { class: "d-flex align-items-center gap-2 mt-1" }, inputQ, el("span", { class: "small text-muted" }, "kcal"), btnFoto),
        preview
      )
    )
  );
}

/* Slots de comida del día (para conteo de progreso). */
const MEAL_SLOTS = ["preworkout", "desayuno", "meriendaAM", "almuerzo", "meriendaPM", "cena"];

/* ¿Está abierta la ventana de comida en este momento?
   Solo aplica el reloj si la fecha seleccionada es hoy. */
function ventanaAbiertaAhora() {
  const hoyISO = claveFecha(new Date());
  if (claveFecha(estado.fecha) !== hoyISO) return null; // no es hoy: no evaluamos hora
  return new Date().getHours() < VENTANA_COMIDA.finHora;
}

/* Cuenta cuántos suplementos aplican en un día. */
function suplementosDelDia(nombre) {
  return SUPLEMENTOS.filter((s) => suplementoAplica(s, nombre));
}

/* Resumen de progreso por categoría del día. */
function resumenDia(fISO, nombre) {
  const dia = registroDia(fISO);
  const comidasTotal = MEAL_SLOTS.length;
  const comidasHechas = MEAL_SLOTS.filter((s) => dia.comidas?.[s]).length;

  const aguaTotal = BLOQUES_AGUA.length * 2; // dos personas
  const aguaHechas = Object.values(dia.agua || {}).filter(Boolean).length;

  const gym = RUTINA_GYM[nombre];
  const ejercicioTotal = gym ? gym.ejercicios.length : 0;
  const ejercicioHechas = ejercicioTotal
    ? gym.ejercicios.filter((e) => dia.ejercicio?.[e.id]).length
    : Object.values(dia.ejercicio || {}).filter(Boolean).length;

  const sups = suplementosDelDia(nombre);
  const supTotal = sups.length;
  const supHechas = sups.filter((s) => dia.suplementos?.[s.id]).length;

  const total = comidasTotal + aguaTotal + (ejercicioTotal || 0) + supTotal;
  const hechas = comidasHechas + aguaHechas + ejercicioHechas + supHechas;
  const pct = total ? Math.round((hechas / total) * 100) : 0;

  return {
    comidas: [comidasHechas, comidasTotal],
    agua: [aguaHechas, aguaTotal],
    ejercicio: [ejercicioHechas, ejercicioTotal],
    suplementos: [supHechas, supTotal],
    pct,
  };
}

/* Banner de la ventana de comida (abierta/cerrada). */
function bannerVentana() {
  const abierta = ventanaAbiertaAhora();
  let clase = "alert-success", icono = "🟢", txt = `Ventana de comida ABIERTA · ${VENTANA_COMIDA.inicio}–${VENTANA_COMIDA.fin}`;
  if (abierta === false) {
    clase = "alert-danger"; icono = "🔴";
    txt = "Ventana CERRADA · solo líquidos: " + VENTANA_COMIDA.permitidosDespues.join(", ");
  } else if (abierta === null) {
    clase = "alert-secondary"; icono = "🕒";
    txt = `Ventana de comida: ${VENTANA_COMIDA.inicio}–${VENTANA_COMIDA.fin}. Después de las 6 p. m., solo líquidos.`;
  }
  return el("div", { class: `alert ${clase} d-flex align-items-center` },
    el("span", { class: "fs-5 me-2" }, icono),
    el("span", {}, txt)
  );
}

/* ============================================================
   SECCIÓN: INICIO (coach + resumen del día)
   ============================================================ */
function renderInicio() {
  const cont = document.getElementById("tab-inicio");
  cont.innerHTML = "";
  const nombre = nombreDia(estado.fecha);
  const fISO = claveFecha(estado.fecha);

  cont.append(bannerVentana());

  cont.append(
    el("div", { class: "alert coach-frase mb-4" },
      el("strong", {}, "Frase del día: "),
      fraseDelDia(estado.fecha)
    )
  );

  // Panel de progreso del día (dashboard)
  const r = resumenDia(fISO, nombre);
  const catRow = el("div", { class: "row g-2 mb-3" });
  const cats = [
    { etq: "🍽️ Comidas", v: r.comidas, color: "#e17055" },
    { etq: "💧 Agua", v: r.agua, color: "#0984e3" },
    { etq: "💪 Ejercicio", v: r.ejercicio, color: "#6c5ce7" },
    { etq: "💊 Suplementos", v: r.suplementos, color: "#00b894" },
  ];
  cats.forEach((c) => {
    const [hechas, total] = c.v;
    const etiqueta = total ? `${hechas}/${total}` : "Descanso";
    catRow.append(
      el("div", { class: "col-6 col-lg-3" },
        el("div", { class: "card text-center p-2", style: `border-left:4px solid ${c.color}` },
          el("div", { class: "small text-muted" }, c.etq),
          el("div", { class: "fs-4 fw-bold" }, etiqueta)
        )
      )
    );
  });

  cont.append(
    el("div", { class: "card mb-4" },
      el("div", { class: "card-body" },
        el("h5", { class: "card-title" }, `Progreso de hoy — ${nombre}`),
        catRow,
        el("div", { class: "progress", style: "height:24px" },
          el("div", { class: "progress-bar bg-success", role: "progressbar", style: `width:${r.pct}%` }, `${r.pct}%`)
        ),
        el("small", { class: "text-muted" }, "Marca comidas, agua, ejercicio y suplementos en sus pestañas para avanzar.")
      )
    )
  );

  // Conteo de calorías del día (por persona)
  const calRow = el("div", { class: "row g-3" });
  calRow.append(tarjetaCalorias(PACIENTES.diana, fISO, nombre), tarjetaCalorias(PACIENTES.lucia, fISO, nombre));
  cont.append(
    el("div", { class: "card mb-4" },
      el("div", { class: "card-body" },
        el("h5", { class: "card-title" }, "🔥 Calorías de hoy"),
        el("p", { class: "small text-muted" }, "Se suman las calorías de las comidas que marques en el Menú. Si haces ejercicio, anota (o sube la foto de) las calorías quemadas y tu presupuesto sube para ese día."),
        calRow
      )
    )
  );

  // Metas
  const metas = el("div", { class: "row g-3 mb-4" });
  METAS.forEach((m) => {
    metas.append(
      el("div", { class: "col-6 col-lg" },
        el("div", { class: "card h-100 meta-card text-center p-3" },
          el("div", { class: "meta-icono" }, m.icono),
          el("div", { class: "fw-semibold mt-1" }, m.titulo),
          el("small", { class: "text-muted" }, m.detalle)
        )
      )
    );
  });
  cont.append(el("h5", { class: "mb-2" }, "Nuestras metas"), metas);

  // Resumen rutina
  cont.append(
    el("div", { class: "card" },
      el("div", { class: "card-body" },
        el("h5", { class: "card-title" }, "Rutina base"),
        el("p", { class: "mb-1" }, "🏋️ ", RUTINA_BASE.gimnasio),
        el("p", { class: "mb-1" }, "⏳ ", RUTINA_BASE.ayuno),
        el("p", { class: "mb-1" }, "🌙 ", RUTINA_BASE.descanso),
        el("p", { class: "mb-0 text-muted" }, "📏 ", RUTINA_BASE.nota)
      )
    )
  );
}

/* ============================================================
   SECCIÓN: PACIENTES (perfiles + mediciones)
   ============================================================ */
function filaMedicion(etq, valor, extra = "") {
  return el("div", { class: "d-flex justify-content-between border-bottom py-1" },
    el("span", { class: "text-muted" }, etq),
    el("span", { class: "fw-semibold" }, `${valor}${extra}`)
  );
}

function tarjetaPaciente(p) {
  const m = p.medicion;
  const clases = p.horario.clases;
  return el("div", { class: "col-lg-6" },
    el("div", { class: "card h-100 paciente-card", style: `border-top:4px solid ${p.color}` },
      el("div", { class: "card-body" },
        el("div", { class: "d-flex justify-content-between align-items-center mb-2" },
          el("h4", { class: "mb-0", style: `color:${p.color}` }, p.nombre),
          el("span", { class: "badge", style: `background:${p.color}` }, `Puntuación ${p.puntuacionFisica}`)
        ),
        el("p", { class: "text-muted mb-3" }, `${p.edad} años · ${p.alturaCm} cm · ${p.pesoKg} kg · ${p.puntuacionTexto}`),

        el("h6", {}, "🎯 Objetivos de la medición"),
        filaMedicion("Peso a reducir", m.controlPesoKg, " kg"),
        filaMedicion("Grasa a reducir", m.controlGrasaKg, " kg"),
        filaMedicion("Peso ideal", m.pesoIdealKg, " kg"),
        filaMedicion("Calorías recomendadas", m.kcalRecomendadas, " kcal"),

        el("h6", { class: "mt-3" }, "📊 Composición corporal"),
        filaMedicion("IMC", m.imc),
        filaMedicion("% de grasa", m.porcentajeGrasa, " %"),
        filaMedicion("Masa muscular", m.masaMuscularKg, " kg"),
        filaMedicion("Grasa visceral", m.grasaVisceral),
        filaMedicion("Agua corporal", m.aguaTotalKg, " kg"),
        filaMedicion("Edad corporal", m.edadCorporal, " años"),

        el("h6", { class: "mt-3" }, "🗓️ Horario"),
        el("p", { class: "mb-1 small" }, "💼 Trabajo: ", p.horario.trabajo),
        el("p", { class: "mb-1 small" }, `🎓 Clases (${clases.modalidad}): ${clases.dias.join(", ")} · ${clases.hora}`),

        el("div", { class: "alert alert-light mt-3 mb-0 small" },
          el("strong", {}, "Enfoque del plan: "), p.plan === "bajo_carbo" ? "Bajo en carbohidratos (mayor déficit)." : "Estructurado balanceado (mantener músculo)."
        ),
        el("div", { class: "coach-mini mt-2 small" }, "💬 ", mensajePaciente(p))
      )
    )
  );
}

function renderPacientes() {
  const cont = document.getElementById("tab-pacientes");
  cont.innerHTML = "";
  const row = el("div", { class: "row g-4" });
  row.append(tarjetaPaciente(PACIENTES.diana), tarjetaPaciente(PACIENTES.lucia));
  cont.append(
    el("p", { class: "text-muted" }, "Ambas son vistas como pacientes en un proceso de cambio de hábitos, movilidad y motivación. Comparten cocina pero cada una tiene su plan."),
    el("div", { class: "alert alert-info small" },
      el("strong", {}, "ℹ️ ¿Qué son las “calorías recomendadas”? "),
      "Es la energía que conviene comer cada día para bajar grasa de forma gradual (ya incluye un déficit respecto a lo que gastas). ",
      "Diana ≈ 1536 kcal y Lucía ≈ 1744 kcal. ",
      "En la pestaña 🏠 Inicio verás cuántas llevas consumidas. Si entrenas y quemas calorías, anótalas (o sube la foto) y ese día tu presupuesto sube esa cantidad, para no quedar con muy poca energía."
    ),
    row
  );
}

/* ============================================================
   SECCIÓN: MENÚ del día (comida compartida, porciones por persona)
   ============================================================ */
function tarjetaComida(titulo, comida, fISO, comidaId) {
  const dia = registroDia(fISO);
  const chk = checkbox(dia.comidas?.[comidaId], () => {
    alternar(fISO, "comidas", comidaId);
    renderInicio();
    renderMenu();
  });
  const cabecera = el("div", { class: "d-flex align-items-center" }, chk,
    el("div", {},
      el("div", { class: "fw-semibold text-uppercase small text-muted" }, titulo),
      el("div", { class: "fs-6 fw-bold" }, comida.dish)
    )
  );

  const ingredientes = comida.base?.length
    ? el("div", { class: "small text-muted mt-2" }, "🧺 ", comida.base.join(" · "))
    : "";

  const porciones = el("div", { class: "row g-2 mt-2" },
    el("div", { class: "col-md-6" },
      el("div", { class: "porcion", style: `border-left:4px solid ${PACIENTES.diana.color}` },
        el("div", { class: "d-flex justify-content-between align-items-center" },
          el("div", { class: "fw-semibold", style: `color:${PACIENTES.diana.color}` }, "Diana"),
          el("span", { class: "badge bg-light text-dark" }, `${comida.kcal?.diana ?? 0} kcal`)
        ),
        el("div", { class: "small" }, comida.diana)
      )
    ),
    el("div", { class: "col-md-6" },
      el("div", { class: "porcion", style: `border-left:4px solid ${PACIENTES.lucia.color}` },
        el("div", { class: "d-flex justify-content-between align-items-center" },
          el("div", { class: "fw-semibold", style: `color:${PACIENTES.lucia.color}` }, "Lucía"),
          el("span", { class: "badge bg-light text-dark" }, `${comida.kcal?.lucia ?? 0} kcal`)
        ),
        el("div", { class: "small" }, comida.lucia)
      )
    )
  );

  // Enlace a la receta completa del recetario (relaciona Menú ↔ Recetas)
  let enlaceReceta = "";
  const recLibro = recetaLibroParaPlatillo(comida.dish);
  if (recLibro) {
    const b = el("button", { class: "btn btn-sm btn-outline-success mt-2" },
      `📖 Ver receta completa (${recLibro.receta.kcal} kcal · ${recLibro.categoria})`);
    b.addEventListener("click", () => abrirRecetaEnLibro(recLibro.receta.nombre));
    enlaceReceta = b;
  }

  // Receta desplegable (si existe para este platillo)
  let receta = "";
  const rec = RECETAS[comida.dish];
  if (rec) {
    const colId = `rec-${comidaId}`;
    const pasos = el("ol", { class: "mb-2 ps-3 small" }, ...rec.pasos.map((p) => el("li", {}, p)));

    // Opciones alternativas con medidas (por si falta un ingrediente)
    let opcionesNode = "";
    if (rec.opciones?.length) {
      const bloques = rec.opciones.map((op) =>
        el("div", { class: "opcion-receta" },
          el("div", { class: "fw-semibold small" }, op.n),
          el("ul", { class: "small mb-1 ps-3" }, ...op.items.map((i) => el("li", {}, i))),
          op.nota ? el("div", { class: "small text-secondary fst-italic" }, "💡 ", op.nota) : ""
        )
      );
      opcionesNode = el("div", { class: "mt-2" },
        el("div", { class: "fw-semibold small" }, "🔀 Opciones (elige según lo que tengas):"),
        ...bloques
      );
    }

    receta = el("div", { class: "mt-2" },
      el("button", {
        class: "btn btn-sm btn-outline-secondary", type: "button",
        "data-bs-toggle": "collapse", "data-bs-target": `#${colId}`,
      }, `📖 Ver receta y opciones (${rec.tiempo})`),
      el("div", { id: colId, class: "collapse mt-2" },
        el("div", { class: "receta-box" },
          el("div", { class: "small text-muted mb-1" }, "🧾 Ingredientes: ", rec.ingredientes.join(", ")),
          el("div", { class: "fw-semibold small" }, "Preparación:"),
          pasos,
          opcionesNode
        )
      )
    );
  }

  return el("div", { class: "card mb-3 comida-card" },
    el("div", { class: "card-body" }, cabecera, ingredientes, porciones, enlaceReceta, receta)
  );
}

function renderMenu() {
  const cont = document.getElementById("tab-menu");
  cont.innerHTML = "";
  const nombre = nombreDia(estado.fecha);
  const fISO = claveFecha(estado.fecha);
  const menu = menuDeDia(nombre);

  cont.append(bannerVentana());

  cont.append(
    el("div", { class: "alert alert-info" },
      el("strong", {}, "☕ Café de la mañana: "), CAFE_MANANA.detalle
    )
  );

  // Resumen de calorías del día (consumidas / presupuesto por persona)
  const resumenCal = el("div", { class: "row g-2 mb-3" });
  [PACIENTES.diana, PACIENTES.lucia].forEach((p) => {
    const consumidas = kcalConsumidas(fISO, nombre, p.id);
    const presupuesto = kcalPresupuesto(fISO, p.id);
    const plan = kcalPlanDia(nombre, p.id);
    resumenCal.append(
      el("div", { class: "col-6" },
        el("div", { class: "card p-2", style: `border-left:4px solid ${p.color}` },
          el("div", { class: "small fw-semibold", style: `color:${p.color}` }, p.nombre),
          el("div", { class: "small" }, `Consumidas: ${consumidas} / ${presupuesto} kcal`),
          el("div", { class: "small text-muted" }, `Menú del día: ${plan} kcal`)
        )
      )
    );
  });
  cont.append(resumenCal);

  cont.append(el("h5", { class: "mb-3" }, `Menú compartido — ${nombre}`));
  cont.append(tarjetaComida("Pre-entreno", menu.preworkout, fISO, "preworkout"));
  cont.append(tarjetaComida("Desayuno", menu.desayuno, fISO, "desayuno"));
  cont.append(tarjetaComida("Merienda mañana", menu.meriendaAM, fISO, "meriendaAM"));
  cont.append(tarjetaComida("Almuerzo", menu.almuerzo, fISO, "almuerzo"));
  cont.append(tarjetaComida("Merienda tarde", menu.meriendaPM, fISO, "meriendaPM"));
  cont.append(tarjetaComida("Cena", menu.cena, fISO, "cena"));
}

/* ============================================================
   SECCIÓN: AGUA (itinerario por paciente)
   ============================================================ */
function bloqueAguaPaciente(p, fISO, entreno) {
  const meta = metaAguaLitros(p, entreno);
  const items = itinerarioAgua(meta);
  const dia = registroDia(fISO);

  const lista = el("div", {});
  let tomados = 0;
  items.forEach((b) => {
    const id = `${p.id}-${b.hora}`;
    const marcado = dia.agua?.[id];
    if (marcado) tomados += b.ml;
    const chk = checkbox(marcado, () => {
      alternar(fISO, "agua", id);
      renderAgua();
    });
    lista.append(
      el("label", { class: "d-flex align-items-center water-row py-2" }, chk,
        el("span", { class: "water-hora badge bg-light text-dark me-2" }, b.hora),
        el("span", { class: "flex-grow-1 small" }, b.etiqueta),
        el("span", { class: "fw-semibold" }, `${b.ml} ml`)
      )
    );
  });

  const pct = Math.min(100, Math.round((tomados / (meta * 1000)) * 100));
  return el("div", { class: "col-lg-6" },
    el("div", { class: "card h-100", style: `border-top:4px solid ${p.color}` },
      el("div", { class: "card-body" },
        el("div", { class: "d-flex justify-content-between align-items-center" },
          el("h5", { style: `color:${p.color}` }, `💧 ${p.nombre}`),
          el("span", { class: "badge", style: `background:${p.color}` }, `${meta} L / día`)
        ),
        el("div", { class: "progress my-2", style: "height:20px" },
          el("div", { class: "progress-bar", role: "progressbar", style: `width:${pct}%;background:${p.color}` }, `${pct}%`)
        ),
        el("small", { class: "text-muted" }, `Fórmula: 35 ml × ${p.pesoKg} kg${entreno ? " + 500 ml (día de gimnasio)" : ""}.`),
        el("hr"),
        lista
      )
    )
  );
}

function renderAgua() {
  const cont = document.getElementById("tab-agua");
  cont.innerHTML = "";
  const nombre = nombreDia(estado.fecha);
  const fISO = claveFecha(estado.fecha);
  const entreno = esEntreno(nombre);

  cont.append(el("p", { class: "text-muted" }, "Marca cada bloque a medida que tomas agua. La meta se ajusta según el peso y si es día de gimnasio."));
  const row = el("div", { class: "row g-4" });
  row.append(bloqueAguaPaciente(PACIENTES.diana, fISO, entreno));
  row.append(bloqueAguaPaciente(PACIENTES.lucia, fISO, entreno));
  cont.append(row);
}

/* ============================================================
   SECCIÓN: CALENDARIO / TAREAS de la semana
   ============================================================ */
function renderCalendario() {
  const cont = document.getElementById("tab-calendario");
  cont.innerHTML = "";
  const hoy = nombreDia(estado.fecha);
  const fISO = claveFecha(estado.fecha);

  // Bloques del día (informativo)
  const rutina = el("div", { class: "card mb-4" },
    el("div", { class: "card-body" },
      el("h5", { class: "card-title" }, "⏰ Estructura del día"),
      ...BLOQUES_DIA.map((b) =>
        el("div", { class: "d-flex align-items-center py-1 border-bottom" },
          el("span", { class: "badge bg-light text-dark me-2" }, b.hora),
          el("span", {}, b.texto)
        )
      )
    )
  );
  cont.append(rutina);

  // Acordeón por día con tareas marcables
  const acc = el("div", { class: "accordion", id: "accSemana" });
  DIAS_ORDEN.forEach((d, i) => {
    const abierto = d === hoy;
    const tareas = TAREAS_SEMANA[d] || [];
    // Para marcar tareas usamos siempre la fecha seleccionada si es el día de hoy,
    // y una clave por-día-de-semana para el resto (progreso semanal simple).
    const claveDia = d === hoy ? fISO : `sem-${d}`;
    const reg = registroDia(claveDia);

    const body = el("div", { class: "accordion-body" });
    tareas.forEach((t) => {
      const chk = checkbox(reg.tareas?.[t.id], () => {
        alternar(claveDia, "tareas", t.id);
        renderInicio();
      });
      body.append(
        el("label", { class: `d-flex align-items-start py-2 tarea-row ${t.prep ? "tarea-prep" : ""}` }, chk,
          el("div", {},
            el("div", {}, t.texto),
            el("small", { class: "text-muted" }, "🕒 ", t.cuando)
          )
        )
      );
    });

    acc.append(
      el("div", { class: "accordion-item" },
        el("h2", { class: "accordion-header" },
          el("button", {
            class: `accordion-button ${abierto ? "" : "collapsed"}`,
            type: "button", "data-bs-toggle": "collapse", "data-bs-target": `#col-${i}`,
          }, `${d}${d === hoy ? " · HOY" : ""}${esEntreno(d) ? " 🏋️" : ""}`)
        ),
        el("div", { id: `col-${i}`, class: `accordion-collapse collapse ${abierto ? "show" : ""}`, "data-bs-parent": "#accSemana" }, body)
      )
    );
  });
  cont.append(el("h5", { class: "mb-3" }, "🗓️ Tareas y cocina de la semana"), acc);
}

/* ============================================================
   SECCIÓN: COACH (métodos y respaldo de datos)
   ============================================================ */
function renderCoach() {
  const cont = document.getElementById("tab-coach");
  cont.innerHTML = "";
  cont.append(el("p", { class: "text-muted" }, "Métodos para construir disciplina y constancia sin agotarte. Elige uno para practicar esta semana."));

  const row = el("div", { class: "row g-3" });
  METODOS_COACH.forEach((m) => {
    row.append(
      el("div", { class: "col-md-6" },
        el("div", { class: "card h-100 metodo-card" },
          el("div", { class: "card-body" },
            el("h6", { class: "card-title" }, "🌟 ", m.titulo),
            el("p", { class: "card-text small mb-0" }, m.texto)
          )
        )
      )
    );
  });
  cont.append(row);

  // Respaldo de datos
  cont.append(
    el("div", { class: "card mt-4" },
      el("div", { class: "card-body" },
        el("h6", {}, "💾 Respaldo de tu progreso"),
        el("p", { class: "small text-muted" }, "Tu progreso se guarda en este navegador. Puedes exportarlo para respaldarlo o pasarlo a otro dispositivo."),
        el("button", { class: "btn btn-sm btn-outline-secondary me-2", onclick: () => {
          const blob = new Blob([exportarJSON()], { type: "application/json" });
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = "progreso-plan.json";
          a.click();
        } }, "Exportar progreso"),
        el("label", { class: "btn btn-sm btn-outline-secondary mb-0" }, "Importar progreso",
          el("input", { type: "file", accept: "application/json", class: "d-none", onchange: (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => { try { importarJSON(reader.result); renderTodo(); alert("Progreso importado."); } catch { alert("Archivo no válido."); } };
            reader.readAsText(file);
          } })
        )
      )
    )
  );
}

/* ============================================================
   SECCIÓN: EJERCICIO (rutina del día + rutinas en casa)
   ============================================================ */
function filaEjercicio(e, fISO) {
  const dia = registroDia(fISO);
  const chk = checkbox(dia.ejercicio?.[e.id], () => {
    alternar(fISO, "ejercicio", e.id);
    renderInicio();
  });

  const info = el("div", { class: "flex-grow-1" },
    el("div", { class: "fw-semibold" }, e.nombre),
    el("small", { class: "text-muted d-block" }, `${e.series} series · ${e.reps} · ${e.peso}`)
  );

  // Nota de postura / técnica correcta
  const postura = posturaEjercicio(e.id);
  if (postura) info.append(el("div", { class: "small text-secondary mt-1" }, "🧍 ", postura));

  // Consejo de técnica según anatomía femenina (prevención de lesiones)
  const tipM = tipMujerEjercicio(e.id);
  if (tipM) info.append(el("div", { class: "small tip-mujer mt-1" }, "👩 Para mujeres: ", tipM));

  // Enlace de demostración con instructoras (búsqueda en YouTube)
  info.append(
    el("a", { class: "small d-inline-block mt-1", href: demoEjercicioURL(e.nombre), target: "_blank", rel: "noopener" },
      "▶️ Ver demostración (mujeres)")
  );

  // Peso sugerido (si el ejercicio lleva carga) — colapsable, ambos perfiles
  if (PATRON_EJERCICIO[e.id]) {
    const colId = `peso-${e.id}`;
    const box = el("div", { class: "peso-box" });
    [PACIENTES.diana, PACIENTES.lucia].forEach((p) => {
      const sug = pesoSugerido(p.id, e.id);
      if (!sug) return;
      const consejoSpan = el("div", { class: "small text-muted mt-1" }, consejoProgresion(p.id, e.id));
      const input = el("input", {
        type: "number", min: "0", step: "0.5", class: "form-control form-control-sm peso-input",
        value: pesoRegistrado(p.id, e.id), placeholder: "kg",
      });
      input.addEventListener("change", () => {
        setPesoRegistrado(p.id, e.id, input.value);
        consejoSpan.textContent = consejoProgresion(p.id, e.id);
      });
      const porqueId = `por-${e.id}-${p.id}`;
      box.append(
        el("div", { class: "peso-persona", style: `border-left:4px solid ${p.color}` },
          el("div", { class: "d-flex align-items-center flex-wrap gap-2" },
            el("span", { class: "fw-semibold", style: `color:${p.color}` }, p.nombre),
            el("span", { class: "badge bg-light text-dark" }, `Sugerido: ${sug.texto}`),
            el("span", { class: "small text-muted" }, `Reps: ${sug.rango}`)
          ),
          el("div", { class: "d-flex align-items-center gap-2 mt-1 flex-wrap" },
            el("span", { class: "small" }, "Registro:"), input, el("span", { class: "small text-muted" }, "kg"),
            el("button", {
              class: "btn btn-sm btn-link p-0 small", type: "button",
              "data-bs-toggle": "collapse", "data-bs-target": `#${porqueId}`,
            }, "¿por qué?")
          ),
          el("div", { id: porqueId, class: "collapse" },
            el("div", { class: "small text-muted fst-italic mt-1" }, sug.porque)
          ),
          consejoSpan
        )
      );
    });
    info.append(
      el("div", { class: "mt-2" },
        el("button", {
          class: "btn btn-sm btn-outline-secondary", type: "button",
          "data-bs-toggle": "collapse", "data-bs-target": `#${colId}`,
        }, "💪 Peso sugerido y registro"),
        el("div", { id: colId, class: "collapse mt-2" }, box)
      )
    );
  }

  // Imagen de referencia (oculta si el CDN falla)
  let media = "";
  const imgUrl = imagenEjercicio(e.id);
  if (imgUrl) {
    const img = el("img", { src: imgUrl, alt: `Referencia: ${e.nombre}`, class: "ejercicio-img", loading: "lazy" });
    img.addEventListener("error", () => { media.style.display = "none"; });
    media = el("div", { class: "ejercicio-media" }, img,
      el("div", { class: "ejercicio-img-cap" }, "Referencia del movimiento"));
  }

  return el("div", { class: "d-flex align-items-start py-2 ejercicio-row" }, chk, media, info);
}

function tarjetaRutinaCasa(rut, fISO) {
  const body = el("div", { class: "accordion-body" });
  body.append(
    el("div", { class: "small text-muted mb-2" }, `⏱️ ${rut.duracion} · 🎽 ${rut.equipo.join(", ")}`)
  );
  rut.ejercicios.forEach((e) => body.append(filaEjercicio(e, fISO)));
  return el("div", { class: "accordion-item" },
    el("h2", { class: "accordion-header" },
      el("button", { class: "accordion-button collapsed", type: "button", "data-bs-toggle": "collapse", "data-bs-target": `#col-${rut.id}` },
        `${rut.nombre} · ${rut.tipo}`)
    ),
    el("div", { id: `col-${rut.id}`, class: "accordion-collapse collapse", "data-bs-parent": "#accCasa" }, body)
  );
}

function renderEjercicio() {
  const cont = document.getElementById("tab-ejercicio");
  cont.innerHTML = "";
  const nombre = nombreDia(estado.fecha);
  const fISO = claveFecha(estado.fecha);
  const gym = RUTINA_GYM[nombre];

  cont.append(
    el("div", { class: "alert alert-info" },
      el("strong", {}, "👩 Técnica pensada para mujeres. "),
      "Las notas de postura y los videos de demostración priorizan la anatomía femenina ",
      "(cadera más ancha, mayor ángulo de rodilla, hombro más móvil) para prevenir lesiones. ",
      "Las imágenes muestran la mecánica del movimiento; para verlo con instructoras usa el enlace ▶️ de cada ejercicio."
    )
  );

  // Rutina del día
  const card = el("div", { class: "card mb-4" }, el("div", { class: "card-body" }));
  const cb = card.firstChild;
  cb.append(el("h5", { class: "card-title" }, `Entrenamiento de hoy — ${nombre}`));
  cb.append(el("div", { class: "fs-5 fw-bold mb-1" }, gym.foco));
  if (gym.calentamiento) cb.append(el("p", { class: "small text-muted" }, "🔥 Calentamiento: ", gym.calentamiento));

  if (gym.ejercicios.length) {
    gym.ejercicios.forEach((e) => cb.append(filaEjercicio(e, fISO)));
    cb.append(el("div", { class: "alert alert-light small mt-2 mb-0" }, "⚖️ ", CONSEJO_PESO));
  } else {
    cb.append(el("p", { class: "mb-0" }, "Día de descanso. Si tienes energía, elige una rutina en casa abajo. 🌿"));
  }
  cont.append(card);

  // Biblioteca de rutinas en casa
  cont.append(el("h5", { class: "mb-2" }, "🏠 Rutinas en casa (domingo o segunda sesión)"));
  cont.append(el("p", { class: "small text-muted" }, "Equipo disponible: caminadora, trampolín, mat, ligas, mancuernas, pesas de tobillo/muñeca, banca y kettlebell."));
  const acc = el("div", { class: "accordion", id: "accCasa" });
  RUTINAS_CASA.forEach((r) => acc.append(tarjetaRutinaCasa(r, fISO)));
  cont.append(acc);
}

/* ============================================================
   SECCIÓN: SUPLEMENTOS (ingesta semanal marcable)
   ============================================================ */
function renderSuplementos() {
  const cont = document.getElementById("tab-suplementos");
  cont.innerHTML = "";
  const nombre = nombreDia(estado.fecha);
  const fISO = claveFecha(estado.fecha);
  const dia = registroDia(fISO);

  cont.append(el("p", { class: "text-muted" }, "Marca cada suplemento cuando lo tomen. Se toman juntas. Orientativo; ante dudas, consulten a la nutricionista."));

  // Suplementos de hoy
  const hoyCard = el("div", { class: "card mb-4" }, el("div", { class: "card-body" }));
  const hb = hoyCard.firstChild;
  hb.append(el("h5", { class: "card-title" }, `Suplementos de hoy — ${nombre}`));
  const sups = suplementosDelDia(nombre);
  if (!sups.length) hb.append(el("p", {}, "Sin suplementos programados hoy."));
  sups.forEach((s) => {
    const chk = checkbox(dia.suplementos?.[s.id], () => { alternar(fISO, "suplementos", s.id); renderInicio(); });
    hb.append(
      el("label", { class: "d-flex align-items-start py-2 sup-row" }, chk,
        el("div", { class: "flex-grow-1" },
          el("div", { class: "fw-semibold" }, s.nombre, " ", el("span", { class: "badge bg-light text-dark" }, s.hora)),
          el("small", { class: "text-muted d-block" }, `${s.dosis} · ${s.momento}`),
          el("small", { class: "text-secondary" }, "💡 ", s.nota)
        )
      )
    );
  });
  cont.append(hoyCard);

  // Tabla semanal (informativa)
  const tabla = el("table", { class: "table table-sm align-middle" });
  tabla.append(
    el("thead", {}, el("tr", {},
      el("th", {}, "Suplemento"), el("th", {}, "Dosis"), el("th", {}, "Hora"), el("th", {}, "Frecuencia")
    ))
  );
  const tb = el("tbody", {});
  SUPLEMENTOS.forEach((s) => {
    tb.append(el("tr", {},
      el("td", {}, el("span", { class: "fw-semibold" }, s.nombre)),
      el("td", { class: "small" }, s.dosis),
      el("td", { class: "small" }, s.hora),
      el("td", { class: "small" }, s.dias)
    ));
  });
  tabla.append(tb);
  cont.append(el("h5", { class: "mb-2" }, "📋 Plan semanal de suplementos"), el("div", { class: "table-responsive" }, tabla));
}

/* ============================================================
   SECCIÓN: ALARMAS (Garmin + celular, con actividad marcable)
   ============================================================ */
function renderAlarmas() {
  const cont = document.getElementById("tab-alarmas");
  cont.innerHTML = "";
  const fISO = claveFecha(estado.fecha);
  const dia = registroDia(fISO);

  cont.append(
    el("div", { class: "alert alert-warning" },
      el("strong", {}, "⏰ Configura estas horas en tu reloj Garmin y en tu celular. "),
      "En Garmin: Reloj ▸ Alarmas ▸ Añadir alarma. En el celular: app de Reloj/Alarmas. ",
      "Cuando suene cada alarma, marca aquí la actividad como realizada."
    )
  );

  const lista = el("div", { class: "list-group" });
  ALARMAS.forEach((a) => {
    const chk = checkbox(dia.alarmas?.[a.id], () => { alternar(fISO, "alarmas", a.id); renderInicio(); });
    lista.append(
      el("label", { class: "list-group-item d-flex align-items-start gap-2 alarma-row" }, chk,
        el("div", { class: "flex-grow-1" },
          el("div", { class: "d-flex align-items-center gap-2 flex-wrap" },
            el("span", { class: "badge alarma-hora" }, a.hora),
            el("span", { class: "fw-semibold" }, `${a.icono} ${a.etiqueta}`)
          ),
          el("div", { class: "small text-muted mt-1" }, a.accion)
        )
      )
    );
  });
  cont.append(lista);

  const hechas = ALARMAS.filter((a) => dia.alarmas?.[a.id]).length;
  cont.append(
    el("p", { class: "small text-muted mt-2" },
      `✅ Actividades marcadas hoy: ${hechas} / ${ALARMAS.length}. `,
      "Estas horas son una sugerencia según su itinerario; ajústenlas a su día."
    )
  );
}

/* ============================================================
   SECCIÓN: RECETARIO (Desayunos, Meriendas, Almuerzos, Cenas)
   Recetas variadas con productos del folder /Alimentos.
   ============================================================ */
const estadoRecetas = { categoria: "Desayunos", proteina: "Todas" };
const RECETAS_ICONO = { Desayunos: "🌅", Meriendas: "🍎", Almuerzos: "🍽️", Cenas: "🌙", Batidos: "🥤" };

/* Normaliza texto para emparejar platillos del menú con el recetario. */
function _normReceta(s) {
  return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ");
}

/* Busca una receta del recetario por nombre exacto. */
function encontrarRecetaLibro(nombre) {
  for (const cat of Object.keys(RECETARIO)) {
    const r = RECETARIO[cat].find((x) => x.nombre === nombre);
    if (r) return { categoria: cat, receta: r };
  }
  return null;
}

/* Empareja un platillo del menú con la mejor receta del recetario. */
function recetaLibroParaPlatillo(dish) {
  const toks = new Set(_normReceta(dish).split(/\s+/).filter((w) => w.length > 3));
  let best = null, bestScore = 0;
  for (const cat of Object.keys(RECETARIO)) {
    for (const r of RECETARIO[cat]) {
      const rt = _normReceta(r.nombre).split(/\s+/).filter((w) => w.length > 3);
      let s = 0;
      rt.forEach((w) => { if (toks.has(w)) s++; });
      const score = s / Math.max(1, rt.length);
      if (s >= 2 && score > bestScore) { bestScore = score; best = { categoria: cat, receta: r }; }
    }
  }
  return best;
}

/* Abre la pestaña Recetas, filtra la categoría y expande la receta indicada. */
function abrirRecetaEnLibro(nombre) {
  const hit = encontrarRecetaLibro(nombre);
  if (!hit) return;
  estadoRecetas.categoria = hit.categoria;
  estadoRecetas.proteina = "Todas";
  const btnTab = document.querySelector('[data-bs-target="#pane-recetas"]');
  if (btnTab && window.bootstrap) bootstrap.Tab.getOrCreateInstance(btnTab).show();
  renderRecetas();
  // renderRecetas reconstruye el DOM de forma síncrona; expandimos ya.
  const cont = document.getElementById("tab-recetas");
  cont.querySelectorAll(".card").forEach((c) => {
    const t = c.querySelector(".card-title");
    if (t && t.textContent === nombre) {
      const btn = Array.from(c.querySelectorAll("button")).find((b) => /Ver receta/.test(b.textContent));
      if (btn && /Ver receta/.test(btn.textContent)) btn.click();
      c.classList.add("receta-resaltada");
      c.scrollIntoView({ block: "center" });
      setTimeout(() => c.classList.remove("receta-resaltada"), 2200);
    }
  });
}

function tarjetaRecetaLibro(r) {
  const card = el("div", { class: "col-12 col-md-6 col-lg-4" });
  const cuerpo = el("div", { class: "card h-100 shadow-sm" });
  const body = el("div", { class: "card-body d-flex flex-column" });

  body.append(
    el("div", { class: "d-flex justify-content-between align-items-start gap-2" },
      el("h6", { class: "card-title mb-1" }, r.nombre),
      el("span", { class: "badge bg-primary" }, `${r.kcal} kcal`)
    ),
    el("div", { class: "d-flex flex-wrap gap-1 mb-2" },
      el("span", { class: "badge bg-dark" }, r.proteina),
      el("span", { class: "badge bg-secondary" }, `⏱️ ${r.tiempo}`),
      ...(r.etiquetas || []).map((t) => el("span", { class: "badge bg-light text-dark border" }, t))
    )
  );

  const detalle = el("div", { class: "small" },
    el("div", { class: "fw-semibold mt-1" }, "Ingredientes"),
    el("ul", { class: "mb-2 ps-3" }, ...r.ingredientes.map((i) => el("li", {}, i))),
    el("div", { class: "fw-semibold" }, "Preparación"),
    el("ol", { class: "mb-2 ps-3" }, ...r.pasos.map((p) => el("li", {}, p)))
  );

  // Desglose de calorías (medición aproximada por ingrediente)
  if (r.desglose?.length) {
    const total = r.desglose.reduce((t, d) => t + d[1], 0);
    detalle.append(
      el("div", { class: "fw-semibold" }, "🔢 Calorías (aprox.)"),
      el("ul", { class: "mb-2 ps-3 text-secondary" },
        ...r.desglose.map((d) => el("li", {}, `${d[0]}: ${d[1]} kcal`)),
        el("li", { class: "fw-semibold text-dark" }, `Total ≈ ${total} kcal`)
      )
    );
  }

  // Porción por paciente (según su meta calórica)
  if (r.porPaciente) {
    detalle.append(
      el("div", { class: "por-paciente mt-1" },
        el("div", { style: `color:${PACIENTES.diana.color}` }, el("strong", {}, "👤 Diana: "), r.porPaciente.diana),
        el("div", { style: `color:${PACIENTES.lucia.color}` }, el("strong", {}, "👤 Lucía: "), r.porPaciente.lucia)
      )
    );
  }

  if (r.sustitucion) {
    detalle.append(el("div", { class: "text-secondary mt-1" }, "🔄 ", el("strong", {}, "Sustitución: "), r.sustitucion));
  }
  detalle.style.display = "none";

  const btn = el("button", { class: "btn btn-sm btn-outline-primary mt-auto align-self-start" }, "📖 Ver receta");
  btn.addEventListener("click", () => {
    const abierto = detalle.style.display === "none";
    detalle.style.display = abierto ? "block" : "none";
    btn.textContent = abierto ? "Ocultar receta" : "📖 Ver receta";
  });

  body.append(btn, detalle);
  cuerpo.append(body);
  card.append(cuerpo);
  return card;
}

function renderRecetas() {
  const cont = document.getElementById("tab-recetas");
  cont.innerHTML = "";

  cont.append(
    el("div", { class: "alert alert-info" },
      el("strong", {}, "📖 Recetario variado con lo que hay en casa. "),
      "Proteínas rotativas (res, cerdo, salmón, tilapia, atún, pavo, huevo, frijol y lácteos), no solo pollo. ",
      "Medidas exactas por porción (1 persona; dobla las cantidades para las dos). Salmón y tilapia siempre con limón."
    )
  );

  cont.append(
    el("div", { class: "alert alert-light border" },
      "🔗 ", el("strong", {}, "Conectado con el Menú: "),
      "cada comida del día enlaza a su receta aquí (botón «Ver receta completa»). ",
      "Las calorías se estiman con la ", el("strong", {}, "tabla de la despensa"),
      " (abajo) para sostener el déficit con suficiente proteína."
    )
  );

  // Filtro por categoría
  const cats = Object.keys(RECETARIO);
  const navCat = el("div", { class: "btn-group flex-wrap mb-3" });
  cats.forEach((c) => {
    const activo = estadoRecetas.categoria === c;
    const b = el("button", { class: `btn btn-sm ${activo ? "btn-primary" : "btn-outline-primary"}` }, `${RECETAS_ICONO[c]} ${c}`);
    b.addEventListener("click", () => { estadoRecetas.categoria = c; renderRecetas(); });
    navCat.append(b);
  });
  cont.append(navCat);

  // Filtro por proteína (según lo disponible en la categoría)
  const recetasCat = RECETARIO[estadoRecetas.categoria] || [];
  const protsDisponibles = ["Todas", ...Array.from(new Set(recetasCat.map((r) => r.proteina)))];
  if (!protsDisponibles.includes(estadoRecetas.proteina)) estadoRecetas.proteina = "Todas";
  const navProt = el("div", { class: "d-flex flex-wrap gap-1 mb-3" });
  protsDisponibles.forEach((p) => {
    const activo = estadoRecetas.proteina === p;
    const b = el("button", { class: `btn btn-sm ${activo ? "btn-dark" : "btn-outline-dark"}` }, p);
    b.addEventListener("click", () => { estadoRecetas.proteina = p; renderRecetas(); });
    navProt.append(b);
  });
  cont.append(el("div", { class: "small text-muted mb-1" }, "Filtrar por proteína:"), navProt);

  // Tarjetas
  const filtradas = recetasCat.filter((r) => estadoRecetas.proteina === "Todas" || r.proteina === estadoRecetas.proteina);
  cont.append(el("p", { class: "small text-muted" }, `${filtradas.length} receta(s) en ${estadoRecetas.categoria}.`));
  const grid = el("div", { class: "row g-3" });
  filtradas.forEach((r) => grid.append(tarjetaRecetaLibro(r)));
  cont.append(grid);

  // Tabla de calorías por alimento (toda la despensa)
  cont.append(tablaCaloriasAlimentos());
}

/* Referencia colapsable: calorías por porción de cada producto de /Alimentos. */
function tablaCaloriasAlimentos() {
  const wrap = el("div", { class: "mt-4" });
  wrap.append(
    el("button", {
      class: "btn btn-outline-secondary btn-sm", type: "button",
      "data-bs-toggle": "collapse", "data-bs-target": "#tabla-kcal-alimentos",
    }, "📊 Ver tabla de calorías por alimento (despensa completa)")
  );
  const cont = el("div", { id: "tabla-kcal-alimentos", class: "collapse mt-2" });
  const box = el("div", { class: "receta-box" });
  box.append(el("p", { class: "small text-muted" }, "Calorías aproximadas por porción común de cada producto del folder /Alimentos. Base para estimar las recetas y sostener el objetivo de pérdida de grasa/peso con suficiente proteína."));
  ALIMENTOS_KCAL.forEach((g) => {
    const tabla = el("table", { class: "table table-sm table-striped align-middle mb-3" });
    tabla.append(el("thead", {}, el("tr", {},
      el("th", {}, g.grupo), el("th", { class: "text-nowrap" }, "Porción"), el("th", { class: "text-end" }, "kcal")
    )));
    const tb = el("tbody", {});
    g.items.forEach((it) => {
      tb.append(el("tr", {},
        el("td", { class: "small" }, it.nombre),
        el("td", { class: "small text-muted" }, it.porcion),
        el("td", { class: "small text-end fw-semibold" }, String(it.kcal))
      ));
    });
    tabla.append(tb);
    box.append(el("div", { class: "table-responsive" }, tabla));
  });
  cont.append(box);
  wrap.append(cont);
  return wrap;
}

/* ============================================================
   Barra de fecha + render global
   ============================================================ */
function renderBarraFecha() {
  const input = document.getElementById("fecha-selector");
  input.value = claveFecha(estado.fecha);
  document.getElementById("fecha-label").textContent = `${nombreDia(estado.fecha)}, ${estado.fecha.toLocaleDateString("es-CR")}`;
}

function renderTodo() {
  renderBarraFecha();
  renderInicio();
  renderPacientes();
  renderMenu();
  renderRecetas();
  renderEjercicio();
  renderAgua();
  renderSuplementos();
  renderAlarmas();
  renderCalendario();
  renderCoach();
}

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("fecha-selector");
  input.addEventListener("change", () => {
    estado.fecha = input.value ? new Date(input.value + "T12:00:00") : new Date();
    renderTodo();
  });
  document.getElementById("btn-hoy").addEventListener("click", () => {
    estado.fecha = new Date();
    renderTodo();
  });
  renderTodo();
});
