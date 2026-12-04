document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // AUTENTICACIÓN Y CONTROL DE ACCESO (FRONTEND)
  // ==========================================================================
  const loginOverlay = document.getElementById('loginOverlay');
  const loginForm = document.getElementById('loginForm');
  const loginUser = document.getElementById('loginUser');
  const loginPass = document.getElementById('loginPass');
  const loginError = document.getElementById('loginError');
  const togglePasswordBtn = document.getElementById('togglePasswordBtn');
  const btnLogout = document.getElementById('btnLogout');

  // Verificar si ya está autenticado en la sesión
  if (sessionStorage.getItem('c21_authenticated') === 'true') {
    loginOverlay.classList.add('hidden');
  } else {
    loginOverlay.classList.remove('hidden');
    if (loginUser) loginUser.focus();
  }

  // Manejador del formulario de inicio de sesión
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = loginUser.value.trim();
      const pass = loginPass.value;

      // Credenciales: Usuario "Admin", Contraseña "Idealemans"
      if (user.toLowerCase() === 'admin' && pass === 'Idealemans') {
        sessionStorage.setItem('c21_authenticated', 'true');
        loginError.style.display = 'none';
        loginOverlay.classList.add('hidden');
      } else {
        loginError.style.display = 'flex';
        loginPass.value = '';
        loginPass.focus();
      }
    });
  }

  // Botón para mostrar / ocultar contraseña
  if (togglePasswordBtn && loginPass) {
    togglePasswordBtn.addEventListener('click', () => {
      const isPassword = loginPass.type === 'password';
      loginPass.type = isPassword ? 'text' : 'password';
      togglePasswordBtn.style.color = isPassword ? 'var(--c21-gold-dark)' : 'var(--c21-muted)';
    });
  }

  // Botón de Cerrar Sesión
  if (btnLogout) {
    btnLogout.addEventListener('click', () => {
      sessionStorage.removeItem('c21_authenticated');
      loginPass.value = '';
      loginError.style.display = 'none';
      loginOverlay.classList.remove('hidden');
      if (loginUser) loginUser.focus();
    });
  }

  // ==========================================================================
  // CONFIGURACIÓN DE TAREAS Y VALORES POR DEFECTO
  // ==========================================================================

  const tasksExclusivador = [
    { name: "Contacto Inicial", pct: 2.0 },
    { name: "Inspección del inmueble", pct: 1.0 },
    { name: "Avalúo Físico / Directo", pct: 2.0 },
    { name: "Análisis de Mercado Comp", pct: 2.0 },
    { name: "Análisis Jurídico", pct: 2.0 },
    { name: "Análisis Fiscal", pct: 1.0 },
    { name: "Firma de contrato / Exclusiva", pct: 3.0 },
    { name: "Integración de expediente y Reporte de actividades", pct: 1.0 },
    { name: "Promoción", pct: 1.0 },
    { name: "Durante cierre", isHeader: true },
    { name: "Presentación Oferta", pct: 1.0 },
    { name: "Aceptación", pct: 1.0 },
    { name: "Negociación", pct: 1.0 },
    { name: "Firma de Contrato de CV", pct: 1.5 },
    { name: "Integración de expediente", pct: 1.0 },
    { name: "Seguimiento Notaría / Consultoría", pct: 1.0 },
    { name: "Avalúo Cierre / Protocolo de Cierre (Recibos e Inv Fotográfico)", pct: 1.0 },
    { name: "Firma Escritura / Arrendamiento", pct: 1.5 },
    { name: "Entrega del inmueble", pct: 1.0 }
  ];

  const tasksCerrador = [
    { name: "Contacto Inicial", pct: 1.0 },
    { name: "Información y cita", pct: 1.0 },
    { name: "Visita a la propiedad", pct: 1.0 },
    { name: "Presentación Oferta", pct: 1.0 },
    { name: "Negociación", pct: 2.0 },
    { name: "Aceptación", pct: 1.0 },
    { name: "Firma de Contrato de CV", pct: 2.0 },
    { name: "Integración de expediente", pct: 1.0 },
    { name: "Seguimiento Notaría / Consultoría", pct: 1.0 },
    { name: "Avalúo Cierre / Protocolo de Cierre (Recibos e Inv Fotográfico)", pct: 1.0 },
    { name: "Firma Escritura / Arrendamiento", pct: 2.0 },
    { name: "Entrega del inmueble", pct: 1.0 }
  ];

  // Elementos de la interfaz
  const tbodyExc = document.getElementById('tbodyExclusivador');
  const tbodyCer = document.getElementById('tbodyCerrador');
  
  const advTotalExcEl = document.getElementById('advTotalExc');
  const officeTotalExcEl = document.getElementById('officeTotalExc');

  const advTotalCerEl = document.getElementById('advTotalCer');
  const officeTotalCerEl = document.getElementById('officeTotalCer');

  // Input de porcentajes finales editables
  const advTotalExcInput = document.getElementById('advTotalExcInput');
  const advTotalCerInput = document.getElementById('advTotalCerInput');

  // Inputs de porcentaje y conceptos extras
  const adv1ExtraPctInput = document.getElementById('adv1ExtraPct');
  const adv2ExtraPctInput = document.getElementById('adv2ExtraPct');
  const adv1ExtraConceptInput = document.getElementById('adv1ExtraConcept');
  const adv2ExtraConceptInput = document.getElementById('adv2ExtraConcept');

  // ==========================================================================
  // INICIALIZACIÓN Y RENDERIZADO DE TABLAS DE TAREAS
  // ==========================================================================

  function renderTasksTable(tasks, tbody, side) {
    tbody.innerHTML = '';
    
    tasks.forEach((task, idx) => {
      const tr = document.createElement('tr');
      
      if (task.isHeader) {
        tr.className = 'table-section-header';
        tr.innerHTML = `
          <td colspan="5" style="background-color: #ededf0; font-weight: 600; padding: 8px 12px; font-family: var(--font-condensed); font-size: 13px; text-transform: uppercase; color: var(--c21-gold-dark);">
            ${task.name}
          </td>
        `;
        tbody.appendChild(tr);
        return;
      }
      
      tr.innerHTML = `
        <td class="text-center">
          <input type="checkbox" class="task-check" data-side="${side}" data-index="${idx}">
        </td>
        <td>${task.name}</td>
        <td class="narrow text-center">${task.pct.toFixed(1)}%</td>
        <td class="narrow text-center">
          <input type="number" step="0.01" min="0" max="100" class="perc-input adv-perc" data-side="${side}" data-index="${idx}" value="0.00">
        </td>
        <td class="narrow text-center">
          <input type="number" step="0.01" min="0" max="100" class="perc-input office-perc" data-side="${side}" data-index="${idx}" value="${task.pct.toFixed(1)}">
        </td>
      `;
      tbody.appendChild(tr);
    });

    // Agregar listeners a los nuevos elementos
    tbody.querySelectorAll('.task-check').forEach(chk => {
      chk.addEventListener('change', handleCheckboxChange);
    });

    tbody.querySelectorAll('.perc-input').forEach(inp => {
      inp.addEventListener('input', handleManualPercentageInput);
    });
  }

  // Ejecutar renderizado
  renderTasksTable(tasksExclusivador, tbodyExc, 'exclusivador');
  renderTasksTable(tasksCerrador, tbodyCer, 'cerrador');

  // Establecer fecha por defecto (hoy)
  document.getElementById('closingDate').valueAsDate = new Date();

  // Tabs de navegación
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      
      btn.classList.add('active');
      const targetId = btn.getAttribute('data-target');
      document.getElementById(targetId).classList.add('active');
    });
  });

  // ==========================================================================
  // EVENTOS E INTERACTIVIDAD DE TAREAS Y PORCENTAJES
  // ==========================================================================

  function handleCheckboxChange(e) {
    const chk = e.target;
    const side = chk.getAttribute('data-side');
    const index = parseInt(chk.getAttribute('data-index'));
    const tasks = side === 'exclusivador' ? tasksExclusivador : tasksCerrador;
    const task = tasks[index];
    
    const tbody = side === 'exclusivador' ? tbodyExc : tbodyCer;
    const advInput = tbody.querySelector(`.adv-perc[data-index="${index}"]`);
    const officeInput = tbody.querySelector(`.office-perc[data-index="${index}"]`);

    if (chk.checked) {
      advInput.value = task.pct.toFixed(2);
      officeInput.value = (0.0).toFixed(2);
    } else {
      advInput.value = (0.0).toFixed(2);
      officeInput.value = task.pct.toFixed(2);
    }
    
    updateSideTotals(side);
    recalculateFinancials();
  }

  function handleManualPercentageInput(e) {
    const inp = e.target;
    const side = inp.getAttribute('data-side');
    const index = parseInt(inp.getAttribute('data-index'));
    const tasks = side === 'exclusivador' ? tasksExclusivador : tasksCerrador;
    const task = tasks[index];
    
    const tbody = side === 'exclusivador' ? tbodyExc : tbodyCer;
    const chk = tbody.querySelector(`.task-check[data-index="${index}"]`);
    const advInput = tbody.querySelector(`.adv-perc[data-index="${index}"]`);
    const officeInput = tbody.querySelector(`.office-perc[data-index="${index}"]`);
    
    const valAdv = parseFloat(advInput.value) || 0;
    const valOff = parseFloat(officeInput.value) || 0;

    // Si los valores manuales coinciden con el check (asesor tiene el valor total y oficina 0)
    if (valAdv === task.pct && valOff === 0) {
      chk.checked = true;
    } else {
      chk.checked = false;
    }

    updateSideTotals(side);
    recalculateFinancials();
  }

  function updateSideTotals(side) {
    const tbody = side === 'exclusivador' ? tbodyExc : tbodyCer;
    const advInputs = tbody.querySelectorAll('.adv-perc');
    const officeInputs = tbody.querySelectorAll('.office-perc');
    
    let sumAdvTasks = 0;
    let sumOffTasks = 0;

    advInputs.forEach(inp => sumAdvTasks += parseFloat(inp.value) || 0);
    officeInputs.forEach(inp => sumOffTasks += parseFloat(inp.value) || 0);

    // Sumar el porcentaje extra correspondiente
    let extraPct = 0;
    if (side === 'exclusivador') {
      extraPct = parseFloat(adv1ExtraPctInput.value) || 0;
      advTotalExcEl.textContent = `${sumAdvTasks.toFixed(2)}%`;
      officeTotalExcEl.textContent = `${sumOffTasks.toFixed(2)}%`;
      
      // Actualizar el input de porcentaje final
      const finalSum = sumAdvTasks + extraPct;
      advTotalExcInput.value = finalSum.toFixed(2);
    } else {
      extraPct = parseFloat(adv2ExtraPctInput.value) || 0;
      advTotalCerEl.textContent = `${sumAdvTasks.toFixed(2)}%`;
      officeTotalCerEl.textContent = `${sumOffTasks.toFixed(2)}%`;
      
      // Actualizar el input de porcentaje final
      const finalSum = sumAdvTasks + extraPct;
      advTotalCerInput.value = finalSum.toFixed(2);
    }
  }

  // Reactividad para inputs extras y de porcentaje final
  [adv1ExtraPctInput, adv2ExtraPctInput].forEach(inp => {
    inp.addEventListener('input', () => {
      const side = inp.id === 'adv1ExtraPct' ? 'exclusivador' : 'cerrador';
      updateSideTotals(side);
      recalculateFinancials();
    });
  });

  [advTotalExcInput, advTotalCerInput].forEach(inp => {
    inp.addEventListener('input', () => {
      // El usuario está editando directamente el total final, se actualizan los reportes
      recalculateFinancials();
    });
  });

  // ==========================================================================
  // BOTONES DE SELECCIÓN MASIVA (TODAS / NINGUNA TAREA)
  // ==========================================================================

  function bulkSelectTasks(side, checkAll) {
    const tbody = side === 'exclusivador' ? tbodyExc : tbodyCer;
    const tasks = side === 'exclusivador' ? tasksExclusivador : tasksCerrador;
    
    tbody.querySelectorAll('.task-check').forEach(chk => {
      chk.checked = checkAll;
    });

    tasks.forEach((task, idx) => {
      if (task.isHeader) return;
      const advInput = tbody.querySelector(`.adv-perc[data-index="${idx}"]`);
      const officeInput = tbody.querySelector(`.office-perc[data-index="${idx}"]`);

      if (checkAll) {
        advInput.value = task.pct.toFixed(2);
        officeInput.value = (0.0).toFixed(2);
      } else {
        advInput.value = (0.0).toFixed(2);
        officeInput.value = task.pct.toFixed(2);
      }
    });

    updateSideTotals(side);
    recalculateFinancials();
  }

  document.querySelectorAll('.select-all-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      bulkSelectTasks(btn.getAttribute('data-side'), true);
    });
  });

  document.querySelectorAll('.deselect-all-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      bulkSelectTasks(btn.getAttribute('data-side'), false);
    });
  });

  // Restablecer lado por completo
  document.querySelectorAll('.reset-side').forEach(btn => {
    btn.addEventListener('click', () => {
      const side = btn.getAttribute('data-side');
      
      // Limpiar extras
      if (side === 'exclusivador') {
        adv1ExtraConceptInput.value = '';
        adv1ExtraPctInput.value = '0.0';
      } else {
        adv2ExtraConceptInput.value = '';
        adv2ExtraPctInput.value = '0.0';
      }
      
      bulkSelectTasks(side, false);
    });
  });

  // Inicializar totales de lados
  updateSideTotals('exclusivador');
  updateSideTotals('cerrador');

  // ==========================================================================
  // CÁLCULOS FINANCIEROS GENERALES
  // ==========================================================================

  // Formateadores
  const fmtCurrency = new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 2
  });

  function recalculateFinancials() {
    const closingPrice = parseFloat(document.getElementById('closingPrice').value) || 0;
    const pactCommissionPct = (parseFloat(document.getElementById('pactCommission').value) || 0) / 100;
    const plusIva = document.getElementById('plusIva').value;
    const ivaRate = (parseFloat(document.getElementById('ivaRate').value) || 0) / 100;

    // 1. Comisión Bruta
    const comisionBruta = closingPrice * pactCommissionPct;
    document.getElementById('sumComisionBruta').textContent = fmtCurrency.format(comisionBruta);

    // 2. Comisión Total, IVA de comisión y Base Repartible
    let comisionTotal = 0;
    let ivaComision = 0;
    let baseRepartible = 0;

    if (plusIva === 'Sí') {
      ivaComision = comisionBruta * ivaRate;
      comisionTotal = comisionBruta + ivaComision;
      baseRepartible = comisionBruta; // Base de cálculo sin IVA
    } else {
      comisionTotal = comisionBruta;
      baseRepartible = comisionBruta / (1 + ivaRate);
      ivaComision = comisionBruta - baseRepartible;
    }

    document.getElementById('sumIvaComision').textContent = fmtCurrency.format(ivaComision);
    document.getElementById('sumComisionTotal').textContent = fmtCurrency.format(comisionTotal);
    document.getElementById('sumBaseRepartible').textContent = fmtCurrency.format(baseRepartible);

    return {
      closingPrice,
      pactCommissionPct,
      plusIva,
      ivaRate,
      comisionBruta,
      comisionTotal,
      ivaComision,
      baseRepartible
    };
  }

  // Reactividad de campos generales
  const reactiveIds = ['closingPrice', 'pactCommission', 'plusIva', 'ivaRate'];
  reactiveIds.forEach(id => {
    document.getElementById(id).addEventListener('input', () => {
      recalculateFinancials();
    });
  });

  // Ejecutar cálculo inicial
  recalculateFinancials();

  // ==========================================================================
  // GENERACIÓN DE REPORTES DETALLADOS (OFICINA Y ASESORES)
  // ==========================================================================

  function calculateAdvisorDetails(baseRepartible, name, type, regime, pct, sideLabel, extraConcept, extraPct) {
    if (!name || type === '-- Seleccione un valor --' || pct <= 0) {
      return null;
    }

    const subtotal = baseRepartible * pct;
    
    // Regalías: 8% para asesores internos C21, "NO APLICA" para externos/oficina
    let regalias = 0;
    let regaliasText = "NO APLICA";
    const isInternal = ['Asesor Exclusivador', 'Asesor Cerrador', 'Asesor Exc y Cerr'].includes(type);
    
    if (isInternal) {
      regalias = subtotal * 0.08;
      regaliasText = fmtCurrency.format(regalias);
    }

    const subtotalNeto = isInternal ? subtotal - regalias : subtotal;

    // IVA (16% sobre el subtotal neto, o subtotal normal si no aplica regalías)
    const iva = subtotalNeto * 0.16;

    const subtotalConIva = subtotalNeto + iva;

    // Retención IVA: 10.66667% si no es Oficina C21
    const isOffice = type === 'Oficina C21';
    let retencionIva = 0;
    let retencionIvaText = "NO APLICA";
    if (!isOffice) {
      retencionIva = subtotalNeto * 0.1066667;
      retencionIvaText = fmtCurrency.format(retencionIva);
    }

    // Retención ISR: 1.25% si es RESICO
    let retencionIsr = 0;
    let retencionIsrText = "NO APLICA";
    if (!isOffice && regime === 'Régimen Simplificado de Confianza') {
      retencionIsr = subtotalNeto * 0.0125;
      retencionIsrText = fmtCurrency.format(retencionIsr);
    }

    // Gran Total a Facturar
    const granTotal = subtotalConIva - retencionIva - retencionIsr;

    return {
      name,
      type,
      regime,
      pct,
      subtotal,
      regalias,
      regaliasText,
      subtotalNeto,
      iva,
      subtotalConIva,
      retencionIva,
      retencionIvaText,
      retencionIsr,
      retencionIsrText,
      granTotal,
      sideLabel,
      extraConcept,
      extraPct
    };
  }

  function handleCalculate(silent = false) {
    const fin = recalculateFinancials();
    const reportsContainer = document.getElementById('reportsContainer');
    
    // Obtener nombres y variables
    const adv1Name = document.getElementById('adv1Name').value.trim();
    const adv1Type = document.getElementById('adv1Type').value;
    const adv1Regime = document.getElementById('adv1Regime').value;
    const adv1Pct = (parseFloat(advTotalExcInput.value) || 0) / 100; // Porcentaje final del input (incluye override y extra)

    const adv2Name = document.getElementById('adv2Name').value.trim();
    const adv2Type = document.getElementById('adv2Type').value;
    const adv2Regime = document.getElementById('adv2Regime').value;
    const adv2Pct = (parseFloat(advTotalCerInput.value) || 0) / 100; // Porcentaje final del input (incluye override y extra)

    const adv3Name = document.getElementById('adv3Name').value.trim();
    const adv3Type = document.getElementById('adv3Type').value;
    const adv3Regime = document.getElementById('adv3Regime').value;
    const adv3Pct = (parseFloat(document.getElementById('adv3Pct').value) || 0) / 100; // Porcentaje manual

    // Conceptos extras
    const extraConcept1 = adv1ExtraConceptInput.value.trim();
    const extraPct1 = parseFloat(adv1ExtraPctInput.value) || 0;
    
    const extraConcept2 = adv2ExtraConceptInput.value.trim();
    const extraPct2 = parseFloat(adv2ExtraPctInput.value) || 0;

    // Calcular asesores individuales
    const res1 = calculateAdvisorDetails(fin.baseRepartible, adv1Name, adv1Type, adv1Regime, adv1Pct, 'Exclusivador (Listing)', extraConcept1, extraPct1);
    const res2 = calculateAdvisorDetails(fin.baseRepartible, adv2Name, adv2Type, adv2Regime, adv2Pct, 'Cerrador (Buying)', extraConcept2, extraPct2);
    const res3 = calculateAdvisorDetails(fin.baseRepartible, adv3Name, adv3Type, adv3Regime, adv3Pct, 'Intermediario Extra', '', 0);

    // Calcular participación de la oficina
    // "De la comisión para oficina, debe de ser el porcentaje restante para el 100%"
    const totalAdvisorsPct = adv1Pct + adv2Pct + adv3Pct;
    const officePct = Math.max(0, 1 - totalAdvisorsPct); // Asegurar que no sea negativo
    const officeBaseShare = fin.baseRepartible * officePct;

    // Regalías Franquicia C21 (8%): Cada parte (asesores y oficina) aporta equitativamente el 8% sobre su subtotal base
    const regalias1 = res1 ? res1.regalias : 0;
    const regalias2 = res2 ? res2.regalias : 0;
    const regalias3 = res3 ? res3.regalias : 0;
    const officeRegalias = officeBaseShare * 0.08;
    const totalRegalias = regalias1 + regalias2 + regalias3 + officeRegalias;

    // Ingreso neto de la oficina (después de aportar sus regalías de franquicia)
    const netOfficeRetention = officeBaseShare - officeRegalias;

    // Egresos (pagos a asesores)
    const paidToAdv1 = res1 ? res1.granTotal : 0;
    const paidToAdv2 = res2 ? res2.granTotal : 0;
    const paidToAdv3 = res3 ? res3.granTotal : 0;
    const totalEgresos = paidToAdv1 + paidToAdv2 + paidToAdv3;

    const propNameText = document.getElementById('propertyName').value.trim() || 'Propiedad sin nombre';
    const invoiceConceptText = document.getElementById('invoiceConcept').value.trim();
    const dateText = document.getElementById('closingDate').value ? new Date(document.getElementById('closingDate').value + 'T00:00:00').toLocaleDateString('es-MX', { dateStyle: 'long' }) : new Date().toLocaleDateString('es-MX', { dateStyle: 'long' });

    // Estructurar los reportes en HTML
    let html = '';

    // ==========================================================================
    // PARTE 1: REPORTE DE OFICINA (GLOBAL)
    // ==========================================================================
    html += `
      <div class="printable-report report-oficina">
        <div class="report-header">
          <div class="office-info">
            <img src="logo.png" alt="Century 21 Idea" class="office-logo" onerror="this.src='https://raw.githubusercontent.com/jorgemendozap/c21logo/main/logo.png';">
            <div>
              <h3>Century 21 Idea</h3>
              <span class="office-name">Reporte de Liquidación Global (Oficina)</span>
            </div>
          </div>
          <div class="meta-info">
            <span>Fecha: <strong>${dateText}</strong></span>
            <span>Expediente: <strong>${propNameText}</strong></span>
          </div>
        </div>

        <div class="report-title-section">
          <h4>LIQUIDACIÓN GLOBAL DE LA OPERACIÓN</h4>
        </div>

        <div class="report-details-grid">
          <div class="details-block">
            <h5>Resumen de Operación</h5>
            <ul class="details-list">
              <li><span>Propiedad:</span> <span>${propNameText}</span></li>
              <li><span>Precio de Cierre:</span> <span>${fmtCurrency.format(fin.closingPrice)}</span></li>
              <li><span>Comisión Pactada:</span> <span>${(fin.pactCommissionPct * 100).toFixed(1)}%</span></li>
              <li><span>IVA de Comisión:</span> <span>${fmtCurrency.format(fin.ivaComision)}</span></li>
            </ul>
          </div>
          <div class="details-block">
            <h5>Ingresos Generales</h5>
            <ul class="details-list">
              <li><span>Comisión Total Cobrada (c/IVA):</span> <span>${fmtCurrency.format(fin.comisionTotal)}</span></li>
              <li><span>IVA de la Comisión:</span> <span>${fmtCurrency.format(fin.ivaComision)}</span></li>
              <li><strong>Base Repartible (Neto Oficina):</strong> <strong>${fmtCurrency.format(fin.baseRepartible)}</strong></li>
            </ul>
          </div>
        </div>

        <h5 style="font-family: var(--font-condensed); font-size: 13.5px; text-transform: uppercase; color: var(--c21-gold-dark); border-bottom: 2px solid var(--c21-gold-light); padding-bottom: 8px; margin-bottom: 12px;">Distribución de la Comisión Neta y Regalías de Franquicia</h5>
        <table class="statement-table">
          <thead>
            <tr>
              <th>Concepto / Lado</th>
              <th style="text-align: center;">Porcentaje</th>
              <th style="text-align: right;">Subtotal Base</th>
              <th style="text-align: right;">Regalías C21 (8%)</th>
              <th style="text-align: right;">Subtotal Neto</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Lado Exclusivador: ${res1 ? res1.name : '(No definido)'}</td>
              <td style="text-align: center;">${(adv1Pct * 100).toFixed(2)}%</td>
              <td style="text-align: right;" class="num-col">${fmtCurrency.format(res1 ? res1.subtotal : 0)}</td>
              <td style="text-align: right; color: var(--c21-error);" class="num-col">${res1 && res1.regalias > 0 ? '-' + fmtCurrency.format(res1.regalias) : '$0.00'}</td>
              <td style="text-align: right;" class="num-col">${fmtCurrency.format(res1 ? res1.subtotalNeto : 0)}</td>
            </tr>
            <tr>
              <td>Lado Cerrador: ${res2 ? res2.name : '(No definido)'}</td>
              <td style="text-align: center;">${(adv2Pct * 100).toFixed(2)}%</td>
              <td style="text-align: right;" class="num-col">${fmtCurrency.format(res2 ? res2.subtotal : 0)}</td>
              <td style="text-align: right; color: var(--c21-error);" class="num-col">${res2 && res2.regalias > 0 ? '-' + fmtCurrency.format(res2.regalias) : '$0.00'}</td>
              <td style="text-align: right;" class="num-col">${fmtCurrency.format(res2 ? res2.subtotalNeto : 0)}</td>
            </tr>
            ${res3 ? `
            <tr>
              <td>Intermediario Extra: ${res3.name}</td>
              <td style="text-align: center;">${(adv3Pct * 100).toFixed(2)}%</td>
              <td style="text-align: right;" class="num-col">${fmtCurrency.format(res3.subtotal)}</td>
              <td style="text-align: right; color: var(--c21-error);" class="num-col">${res3.regalias > 0 ? '-' + fmtCurrency.format(res3.regalias) : '$0.00'}</td>
              <td style="text-align: right;" class="num-col">${fmtCurrency.format(res3.subtotalNeto)}</td>
            </tr>` : ''}
            <tr style="font-weight: 500;">
              <td>Participación Oficina (Restante para 100%)</td>
              <td style="text-align: center;">${(officePct * 100).toFixed(2)}%</td>
              <td style="text-align: right;" class="num-col">${fmtCurrency.format(officeBaseShare)}</td>
              <td style="text-align: right; color: var(--c21-error);" class="num-col">-${fmtCurrency.format(officeRegalias)}</td>
              <td style="text-align: right;" class="num-col">${fmtCurrency.format(netOfficeRetention)}</td>
            </tr>
            <tr class="total-row">
              <td>Total Operación (100% Repartible)</td>
              <td style="text-align: center;">100.00%</td>
              <td style="text-align: right;" class="num-col">${fmtCurrency.format(fin.baseRepartible)}</td>
              <td style="text-align: right; color: var(--c21-error);" class="num-col">-${fmtCurrency.format(totalRegalias)}</td>
              <td style="text-align: right;" class="num-col">${fmtCurrency.format(fin.baseRepartible - totalRegalias)}</td>
            </tr>
          </tbody>
        </table>

        <div style="background-color: #fbf9f4; border-left: 3px solid var(--c21-gold); padding: 10px 14px; margin-bottom: 20px; font-size: 13px; color: var(--c21-muted);">
          <strong>Transparencia de Franquicia C21:</strong> Cada parte involucrada (asesores y oficina) aporta proporcionalmente el 8% de regalías correspondientes a la franquicia Century 21 México sobre su subtotal base.
        </div>

        <div class="report-details-grid">
          <div class="details-block">
            <h5>Ingreso Neto de la Oficina</h5>
            <ul class="details-list">
              <li><span>Base Oficina por Participación (${(officePct * 100).toFixed(2)}%):</span> <span>${fmtCurrency.format(officeBaseShare)}</span></li>
              <li><span>Menos: Regalías Oficina a Franquicia C21 (8.0%):</span> <span style="color: var(--c21-error);">-${fmtCurrency.format(officeRegalias)}</span></li>
              <li style="border-top: 2px solid var(--c21-charcoal); padding-top: 8px; margin-top: 8px;">
                <strong>Utilidad Neta Oficina:</strong> 
                <strong style="color: var(--c21-success); font-size: 16px;">${fmtCurrency.format(netOfficeRetention)}</strong>
              </li>
              <li style="margin-top: 6px; font-size: 12.5px; color: var(--c21-muted);">
                <span>Regalías Totales Operación pagadas a C21 (8% global):</span> 
                <span>${fmtCurrency.format(totalRegalias)}</span>
              </li>
            </ul>
          </div>
          <div class="details-block">
            <h5>Egresos y Pagos a Asesores</h5>
            <ul class="details-list">
              <li><span>A pagar a Exclusivador:</span> <span>${res1 ? fmtCurrency.format(res1.granTotal) : '$0.00'}</span></li>
              <li><span>A pagar a Cerrador:</span> <span>${res2 ? fmtCurrency.format(res2.granTotal) : '$0.00'}</span></li>
              ${res3 ? `<li><span>A pagar a Tercer Asesor:</span> <span>${fmtCurrency.format(res3.granTotal)}</span></li>` : ''}
              <li style="border-top: 2px solid var(--c21-charcoal); padding-top: 8px; margin-top: 8px;">
                <strong>Total Egresos (Asesores):</strong> 
                <strong>${fmtCurrency.format(totalEgresos)}</strong>
              </li>
            </ul>
          </div>
        </div>

        <div class="signatures-section">
          <div class="signature-block">
            <div class="signature-line"></div>
            <strong>Director / Gerente</strong>
            <span>Century 21 Idea</span>
          </div>
          <div class="signature-block">
            <div class="signature-line"></div>
            <strong>Administración / Control Cierres</strong>
            <span>Century 21 Idea</span>
          </div>
        </div>
      </div>
    `;

    // ==========================================================================
    // PARTE 2, 3 Y 4: REPORTES DE ASESORES (INDIVIDUALES O CONSOLIDADO)
    // ==========================================================================
    
    // Agrupar asesores por nombre (sin distinguir mayúsculas/minúsculas)
    const activeAdvisors = [];
    if (res1) activeAdvisors.push({ ...res1, role: 'Exclusivador (Listing)' });
    if (res2) activeAdvisors.push({ ...res2, role: 'Cerrador (Buying)' });
    if (res3) activeAdvisors.push({ ...res3, role: 'Intermediario Extra' });

    const grouped = {};
    activeAdvisors.forEach(adv => {
      const normName = adv.name.trim().toLowerCase();
      if (!grouped[normName]) {
        grouped[normName] = {
          name: adv.name,
          regime: adv.regime,
          type: adv.type,
          roles: [adv.role],
          pct: adv.pct,
          subtotal: adv.subtotal,
          regalias: adv.regalias,
          subtotalNeto: adv.subtotalNeto,
          iva: adv.iva,
          subtotalConIva: adv.subtotalConIva,
          retencionIva: adv.retencionIva,
          retencionIsr: adv.retencionIsr,
          granTotal: adv.granTotal,
          sideLabel: adv.sideLabel,
          extraConcept: adv.extraConcept,
          extraPct: adv.extraPct
        };
      } else {
        grouped[normName].roles.push(adv.role);
        grouped[normName].pct += adv.pct;
        grouped[normName].subtotal += adv.subtotal;
        grouped[normName].regalias += adv.regalias;
        grouped[normName].subtotalNeto += adv.subtotalNeto;
        grouped[normName].iva += adv.iva;
        grouped[normName].subtotalConIva += adv.subtotalConIva;
        grouped[normName].retencionIva += adv.retencionIva;
        grouped[normName].retencionIsr += adv.retencionIsr;
        grouped[normName].granTotal += adv.granTotal;
        
        // Unir descripciones de extras si existen
        if (adv.extraConcept) {
          grouped[normName].extraConcept = grouped[normName].extraConcept 
            ? `${grouped[normName].extraConcept} y ${adv.extraConcept}` 
            : adv.extraConcept;
          grouped[normName].extraPct += adv.extraPct;
        }
      }
    });

    // Renderizar un reporte para cada asesor agrupado
    Object.keys(grouped).forEach(key => {
      const adv = grouped[key];
      const rolesText = adv.roles.join(', ');
      
      html += `
        <div class="printable-report report-asesor" style="page-break-before: always;">
          <div class="report-header">
            <div class="office-info">
              <img src="logo.png" alt="Century 21 Idea" class="office-logo" onerror="this.src='https://raw.githubusercontent.com/jorgemendozap/c21logo/main/logo.png';">
              <div>
                <h3>Century 21 Idea</h3>
                <span class="office-name">Liquidación de Comisiones de Asesor</span>
              </div>
            </div>
            <div class="meta-info">
              <span>Fecha: <strong>${dateText}</strong></span>
              <span>Expediente: <strong>${propNameText}</strong></span>
            </div>
          </div>

          <div class="report-title-section">
            <h4>LIQUIDACIÓN DETALLADA — ASESOR: ${adv.name.toUpperCase()}</h4>
            <p style="font-size: 12px; color: var(--c21-muted); text-transform: uppercase; margin-top: 6px; font-weight: 600;">
              Rol(es) en la Operación: <span style="color: var(--c21-black);">${rolesText}</span>
            </p>
          </div>

          <div class="report-details-grid">
            <div class="details-block">
              <h5>Datos del Asesor</h5>
              <ul class="details-list">
                <li><span>Nombre del Asesor:</span> <span>${adv.name}</span></li>
                <li><span>Tipo de Asesor:</span> <span>${adv.type}</span></li>
                <li><span>Régimen Fiscal:</span> <span>${adv.regime}</span></li>
                <li><strong>Participación Sumada:</strong> <strong>${(adv.pct * 100).toFixed(2)}%</strong></li>
              </ul>
            </div>
            <div class="details-block">
              <h5>Propiedad de Origen</h5>
              <ul class="details-list">
                <li><span>Expediente:</span> <span>${propNameText}</span></li>
                <li><span>Precio de Cierre:</span> <span>${fmtCurrency.format(fin.closingPrice)}</span></li>
                <li><span>Base Repartible:</span> <span>${fmtCurrency.format(fin.baseRepartible)}</span></li>
              </ul>
            </div>
          </div>

          <!-- Información del Concepto de Facturación -->
          <div style="background-color: #fbf9f4; border: 1px solid var(--c21-gold); border-radius: var(--radius-sm); padding: 12px 18px; margin-bottom: 20px; font-size: 14.5px;">
            <strong style="color: var(--c21-gold-dark);">Concepto para Facturación:</strong> 
            <span style="font-style: italic;">"${invoiceConceptText}"</span>
          </div>

          <h5 style="font-family: var(--font-condensed); font-size: 13.5px; text-transform: uppercase; color: var(--c21-gold-dark); border-bottom: 2px solid var(--c21-gold-light); padding-bottom: 8px; margin-bottom: 12px;">Desglose del Pago (Factura / Honorarios)</h5>
          <table class="statement-table">
            <thead>
              <tr>
                <th>Concepto / Concept</th>
                <th style="text-align: right;">Cálculo</th>
                <th style="text-align: right;">Importe</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Subtotal Comisión Base (Participación)</td>
                <td style="text-align: right;" class="num-col">${(adv.pct * 100).toFixed(2)}% de ${fmtCurrency.format(fin.baseRepartible)}</td>
                <td style="text-align: right;" class="num-col">${fmtCurrency.format(adv.subtotal)}</td>
              </tr>
              ${adv.extraPct > 0 ? `
              <tr style="color: var(--c21-success); font-weight: 500;">
                <td>Ajuste / Concepto Extra: ${adv.extraConcept || 'Bono extra'}</td>
                <td style="text-align: right;" class="num-col">+${adv.extraPct.toFixed(2)}% incl.</td>
                <td style="text-align: right;" class="num-col">${fmtCurrency.format(fin.baseRepartible * (adv.extraPct / 100))}</td>
              </tr>` : ''}
              <tr>
                <td>Menos: Regalías Franquicia Century 21 (8%)</td>
                <td style="text-align: right;" class="num-col">${adv.regalias > 0 ? 'Deducido sobre subtotal' : 'No Aplica'}</td>
                <td style="text-align: right; color: var(--c21-error);" class="num-col">-${fmtCurrency.format(adv.regalias)}</td>
              </tr>
              <tr style="font-weight: 600;">
                <td><strong>SUBTOTAL NETO (Importe en Factura)</strong></td>
                <td style="text-align: right;" class="num-col">Base Gravable</td>
                <td style="text-align: right; font-weight: 600;" class="num-col">${fmtCurrency.format(adv.subtotalNeto)}</td>
              </tr>
              <tr>
                <td>Más: Impuesto al Valor Agregado (IVA 16%)</td>
                <td style="text-align: right;" class="num-col">+16.0%</td>
                <td style="text-align: right;" class="num-col">${fmtCurrency.format(adv.iva)}</td>
              </tr>
              <tr style="background-color: #fafafa;">
                <td>Subtotal con IVA</td>
                <td style="text-align: right;" class="num-col">Suma parcial</td>
                <td style="text-align: right;" class="num-col">${fmtCurrency.format(adv.subtotalConIva)}</td>
              </tr>
              <tr>
                <td>Menos: Retención de IVA (10.67%)</td>
                <td style="text-align: right;" class="num-col">-10.67% (2/3 de IVA)</td>
                <td style="text-align: right; color: var(--c21-error);" class="num-col">-${fmtCurrency.format(adv.retencionIva)}</td>
              </tr>
              <tr>
                <td>Menos: Retención de ISR (1.25%)</td>
                <td style="text-align: right;" class="num-col">${adv.retencionIsr > 0 ? '-1.25% (RESICO)' : 'No Aplica'}</td>
                <td style="text-align: right; color: var(--c21-error);" class="num-col">-${fmtCurrency.format(adv.retencionIsr)}</td>
              </tr>
              <tr class="total-row">
                <td>GRAN TOTAL NETO A RECIBIR (PAGO DE OFICINA)</td>
                <td style="text-align: right;" class="num-col">Neto a transferir</td>
                <td style="text-align: right; color: var(--c21-success);" class="num-col">${fmtCurrency.format(adv.granTotal)}</td>
              </tr>
            </tbody>
          </table>

          <div class="signatures-section">
            <div class="signature-block">
              <div class="signature-line"></div>
              <strong>Firma de Conformidad del Asesor</strong>
              <span>${adv.name}</span>
            </div>
            <div class="signature-block">
              <div class="signature-line"></div>
              <strong>Autorizado por Oficina</strong>
              <span>Century 21 Idea</span>
            </div>
          </div>
        </div>
      `;
    });

    reportsContainer.innerHTML = html;
    
    // Desplazar vista hacia los reportes de manera suave
    if (!silent) {
      reportsContainer.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Vincular eventos a botones de calcular
  document.getElementById('btnCalculate').addEventListener('click', () => handleCalculate(false));
  document.getElementById('btnCalculateHeader').addEventListener('click', () => handleCalculate(false));

  // Vincular eventos a botones de imprimir
  const printAction = () => {
    if (document.getElementById('reportsContainer').querySelector('.empty-state-card')) {
      handleCalculate();
    }
    window.print();
  };
  
  document.getElementById('btnPrint').addEventListener('click', printAction);
  document.getElementById('btnPrintHeader').addEventListener('click', printAction);

  // Limpiar todo
  document.getElementById('btnResetAll').addEventListener('click', () => {
    if (confirm('¿Estás seguro de que deseas limpiar todos los campos?')) {
      // Limpiar inputs generales
      document.getElementById('propertyName').value = '';
      document.getElementById('closingPrice').value = '';
      document.getElementById('pactCommission').value = '5.0';
      document.getElementById('plusIva').value = 'Sí';
      document.getElementById('ivaRate').value = '16.0';
      document.getElementById('closingDate').valueAsDate = new Date();
      document.getElementById('invoiceConcept').value = 'Asesoría Inmobiliaria con respecto del inmueble';

      // Limpiar asesores
      document.getElementById('adv1Name').value = '';
      document.getElementById('adv1Type').value = 'Asesor Exclusivador';
      document.getElementById('adv1Regime').value = 'Persona Física con Actividad Empresarial';

      document.getElementById('adv2Name').value = '';
      document.getElementById('adv2Type').value = 'Asesor Cerrador';
      document.getElementById('adv2Regime').value = 'Persona Física con Actividad Empresarial';

      document.getElementById('adv3Name').value = '';
      document.getElementById('adv3Type').value = '-- Seleccione un valor --';
      document.getElementById('adv3Regime').value = '-- Seleccione un valor --';
      document.getElementById('adv3Pct').value = '0.00';

      // Restablecer checklists de tareas y porcentajes
      document.querySelector('.reset-side[data-side="exclusivador"]').click();
      document.querySelector('.reset-side[data-side="cerrador"]').click();

      // Limpiar reportes
      document.getElementById('reportsContainer').innerHTML = `
        <div class="app-container no-print">
          <div class="empty-state-card">
            <p>Introduce los datos de la operación y asesores arriba, luego haz clic en "Calcular Comisiones" para visualizar los reportes detallados para la Oficina y los Asesores.</p>
          </div>
        </div>
      `;

      recalculateFinancials();
      scheduleAutoSave();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // ==========================================================================
  // SISTEMA DE EXPEDIENTES (PERSISTENCIA LOCAL Y EXPORTACIÓN / IMPORTACIÓN JSON)
  // ==========================================================================
  const STORAGE_EXP_LIST = 'c21_expedientes_v1';
  const STORAGE_ACTIVE_ID = 'c21_active_expediente_id_v1';
  const STORAGE_DRAFT = 'c21_expediente_draft_v1';
  const EXP_SCHEMA_VERSION = '1.0.0';

  const activeExpNameEl = document.getElementById('activeExpName');
  const expSaveStatusEl = document.getElementById('expSaveStatus');
  const expSavedCountEl = document.getElementById('expSavedCount');
  const btnExpNew = document.getElementById('btnExpNew');
  const btnExpSave = document.getElementById('btnExpSave');
  const btnExpUpdate = document.getElementById('btnExpUpdate');
  const btnExpSaveAs = document.getElementById('btnExpSaveAs');
  const btnExpOpen = document.getElementById('btnExpOpen');
  const btnExpDelete = document.getElementById('btnExpDelete');
  const btnExpExport = document.getElementById('btnExpExport');
  const btnExpImport = document.getElementById('btnExpImport');
  const expFileInput = document.getElementById('expFileInput');

  const expedientesModal = document.getElementById('expedientesModal');
  const btnCloseExpModal = document.getElementById('btnCloseExpModal');
  const expSearchInput = document.getElementById('expSearchInput');
  const expListContainer = document.getElementById('expListContainer');

  const importConflictModal = document.getElementById('importConflictModal');
  const btnCloseConflictModal = document.getElementById('btnCloseConflictModal');
  const importConflictMsg = document.getElementById('importConflictMsg');
  const btnConflictUpdate = document.getElementById('btnConflictUpdate');
  const btnConflictNew = document.getElementById('btnConflictNew');
  const btnConflictCancel = document.getElementById('btnConflictCancel');

  let activeExpedienteId = null;
  let lastSavedStateJson = '';
  let lastDraftSnapshot = '';
  let isDirty = false;
  let autoSaveTimer = null;
  let pendingImportPayload = null;

  function generateExpId() {
    return `exp_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function loadExpedientesList() {
    try {
      const raw = localStorage.getItem(STORAGE_EXP_LIST);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveExpedientesList(list) {
    localStorage.setItem(STORAGE_EXP_LIST, JSON.stringify(list));
    expSavedCountEl.textContent = String(list.length);
  }

  function getActiveExpediente() {
    if (!activeExpedienteId) return null;
    return loadExpedientesList().find(e => e.id === activeExpedienteId) || null;
  }

  function collectSideTasks(tbody) {
    const items = [];
    tbody.querySelectorAll('.task-check').forEach(chk => {
      const idx = parseInt(chk.getAttribute('data-index'), 10);
      const advInp = tbody.querySelector(`.adv-perc[data-index="${idx}"]`);
      const offInp = tbody.querySelector(`.office-perc[data-index="${idx}"]`);
      items.push({
        index: idx,
        checked: chk.checked,
        advPct: advInp ? advInp.value : '0.00',
        officePct: offInp ? offInp.value : '0.0'
      });
    });
    return items;
  }

  function collectFormState() {
    const activeTabBtn = document.querySelector('.tab-btn.active');
    return {
      general: {
        propertyName: document.getElementById('propertyName').value,
        closingPrice: document.getElementById('closingPrice').value,
        pactCommission: document.getElementById('pactCommission').value,
        plusIva: document.getElementById('plusIva').value,
        ivaRate: document.getElementById('ivaRate').value,
        closingDate: document.getElementById('closingDate').value,
        invoiceConcept: document.getElementById('invoiceConcept').value
      },
      advisors: {
        adv1: {
          name: document.getElementById('adv1Name').value,
          type: document.getElementById('adv1Type').value,
          regime: document.getElementById('adv1Regime').value,
          extraConcept: adv1ExtraConceptInput.value,
          extraPct: adv1ExtraPctInput.value,
          finalPct: advTotalExcInput.value
        },
        adv2: {
          name: document.getElementById('adv2Name').value,
          type: document.getElementById('adv2Type').value,
          regime: document.getElementById('adv2Regime').value,
          extraConcept: adv2ExtraConceptInput.value,
          extraPct: adv2ExtraPctInput.value,
          finalPct: advTotalCerInput.value
        },
        adv3: {
          name: document.getElementById('adv3Name').value,
          type: document.getElementById('adv3Type').value,
          regime: document.getElementById('adv3Regime').value,
          pct: document.getElementById('adv3Pct').value
        }
      },
      tasks: {
        exclusivador: collectSideTasks(tbodyExc),
        cerrador: collectSideTasks(tbodyCer)
      },
      activeTab: activeTabBtn ? activeTabBtn.getAttribute('data-target') : 'tab-exclusivador',
      hasCalculated: !document.getElementById('reportsContainer').querySelector('.empty-state-card')
    };
  }

  function restoreSideTasks(tbody, items) {
    if (!Array.isArray(items)) return;
    items.forEach(item => {
      const chk = tbody.querySelector(`.task-check[data-index="${item.index}"]`);
      const advInp = tbody.querySelector(`.adv-perc[data-index="${item.index}"]`);
      const offInp = tbody.querySelector(`.office-perc[data-index="${item.index}"]`);
      if (chk) chk.checked = Boolean(item.checked);
      if (advInp && item.advPct !== undefined) advInp.value = item.advPct;
      if (offInp && item.officePct !== undefined) offInp.value = item.officePct;
    });
  }

  function clearReportsView() {
    document.getElementById('reportsContainer').innerHTML = `
      <div class="app-container no-print">
        <div class="empty-state-card">
          <p>Introduce los datos de la operación y asesores arriba, luego haz clic en "Calcular Comisiones" para visualizar los reportes detallados para la Oficina y los Asesores.</p>
        </div>
      </div>
    `;
  }

  function applyFormState(data, { recalculate = true } = {}) {
    if (!data || !data.general || !data.advisors || !data.tasks) return;
    const g = data.general;
    document.getElementById('propertyName').value = g.propertyName ?? '';
    document.getElementById('closingPrice').value = g.closingPrice ?? '';
    document.getElementById('pactCommission').value = g.pactCommission ?? '5.0';
    document.getElementById('plusIva').value = g.plusIva ?? 'Sí';
    document.getElementById('ivaRate').value = g.ivaRate ?? '16.0';
    document.getElementById('closingDate').value = g.closingDate ?? '';
    document.getElementById('invoiceConcept').value = g.invoiceConcept ?? '';

    const a1 = data.advisors.adv1 || {};
    document.getElementById('adv1Name').value = a1.name ?? '';
    document.getElementById('adv1Type').value = a1.type ?? 'Asesor Exclusivador';
    document.getElementById('adv1Regime').value = a1.regime ?? 'Persona Física con Actividad Empresarial';
    adv1ExtraConceptInput.value = a1.extraConcept ?? '';
    adv1ExtraPctInput.value = a1.extraPct ?? '0.0';

    const a2 = data.advisors.adv2 || {};
    document.getElementById('adv2Name').value = a2.name ?? '';
    document.getElementById('adv2Type').value = a2.type ?? 'Asesor Cerrador';
    document.getElementById('adv2Regime').value = a2.regime ?? 'Persona Física con Actividad Empresarial';
    adv2ExtraConceptInput.value = a2.extraConcept ?? '';
    adv2ExtraPctInput.value = a2.extraPct ?? '0.0';

    const a3 = data.advisors.adv3 || {};
    document.getElementById('adv3Name').value = a3.name ?? '';
    document.getElementById('adv3Type').value = a3.type ?? '-- Seleccione un valor --';
    document.getElementById('adv3Regime').value = a3.regime ?? '-- Seleccione un valor --';
    document.getElementById('adv3Pct').value = a3.pct ?? '0.00';

    restoreSideTasks(tbodyExc, data.tasks.exclusivador);
    restoreSideTasks(tbodyCer, data.tasks.cerrador);

    updateSideTotals('exclusivador');
    updateSideTotals('cerrador');

    // Preservar modificación manual de porcentaje final si existía
    if (a1.finalPct !== undefined) advTotalExcInput.value = a1.finalPct;
    if (a2.finalPct !== undefined) advTotalCerInput.value = a2.finalPct;

    if (data.activeTab) {
      document.querySelectorAll('.tab-btn').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-target') === data.activeTab);
      });
      document.querySelectorAll('.tab-pane').forEach(p => {
        p.classList.toggle('active', p.id === data.activeTab);
      });
    }

    recalculateFinancials();
    if (recalculate && data.hasCalculated) {
      handleCalculate(true);
    } else {
      clearReportsView();
    }
  }

  function resetFormSilently() {
    document.getElementById('propertyName').value = '';
    document.getElementById('closingPrice').value = '';
    document.getElementById('pactCommission').value = '5.0';
    document.getElementById('plusIva').value = 'Sí';
    document.getElementById('ivaRate').value = '16.0';
    document.getElementById('closingDate').valueAsDate = new Date();
    document.getElementById('invoiceConcept').value = 'Asesoría Inmobiliaria con respecto del inmueble';

    document.getElementById('adv1Name').value = '';
    document.getElementById('adv1Type').value = 'Asesor Exclusivador';
    document.getElementById('adv1Regime').value = 'Persona Física con Actividad Empresarial';
    adv1ExtraConceptInput.value = '';
    adv1ExtraPctInput.value = '0.0';

    document.getElementById('adv2Name').value = '';
    document.getElementById('adv2Type').value = 'Asesor Cerrador';
    document.getElementById('adv2Regime').value = 'Persona Física con Actividad Empresarial';
    adv2ExtraConceptInput.value = '';
    adv2ExtraPctInput.value = '0.0';

    document.getElementById('adv3Name').value = '';
    document.getElementById('adv3Type').value = '-- Seleccione un valor --';
    document.getElementById('adv3Regime').value = '-- Seleccione un valor --';
    document.getElementById('adv3Pct').value = '0.00';

    bulkSelectTasks('exclusivador', false);
    bulkSelectTasks('cerrador', false);
    clearReportsView();
    recalculateFinancials();
  }

  function updateToolbarUI(statusTextOverride = null) {
    const list = loadExpedientesList();
    expSavedCountEl.textContent = String(list.length);
    const activeExp = activeExpedienteId ? list.find(e => e.id === activeExpedienteId) : null;

    if (activeExp) {
      activeExpNameEl.textContent = activeExp.name;
      btnExpUpdate.disabled = false;
      btnExpDelete.disabled = false;
    } else {
      activeExpNameEl.textContent = 'Nuevo expediente (sin guardar)';
      btnExpUpdate.disabled = true;
      btnExpDelete.disabled = true;
    }

    if (isDirty) {
      expSaveStatusEl.textContent = statusTextOverride || 'Cambios sin guardar (borrador local)';
      expSaveStatusEl.className = 'exp-status-badge dirty';
    } else {
      expSaveStatusEl.textContent = statusTextOverride || (activeExp ? 'Guardado' : 'Listo');
      expSaveStatusEl.className = 'exp-status-badge saved';
    }
  }

  function writeDraftIfNeeded(currentJson) {
    const snapshotKey = `${activeExpedienteId || ''}|${currentJson}`;
    if (snapshotKey === lastDraftSnapshot) return;
    try {
      localStorage.setItem(STORAGE_DRAFT, JSON.stringify({
        activeId: activeExpedienteId,
        state: JSON.parse(currentJson),
        savedAt: new Date().toISOString()
      }));
      lastDraftSnapshot = snapshotKey;
    } catch {
      // Ignorar si el almacenamiento está lleno
    }
  }

  function syncDraftAndStatus() {
    const currentJson = JSON.stringify(collectFormState());
    isDirty = currentJson !== lastSavedStateJson;
    writeDraftIfNeeded(currentJson);
    const nowTime = new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
    updateToolbarUI(isDirty ? `Borrador autoguardado ${nowTime}` : null);
  }

  function scheduleAutoSave() {
    if (autoSaveTimer) clearTimeout(autoSaveTimer);
    autoSaveTimer = setTimeout(syncDraftAndStatus, 500);
  }

  function markCleanState() {
    const currentJson = JSON.stringify(collectFormState());
    lastSavedStateJson = currentJson;
    isDirty = false;
    writeDraftIfNeeded(currentJson);
    if (activeExpedienteId) {
      localStorage.setItem(STORAGE_ACTIVE_ID, activeExpedienteId);
    } else {
      localStorage.removeItem(STORAGE_ACTIVE_ID);
    }
    updateToolbarUI();
  }

  function saveNewExpediente(defaultName) {
    const suggested = (defaultName || document.getElementById('propertyName').value.trim() || 'Expediente sin nombre').trim();
    const inputName = prompt('Nombre del expediente:', suggested);
    if (inputName === null) return false;
    const finalName = inputName.trim() || suggested;
    const now = new Date().toISOString();
    const state = collectFormState();
    const newExp = {
      id: generateExpId(),
      name: finalName,
      propertyAddress: (state.general.invoiceConcept || '').trim(),
      createdAt: now,
      updatedAt: now,
      data: state
    };
    const list = loadExpedientesList();
    list.unshift(newExp);
    saveExpedientesList(list);
    activeExpedienteId = newExp.id;
    markCleanState();
    return true;
  }

  function updateActiveExpediente() {
    if (!activeExpedienteId) {
      return saveNewExpediente();
    }
    const list = loadExpedientesList();
    const idx = list.findIndex(e => e.id === activeExpedienteId);
    if (idx === -1) {
      return saveNewExpediente();
    }
    const state = collectFormState();
    list[idx] = {
      ...list[idx],
      propertyAddress: (state.general.invoiceConcept || '').trim(),
      updatedAt: new Date().toISOString(),
      data: state
    };
    saveExpedientesList(list);
    markCleanState();
    return true;
  }

  function openExpedienteById(id) {
    const list = loadExpedientesList();
    const exp = list.find(e => e.id === id);
    if (!exp) return;
    if (isDirty && exp.id !== activeExpedienteId) {
      if (!confirm('Tienes cambios sin guardar en el expediente actual. ¿Deseas abrir otro expediente y descartar esos cambios?')) {
        return;
      }
    }
    activeExpedienteId = exp.id;
    applyFormState(exp.data, { recalculate: true });
    markCleanState();
    expedientesModal.classList.add('hidden');
  }

  function deleteExpedienteById(id) {
    const list = loadExpedientesList();
    const exp = list.find(e => e.id === id);
    if (!exp) return;
    if (!confirm(`¿Eliminar el expediente "${exp.name}"? Esta acción no se puede deshacer.`)) {
      return;
    }
    const updated = list.filter(e => e.id !== id);
    saveExpedientesList(updated);
    if (activeExpedienteId === id) {
      activeExpedienteId = null;
      resetFormSilently();
      markCleanState();
    } else {
      updateToolbarUI();
    }
    renderExpedientesModalList();
  }

  function exportExpedienteObject(expObj) {
    const payload = {
      schemaVersion: EXP_SCHEMA_VERSION,
      app: 'Calculadora de Comisiones - Century 21 Idea',
      exportedAt: new Date().toISOString(),
      expediente: expObj
    };
    const safeName = (expObj.name || 'SinNombre')
      .replace(/[\\/:*?"<>|]/g, '_')
      .replace(/\s+/g, '_')
      .slice(0, 60);
    const dateStr = new Date().toISOString().slice(0, 10);
    const filename = `Comisiones_${safeName}_${dateStr}.json`;

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function formatShortDate(iso) {
    if (!iso) return '-';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '-';
    return d.toLocaleString('es-MX', { dateStyle: 'short', timeStyle: 'short' });
  }

  function renderExpedientesModalList() {
    const query = (expSearchInput.value || '').trim().toLowerCase();
    const list = loadExpedientesList()
      .slice()
      .sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0))
      .filter(exp => {
        if (!query) return true;
        return (exp.name || '').toLowerCase().includes(query) ||
          (exp.propertyAddress || '').toLowerCase().includes(query);
      });

    if (list.length === 0) {
      expListContainer.innerHTML = '<p style="color: var(--c21-muted); font-size: 14px; text-align: center; padding: 16px 0;">No hay expedientes guardados que coincidan.</p>';
      return;
    }

    expListContainer.innerHTML = '';
    list.forEach(exp => {
      const priceVal = parseFloat(exp.data?.general?.closingPrice) || 0;
      const item = document.createElement('div');
      item.className = `exp-list-item${exp.id === activeExpedienteId ? ' active' : ''}`;
      item.innerHTML = `
        <div class="exp-list-info">
          <div class="exp-list-title">${exp.name || 'Sin nombre'}</div>
          <div class="exp-list-meta">
            ${exp.propertyAddress ? `Dirección: ${exp.propertyAddress} · ` : ''}
            Precio: ${fmtCurrency.format(priceVal)} · Actualizado: ${formatShortDate(exp.updatedAt)}
          </div>
        </div>
        <div class="exp-list-actions">
          <button type="button" class="btn btn-primary btn-sm exp-item-open">Abrir</button>
          <button type="button" class="btn btn-secondary btn-sm exp-item-export">Exportar</button>
          <button type="button" class="btn btn-secondary btn-sm btn-danger-outline exp-item-delete">Eliminar</button>
        </div>
      `;
      item.querySelector('.exp-item-open').addEventListener('click', () => openExpedienteById(exp.id));
      item.querySelector('.exp-item-export').addEventListener('click', () => exportExpedienteObject(exp));
      item.querySelector('.exp-item-delete').addEventListener('click', () => deleteExpedienteById(exp.id));
      expListContainer.appendChild(item);
    });
  }

  function validateImportedPayload(payload) {
    if (!payload || typeof payload !== 'object') {
      return 'El archivo no contiene un objeto JSON válido.';
    }
    if (payload.schemaVersion !== EXP_SCHEMA_VERSION) {
      return `Versión de esquema incompatible (${payload.schemaVersion || 'desconocida'}). Se esperaba ${EXP_SCHEMA_VERSION}.`;
    }
    const exp = payload.expediente;
    if (!exp || typeof exp !== 'object' || !exp.id || !exp.data || !exp.data.general || !exp.data.advisors || !exp.data.tasks) {
      return 'La estructura del expediente está incompleta o dañada.';
    }
    return null;
  }

  function finalizeImport(exp, mode) {
    const list = loadExpedientesList();
    const now = new Date().toISOString();
    let targetExp;

    if (mode === 'update') {
      const idx = list.findIndex(e => e.id === exp.id);
      targetExp = {
        ...exp,
        updatedAt: now,
        propertyAddress: (exp.data?.general?.invoiceConcept || exp.propertyAddress || '').trim()
      };
      if (idx >= 0) {
        list[idx] = targetExp;
      } else {
        list.unshift(targetExp);
      }
    } else {
      targetExp = {
        ...exp,
        id: mode === 'new_duplicate' ? generateExpId() : (exp.id || generateExpId()),
        name: mode === 'new_duplicate' ? `${exp.name || 'Expediente'} (Importado)` : (exp.name || 'Expediente importado'),
        createdAt: exp.createdAt || now,
        updatedAt: now,
        propertyAddress: (exp.data?.general?.invoiceConcept || exp.propertyAddress || '').trim()
      };
      list.unshift(targetExp);
    }

    activeExpedienteId = targetExp.id;
    applyFormState(targetExp.data, { recalculate: true });
    targetExp.data = collectFormState();
    const saveIdx = list.findIndex(e => e.id === targetExp.id);
    if (saveIdx >= 0) list[saveIdx] = targetExp;
    saveExpedientesList(list);
    markCleanState();
  }

  // Listeners de la barra de expedientes
  btnExpNew.addEventListener('click', () => {
    if (isDirty && !confirm('Tienes cambios sin guardar. ¿Deseas iniciar un nuevo expediente y descartar los cambios actuales?')) {
      return;
    }
    activeExpedienteId = null;
    resetFormSilently();
    markCleanState();
  });

  btnExpSave.addEventListener('click', () => {
    if (activeExpedienteId) {
      updateActiveExpediente();
    } else {
      saveNewExpediente();
    }
  });

  btnExpUpdate.addEventListener('click', () => {
    if (!activeExpedienteId) return;
    updateActiveExpediente();
  });

  btnExpSaveAs.addEventListener('click', () => {
    const active = getActiveExpediente();
    const baseName = active ? `${active.name} (Copia)` : document.getElementById('propertyName').value.trim();
    saveNewExpediente(baseName);
  });

  btnExpOpen.addEventListener('click', () => {
    expSearchInput.value = '';
    renderExpedientesModalList();
    expedientesModal.classList.remove('hidden');
  });

  btnCloseExpModal.addEventListener('click', () => expedientesModal.classList.add('hidden'));
  expedientesModal.addEventListener('click', (e) => {
    if (e.target === expedientesModal) expedientesModal.classList.add('hidden');
  });
  expSearchInput.addEventListener('input', renderExpedientesModalList);

  btnExpDelete.addEventListener('click', () => {
    if (activeExpedienteId) deleteExpedienteById(activeExpedienteId);
  });

  btnExpExport.addEventListener('click', () => {
    const active = getActiveExpediente();
    const state = collectFormState();
    const now = new Date().toISOString();
    const expToExport = active
      ? {
          ...active,
          propertyAddress: (state.general.invoiceConcept || '').trim(),
          updatedAt: now,
          data: state
        }
      : {
          id: generateExpId(),
          name: (state.general.propertyName || '').trim() || 'Expediente sin guardar',
          propertyAddress: (state.general.invoiceConcept || '').trim(),
          createdAt: now,
          updatedAt: now,
          data: state
        };
    exportExpedienteObject(expToExport);
  });

  btnExpImport.addEventListener('click', () => {
    expFileInput.value = '';
    expFileInput.click();
  });

  expFileInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const payload = JSON.parse(String(reader.result || ''));
        const validationError = validateImportedPayload(payload);
        if (validationError) {
          alert(`No se pudo importar el archivo:\n${validationError}`);
          return;
        }
        if (isDirty && !confirm('Tienes cambios sin guardar en el expediente actual. ¿Deseas continuar con la importación y reemplazar la vista actual?')) {
          return;
        }

        const existing = loadExpedientesList().find(item => item.id === payload.expediente.id);
        if (existing) {
          pendingImportPayload = payload.expediente;
          importConflictMsg.textContent = `Ya existe un expediente guardado con el mismo identificador ("${existing.name}"). ¿Deseas actualizar el expediente existente o importarlo como uno nuevo?`;
          importConflictModal.classList.remove('hidden');
        } else {
          finalizeImport(payload.expediente, 'new');
        }
      } catch {
        alert('El archivo seleccionado no es un JSON válido o está corrupto.');
      }
    };
    reader.readAsText(file, 'UTF-8');
  });

  btnConflictUpdate.addEventListener('click', () => {
    if (pendingImportPayload) {
      finalizeImport(pendingImportPayload, 'update');
      pendingImportPayload = null;
    }
    importConflictModal.classList.add('hidden');
  });

  btnConflictNew.addEventListener('click', () => {
    if (pendingImportPayload) {
      finalizeImport(pendingImportPayload, 'new_duplicate');
      pendingImportPayload = null;
    }
    importConflictModal.classList.add('hidden');
  });

  const cancelConflict = () => {
    pendingImportPayload = null;
    importConflictModal.classList.add('hidden');
  };
  btnConflictCancel.addEventListener('click', cancelConflict);
  btnCloseConflictModal.addEventListener('click', cancelConflict);

  // Escuchar cambios en el formulario para autoguardado discreto
  const mainContainer = document.querySelector('main.app-container');
  if (mainContainer) {
    mainContainer.addEventListener('input', scheduleAutoSave);
    mainContainer.addEventListener('change', scheduleAutoSave);
    mainContainer.addEventListener('click', (e) => {
      if (e.target.closest('.select-all-btn, .deselect-all-btn, .reset-side, .tab-btn, #btnCalculate')) {
        scheduleAutoSave();
      }
    });
  }
  document.getElementById('btnCalculateHeader').addEventListener('click', scheduleAutoSave);

  // Restaurar estado al cargar la página
  (function initExpedientesPersistence() {
    const blankStateJson = JSON.stringify(collectFormState());
    const list = loadExpedientesList();
    const savedActiveId = localStorage.getItem(STORAGE_ACTIVE_ID);
    let restored = false;

    try {
      const draftRaw = localStorage.getItem(STORAGE_DRAFT);
      if (draftRaw) {
        const draft = JSON.parse(draftRaw);
        if (draft && draft.state) {
          activeExpedienteId = (draft.activeId && list.some(e => e.id === draft.activeId)) ? draft.activeId : null;
          applyFormState(draft.state, { recalculate: true });
          const activeExp = getActiveExpediente();
          lastSavedStateJson = activeExp ? JSON.stringify(activeExp.data) : blankStateJson;
          const currentRestoredJson = JSON.stringify(collectFormState());
          lastDraftSnapshot = `${activeExpedienteId || ''}|${currentRestoredJson}`;
          isDirty = currentRestoredJson !== lastSavedStateJson;
          restored = true;
        }
      }
    } catch {
      // Continuar con carga normal si el borrador está dañado
    }

    if (!restored && savedActiveId) {
      const activeExp = list.find(e => e.id === savedActiveId);
      if (activeExp) {
        activeExpedienteId = activeExp.id;
        applyFormState(activeExp.data, { recalculate: true });
        lastSavedStateJson = JSON.stringify(activeExp.data);
        lastDraftSnapshot = `${activeExpedienteId || ''}|${lastSavedStateJson}`;
        isDirty = false;
        restored = true;
      }
    }

    if (!restored) {
      const initialJson = JSON.stringify(collectFormState());
      lastSavedStateJson = initialJson;
      lastDraftSnapshot = `|${initialJson}`;
      isDirty = false;
    }

    updateToolbarUI();
  })();
});
