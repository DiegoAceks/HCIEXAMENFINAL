/**
 * Ciclo Urbano — Lógica interactiva para los 3 segmentos:
 * S1: Hogares | S2: Operadores (Modo 1 mano) | S3: Supervisores Centro de Acopio
 */

document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. NAVEGACIÓN ENTRE PANTALLAS Y CENTRO DE PRIVACIDAD
     ========================================================= */
  const tabButtons = document.querySelectorAll(".tab-btn");
  const screensContainer = document.getElementById("screensContainer");
  const screens = {
    s1: document.getElementById("screen-s1"),
    s2: document.getElementById("screen-s2"),
    s3: document.getElementById("screen-s3"),
  };

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");

      const view = btn.dataset.view;
      if (view === "all") {
        screensContainer.classList.remove("view-single");
        screensContainer.classList.add("view-all");
        Object.values(screens).forEach((el) => el.classList.remove("hidden"));
      } else {
        screensContainer.classList.remove("view-all");
        screensContainer.classList.add("view-single");
        Object.entries(screens).forEach(([key, el]) => {
          el.classList.toggle("hidden", key !== view);
        });
      }
    });
  });

  // Modal Centro de Privacidad
  const privacyModal = document.getElementById("privacyModal");
  const openPrivacyBtns = [
    document.getElementById("openPrivacyBtn"),
    ...document.querySelectorAll("[data-open-privacy]"),
  ];
  const closePrivacyBtn = document.getElementById("closePrivacyBtn");
  const savePrivacyBtn = document.getElementById("savePrivacyBtn");

  openPrivacyBtns.forEach((btn) => {
    btn.addEventListener("click", () => privacyModal.classList.remove("hidden"));
  });

  closePrivacyBtn.addEventListener("click", () => privacyModal.classList.add("hidden"));
  savePrivacyBtn.addEventListener("click", () => privacyModal.classList.add("hidden"));

  /* =========================================================
     2. PANTALLA 1: HOGARES (RESUMEN SIMPLE, IA Y PROGRESO)
     ========================================================= */
  const toggleSimpleLangBtn = document.getElementById("toggleSimpleLangBtn");
  const instructionText = document.getElementById("instructionText");
  let isSimpleLanguage = false;

  const technicalCopy =
    "Residuos inorgánicos aprovechables (polietileno tereftalato PET-1, cartón corrugado limpio y hojalata) libres de lixiviados o materia orgánica.";
  const simpleCopy =
    "En palabras simples: Trae botellas de plástico enjuagadas y aplastadas, cajas de cartón secas y latas limpias. Nada con comida ni grasa.";

  toggleSimpleLangBtn.addEventListener("click", () => {
    isSimpleLanguage = !isSimpleLanguage;
    instructionText.textContent = isSimpleLanguage ? simpleCopy : technicalCopy;
    toggleSimpleLangBtn.textContent = isSimpleLanguage
      ? "📋 Ver texto municipal"
      : "📄 Resumen en palabras simples";
    toggleSimpleLangBtn.setAttribute("aria-expanded", String(isSimpleLanguage));
  });

  // IA: ¿Esto se recicla?
  const materialSelect = document.getElementById("materialSelect");
  const aiResultS1 = document.getElementById("aiResultS1");
  const aiWhyBoxS1 = document.getElementById("aiWhyBoxS1");
  const toggleAiWhyS1 = document.getElementById("toggleAiWhyS1");
  const overrideMaterialBtn = document.getElementById("overrideMaterialBtn");

  const materialRules = {
    pet: {
      valid: true,
      msg: "✔ Sí se recicla (Contenedor Azul/Blanco). Listo para entregar.",
      why: "La ordenanza municipal acepta envases PET-1 sin restos líquidos porque no contaminan el lote de cartón durante el traslado.",
    },
    carton: {
      valid: true,
      msg: "✔ Sí se recicla. Dóblalo para ahorrar espacio en el punto vecinal.",
      why: "El cartón seco conserva sus fibras de celulosa intactas y tiene alta demanda en los centros de acopio locales.",
    },
    pizza: {
      valid: false,
      msg: "✖ No se recicla en este punto. La grasa impide recuperar el cartón.",
      why: "El aceite mezclado con papel impide el pulpado industrial. Recorta solo la tapa si está completamente limpia.",
    },
    vidrio: {
      valid: true,
      msg: "✔ Sí se recicla. Entrégalo limpio y sin tapa metálica.",
      why: "El vidrio es 100% reutilizable si se separa por color y sin restos orgánicos.",
    },
  };

  materialSelect.addEventListener("change", () => {
    const rule = materialRules[materialSelect.value];
    aiResultS1.textContent = rule.msg;
    aiResultS1.className = `ai-result ${rule.valid ? "valid" : "invalid"}`;
    aiWhyBoxS1.firstChild.nextSibling.textContent = ` ${rule.why}`;
  });

  toggleAiWhyS1.addEventListener("click", () => {
    const isHidden = aiWhyBoxS1.classList.toggle("hidden");
    toggleAiWhyS1.setAttribute("aria-expanded", String(!isHidden));
  });

  overrideMaterialBtn.addEventListener("click", () => {
    const currentlyValid = aiResultS1.classList.contains("valid");
    aiResultS1.className = `ai-result ${!currentlyValid ? "valid" : "invalid"}`;
    aiResultS1.textContent = !currentlyValid
      ? "✔ Marcado manualmente como aprovechable por el vecino."
      : "✖ Marcado manualmente como no aprovechable.";
  });

  // Barra de progreso y confirmación de pedido
  let currentStep = 2;
  const progressFill = document.getElementById("progressFill");
  const stepElements = document.querySelectorAll(".progress-steps .step");
  const orderStatusTitle = document.getElementById("orderStatusTitle");
  const orderStatusSub = document.getElementById("orderStatusSub");
  const confirmDeliveryBtn = document.getElementById("confirmDeliveryBtn");
  const advanceStepBtn = document.getElementById("advanceStepBtn");

  function updateProgressUI(step) {
    currentStep = step;
    const widths = { 1: "15%", 2: "50%", 3: "100%" };
    const statusLabels = {
      1: ["Pedido #104 solicitado", "Esperando asignación de ruta vecinal."],
      2: ["Pedido #104 confirmado · En camino", "El operador pasará entre 16:00 y 18:00."],
      3: ["¡Material recolectado con éxito!", "Gracias por aportar a Ciclo Urbano."],
    };

    progressFill.style.width = widths[step];
    orderStatusTitle.textContent = statusLabels[step][0];
    orderStatusSub.textContent = statusLabels[step][1];

    stepElements.forEach((el) => {
      const s = Number(el.dataset.step);
      el.classList.toggle("done", s < step);
      el.classList.toggle("active", s === step);
    });
  }

  confirmDeliveryBtn.addEventListener("click", () => {
    updateProgressUI(2);
    confirmDeliveryBtn.textContent = "✔ Entrega confirmada";
  });

  advanceStepBtn.addEventListener("click", () => {
    const next = currentStep < 3 ? currentStep + 1 : 1;
    updateProgressUI(next);
  });

  /* =========================================================
     3. PANTALLA 2: OPERADORES (MODO UNA MANO Y REASIGNACIÓN IA)
     ========================================================= */
  const stopsQueue = [
    {
      address: "Av. La Marina 420",
      detail: "3 sacos · Plástico PET y Cartón · Vecina: M. Torres",
      next: "Jr. Libertad 118 — Punto Vecinal",
      dist: "A 350 m (2 min)",
    },
    {
      address: "Jr. Libertad 118 — Punto Vecinal",
      detail: "Carga media · Contenedor azul y blanco",
      next: "Calle Las Begonias 205",
      dist: "A 600 m (4 min)",
    },
    {
      address: "Calle Las Begonias 205",
      detail: "2 cajas de cartón y vidrios · Vecino: C. Ruiz",
      next: "Centro de Acopio Zona Sur",
      dist: "A 1.2 km (6 min)",
    },
  ];

  let stopIndex = 0;
  let completedStops = 6;
  const totalStops = 14;

  const currentStopAddress = document.getElementById("currentStopAddress");
  const currentStopDetail = document.getElementById("currentStopDetail");
  const nextStopAddress = document.getElementById("nextStopAddress");
  const nextStopDist = document.getElementById("nextStopDist");
  const routeCounterText = document.getElementById("routeCounterText");
  const registerStopBtn = document.getElementById("registerStopBtn");
  const reportIncidentBtn = document.getElementById("reportIncidentBtn");
  const acceptRerouteBtn = document.getElementById("acceptRerouteBtn");
  const keepRouteBtn = document.getElementById("keepRouteBtn");
  const aiRerouteBox = document.getElementById("aiRerouteBox");
  const operatorFeedback = document.getElementById("operatorFeedback");
  const voiceReadBtn = document.getElementById("voiceReadBtn");

  function renderOperatorStop() {
    const item = stopsQueue[stopIndex % stopsQueue.length];
    currentStopAddress.textContent = item.address;
    currentStopDetail.textContent = item.detail;
    nextStopAddress.textContent = item.next;
    nextStopDist.textContent = item.dist;
    const pct = Math.round((completedStops / totalStops) * 100);
    routeCounterText.textContent = `Parada ${completedStops} de ${totalStops} · ${pct}% completado`;
  }

  registerStopBtn.addEventListener("click", () => {
    if (completedStops < totalStops) completedStops += 1;
    stopIndex += 1;
    renderOperatorStop();
    operatorFeedback.textContent = `✔ Parada registrada. Avanzando a ${currentStopAddress.textContent}.`;
  });

  acceptRerouteBtn.addEventListener("click", () => {
    nextStopAddress.textContent = "Punto Parque Central (Prioritario IA)";
    nextStopDist.textContent = "A 250 m (1 min)";
    aiRerouteBox.classList.add("hidden");
    operatorFeedback.textContent = "🤖 Desvío aceptado: Punto Parque Central fijado como siguiente parada.";
  });

  keepRouteBtn.addEventListener("click", () => {
    aiRerouteBox.classList.add("hidden");
    operatorFeedback.textContent = "Ruta original mantenida por decisión del operador.";
  });

  reportIncidentBtn.addEventListener("click", () => {
    operatorFeedback.textContent = `⚠ Incidencia enviada al supervisor desde ${currentStopAddress.textContent}.`;
  });

  voiceReadBtn.addEventListener("click", () => {
    operatorFeedback.textContent = `🔊 Leyendo en voz alta: "Siguiente parada, ${nextStopAddress.textContent}".`;
  });

  /* =========================================================
     4. PANTALLA 3: SUPERVISORES (STOCK, PUNTOS Y RECLAMOS)
     ========================================================= */
  let stockKg = 880;
  const maxStockKg = 1000;
  let centerEnabled = true;

  const stockKgText = document.getElementById("stockKgText");
  const stockPercentLabel = document.getElementById("stockPercentLabel");
  const stockBarFill = document.getElementById("stockBarFill");
  const aiStockPrediction = document.getElementById("aiStockPrediction");
  const centerStatusBadge = document.getElementById("centerStatusBadge");
  const toggleCenterBtn = document.getElementById("toggleCenterBtn");
  const addStockBtn = document.getElementById("addStockBtn");
  const dispatchStockBtn = document.getElementById("dispatchStockBtn");

  function updateStockAndCenterUI() {
    const pct = Math.min(100, Math.round((stockKg / maxStockKg) * 100));
    stockKgText.textContent = stockKg.toLocaleString("es-PE");
    stockPercentLabel.textContent = `${pct}%`;
    stockBarFill.style.width = `${pct}%`;

    stockBarFill.classList.remove("warning", "full");
    if (pct >= 100) {
      stockBarFill.classList.add("full");
      centerEnabled = false;
      aiStockPrediction.innerHTML =
        "🤖 <strong>IA Predictiva:</strong> Capacidad máxima alcanzada (100%). Centro deshabilitado automáticamente.";
    } else if (pct >= 80) {
      stockBarFill.classList.add("warning");
      aiStockPrediction.innerHTML =
        "🤖 <strong>IA Predictiva:</strong> Al ritmo actual de ingreso, el centro alcanzará el 100% en <strong>~1 h 20 min</strong>.";
    } else {
      aiStockPrediction.innerHTML =
        "🤖 <strong>IA Predictiva:</strong> Capacidad estable. Operación normal proyectada por las próximas <strong>5 horas</strong>.";
    }

    centerStatusBadge.textContent = centerEnabled ? "● CENTRO HABILITADO" : "● CENTRO DESHABILITADO";
    centerStatusBadge.className = `status-pill ${centerEnabled ? "ok" : "off"}`;
    toggleCenterBtn.textContent = centerEnabled ? "Deshabilitar centro" : "Habilitar centro";
  }

  toggleCenterBtn.addEventListener("click", () => {
    if (!centerEnabled && stockKg >= maxStockKg) {
      alert("No se puede habilitar el centro mientras el stock esté al 100%. Despacha material primero.");
      return;
    }
    centerEnabled = !centerEnabled;
    updateStockAndCenterUI();
  });

  addStockBtn.addEventListener("click", () => {
    stockKg = Math.min(maxStockKg, stockKg + 120);
    updateStockAndCenterUI();
  });

  dispatchStockBtn.addEventListener("click", () => {
    stockKg = Math.max(0, stockKg - 200);
    if (stockKg < maxStockKg) centerEnabled = true;
    updateStockAndCenterUI();
  });

  // Estado de Puntos Vecinales
  const vecinalPoints = [
    { name: "Punto Parque Central", load: 92, status: "critico" },
    { name: "Punto Mercado Norte", load: 86, status: "critico" },
    { name: "Punto Plaza Bolognesi", load: 45, status: "operativo" },
    { name: "Punto Alameda Sur", load: 28, status: "operativo" },
  ];

  const vecinalPointsList = document.getElementById("vecinalPointsList");
  const pointFilterSelect = document.getElementById("pointFilterSelect");

  function renderVecinalPoints(filter = "all") {
    vecinalPointsList.innerHTML = "";
    const filtered = vecinalPoints.filter((p) => filter === "all" || p.status === filter);
    filtered.forEach((p) => {
      const li = document.createElement("li");
      li.className = "point-item";
      li.innerHTML = `
        <span><strong>${p.name}</strong></span>
        <span class="${p.status === "critico" ? "badge-critico" : "badge-operativo"}">
          ${p.load}% · ${p.status === "critico" ? "Casi lleno" : "Operativo"}
        </span>
      `;
      vecinalPointsList.appendChild(li);
    });
  }

  pointFilterSelect.addEventListener("change", () => {
    renderVecinalPoints(pointFilterSelect.value);
  });

  // Historial de Reclamos y Emisión de Reportes
  const claimsData = [
    {
      id: "R-019",
      point: "Punto Parque Central",
      detail: "Contenedor de cartón al límite antes del turno tarde.",
      date: "Hoy · 11:20",
    },
    {
      id: "R-018",
      point: "Punto Mercado Norte",
      detail: "Bolsa con residuos orgánicos mezclados retirada por cuadrilla.",
      date: "Ayer · 17:45",
    },
    {
      id: "R-017",
      point: "Centro Acopio Zona Sur",
      detail: "Despacho de 600 kg de PET compactado hacia planta valorizadora.",
      date: "09 Dic · 15:10",
    },
  ];

  const claimsHistoryList = document.getElementById("claimsHistoryList");
  const claimsCountBadge = document.getElementById("claimsCountBadge");
  const newReportForm = document.getElementById("newReportForm");
  const reportPointInput = document.getElementById("reportPointInput");
  const reportDetailInput = document.getElementById("reportDetailInput");

  function renderClaims() {
    claimsHistoryList.innerHTML = "";
    claimsCountBadge.textContent = `${claimsData.length} registros`;
    claimsData.forEach((c) => {
      const li = document.createElement("li");
      li.className = "claim-item";
      li.innerHTML = `
        <div class="claim-meta">
          <strong>#${c.id} · ${c.point}</strong>
          <span>${c.date}</span>
        </div>
        <p>${c.detail}</p>
      `;
      claimsHistoryList.appendChild(li);
    });
  }

  newReportForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const detail = reportDetailInput.value.trim();
    if (!detail) return;

    const nextNum = String(claimsData.length + 17).padStart(3, "0");
    claimsData.unshift({
      id: `R-${nextNum}`,
      point: reportPointInput.value,
      detail,
      date: "Ahora · Emitido",
    });

    reportDetailInput.value = "";
    renderClaims();
  });

  // Inicializar vistas
  renderOperatorStop();
  updateStockAndCenterUI();
  renderVecinalPoints();
  renderClaims();
});
