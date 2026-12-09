// ==========================================
// CERTIDRIVE PLATE SEARCH MODULE
// ==========================================

/**
 * MOCK DATA FOR PLATE SEARCH
 * Includes complete vehicle history with all incidents
 */
let PLATE_REGISTRY = {
  'ABC-123': {
    plate: 'ABC-123',
    vehicle: 'Toyota Corolla XEI',
    year: 2021,
    color: 'Blanco Perla',
    engine: '1.8L Gasolina',
    owner: 'Juan Pérez García',
    ownerIdentity: 'Verificado ✓',
    incidents: [
      { date: '2023-05-15', type: 'collision', description: 'Choque trasero menor en semáforo', severity: 'low', repair: 'S/. 2,100' },
      { date: '2022-08-20', type: 'ticket', description: 'Estacionamiento prohibido - Centro de Lima', severity: 'low', amount: 'S/. 150' },
    ],
    incidents_count: 2,
    fines: [
      { date: '2023-11-10', amount: 'S/. 180', concept: 'Revisoría técnica vencida', status: 'Pagada' },
      { date: '2023-03-05', amount: 'S/. 220', concept: 'Infracción de velocidad', status: 'Pagada' },
    ],
    debts: [],
    ownership_history: [
      { owner: 'Juan Pérez García', from: '2021-03-12', to: 'Actualidad', registration: 'Registrado' },
      { owner: 'María Rosa Sánchez', from: '2020-01-08', to: '2021-03-10', registration: 'Antiguo registro' },
    ],
    legal_status: 'Sin alertas policiales',
    inspection_status: 'Vigente - Vence: 2025-12-31',
  },
  'XYZ-987': {
    plate: 'XYZ-987',
    vehicle: 'Kia Rio Hatchback',
    year: 2015,
    color: 'Rojo Carmesí',
    engine: '1.4L Gasolina',
    owner: 'Desconocido',
    ownerIdentity: 'No Verificado ⚠',
    incidents: [
      { date: '2023-09-12', type: 'collision', description: 'Colisión frontal - Pérdida parcial', severity: 'high', repair: 'S/. 18,500' },
      { date: '2022-11-03', type: 'theft_attempt', description: 'Intento fallido de robo de accesorios', severity: 'medium', report: 'Reportado a PNP' },
      { date: '2021-06-18', type: 'collision', description: 'Daño de choque lateral leve', severity: 'low', repair: 'S/. 3,200' },
    ],
    incidents_count: 3,
    fines: [
      { date: '2023-12-01', amount: 'S/. 450', concept: 'Infracción de velocidad excesiva', status: 'Pendiente' },
      { date: '2023-07-22', amount: 'S/. 320', concept: 'Documentación vencida en ruta', status: 'Pagada' },
      { date: '2023-01-15', amount: 'S/. 180', concept: 'Estacionamiento irregular', status: 'Pendiente' },
    ],
    debts: [
      { concept: 'Deuda tributaria (impuesto vehicular)', amount: 'S/. 1,450', year: '2023', status: 'Vencida' },
    ],
    ownership_history: [
      { owner: 'Vendedor Particular', from: '2022-06-20', to: 'Actualidad', registration: 'Registrado' },
      { owner: 'Empresa Flota XYZ', from: '2019-02-14', to: '2022-06-19', registration: 'Antiguo - Uso comercial' },
    ],
    legal_status: '⚠ ALERTA: Deudas pendientes + multas vencidas',
    inspection_status: 'Vencida - Desde: 2023-08-15',
  },
  'HUN-303': {
    plate: 'HUN-303',
    vehicle: 'Hyundai Tucson GLS',
    year: 2022,
    color: 'Blanco Perla',
    engine: '1.6L Turbo',
    owner: 'Carlos Menendez López',
    ownerIdentity: 'Verificado ✓',
    incidents: [],
    incidents_count: 0,
    fines: [],
    debts: [],
    ownership_history: [
      { owner: 'Carlos Menendez López', from: '2022-07-15', to: 'Actualidad', registration: 'Registrado - Único propietario' },
    ],
    legal_status: '✓ Sin alertas, documentación en orden',
    inspection_status: 'Vigente - Vence: 2025-07-14',
  },
  'BMW-101': {
    plate: 'BMW-101',
    vehicle: 'BMW 320i Sedan',
    year: 2017,
    color: 'Gris Metalizado',
    engine: '2.0L Turbo',
    owner: 'Patricia Valdez Romero',
    ownerIdentity: 'Verificado ✓',
    incidents: [
      { date: '2023-02-10', type: 'maintenance_required', description: 'Servicio de mantenimiento programado', severity: 'low', status: 'Completado' },
    ],
    incidents_count: 1,
    fines: [],
    debts: [],
    ownership_history: [
      { owner: 'Patricia Valdez Romero', from: '2020-11-03', to: 'Actualidad', registration: 'Registrado' },
      { owner: 'Importadora Automotriz SA', from: '2017-09-20', to: '2020-11-02', registration: 'Antiguo - Concesionario' },
    ],
    legal_status: '✓ Documentación al día',
    inspection_status: 'Vigente - Vence: 2025-03-15',
  },
  'KIA-808': {
    plate: 'KIA-808',
    vehicle: 'Kia Rio Hatchback',
    year: 2020,
    color: 'Rojo Passion',
    engine: '1.4L Gasolina',
    owner: 'Desconocido',
    ownerIdentity: 'No Verificado ⚠',
    incidents: [
      { date: '2021-05-22', type: 'major_collision', description: 'Colisión grave con pérdida parcial', severity: 'critical', repair: 'S/. 15,800' },
      { date: '2020-12-14', type: 'ticket', description: 'Conducción bajo efectos del alcohol - Retención temporal', severity: 'high', status: 'Resuelto' },
    ],
    incidents_count: 2,
    fines: [
      { date: '2023-10-30', amount: 'S/. 920', concept: 'Infracción grave por conducir sin licencia', status: 'Pendiente' },
    ],
    debts: [
      { concept: 'Multa por conducir bajo influencia', amount: 'S/. 2,500', year: '2020', status: 'Vencida' },
    ],
    ownership_history: [
      { owner: 'Usuario Actual', from: '2023-01-10', to: 'Actualidad', registration: 'Registrado' },
      { owner: 'Arrendataria (Flota)', from: '2021-03-15', to: '2023-01-09', registration: 'Antiguo - Empresa' },
    ],
    legal_status: '🚨 CRÍTICO: Multas graves vencidas + antecedentes de infracción',
    inspection_status: 'Pendiente de revisión',
  },
};

if (window.EXPANDED_VEHICLE_DB) {
  Object.values(window.EXPANDED_VEHICLE_DB).forEach(v => {
    if (!PLATE_REGISTRY[v.plate]) {
      const isWarn = v.reports.some(r => r.color && (r.color.includes('warn') || r.color.includes('destructive')));
      
      PLATE_REGISTRY[v.plate] = {
        plate: v.plate,
        vehicle: v.title,
        year: v.year,
        color: 'Color original',
        engine: v.motor,
        owner: 'Propietario Registrado',
        ownerIdentity: 'Verificado ✓',
        incidents: v.reports.map((r, i) => ({
          date: `2023-0${(i%9)+1}-15`,
          type: 'info',
          description: r.text,
          severity: (r.color && r.color.includes('warn')) ? 'medium' : 'low',
          repair: '-'
        })),
        incidents_count: v.reports.filter(r => r.color && (r.color.includes('warn') || r.color.includes('destructive'))).length,
        fines: [],
        debts: [],
        ownership_history: [
          { owner: 'Propietario Actual', from: `${v.year}-01-01`, to: 'Actualidad', registration: 'Registrado' }
        ],
        legal_status: isWarn ? '⚠ Precaución recomendada' : '✓ Sin alertas, documentación en orden',
        inspection_status: 'Vigente - Vence: 2025-12-31'
      };
    }
  });
}

/**
 * INITIALIZE PLATE SEARCH MODULE
 */
document.addEventListener('DOMContentLoaded', () => {
  initPlateSearch();
});

function initPlateSearch() {
  const searchForm = document.getElementById('plateSearchForm');
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      performPlateSearch();
    });
  }
}

/**
 * PERFORM PLATE SEARCH
 */
window.performPlateSearch = function () {
  const plateInput = document.getElementById('plateSearchInput');
  if (!plateInput) return;

  const plate = plateInput.value.trim().toUpperCase();
  if (!plate) {
    alert('Por favor, ingresa una placa para buscar');
    return;
  }

  const resultsContainer = document.getElementById('plateSearchResults');
  if (!resultsContainer) return;

  // Show loading state
  resultsContainer.innerHTML = `
    <div class="flex flex-col items-center justify-center py-12">
      <i data-lucide="loader-circle" class="size-12 text-primary animate-spin mb-4"></i>
      <p class="text-muted-foreground font-medium">Consultando registros de la placa...</p>
    </div>
  `;
  lucide.createIcons();

  // Simulate API delay
  setTimeout(() => {
    displayPlateResults(plate);
  }, 1200);
};

/**
 * DISPLAY PLATE SEARCH RESULTS
 */
function displayPlateResults(plate) {
  const resultsContainer = document.getElementById('plateSearchResults');
  if (!resultsContainer) return;

  const vehicleData = PLATE_REGISTRY[plate];

  if (!vehicleData) {
    resultsContainer.innerHTML = `
      <div class="text-center py-12">
        <i data-lucide="search-x" class="size-16 text-muted-foreground mx-auto mb-4 opacity-50"></i>
        <h3 class="text-lg font-semibold text-foreground mb-2">Placa no encontrada</h3>
        <p class="text-muted-foreground">No hay registros para la placa <strong>${plate}</strong> en el sistema.</p>
        <p class="text-sm text-muted-foreground mt-3">Verifica que hayas ingresado la placa correctamente (formato: ABC-123).</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  const severityColor = {
    critical: 'bg-destructive/10 border-destructive/30 text-destructive',
    high: 'bg-destructive/10 border-destructive/30 text-destructive',
    medium: 'bg-warn/10 border-warn/30 text-warn',
    low: 'bg-accent/10 border-accent/30 text-accent',
  };

  const incidentsHTML = vehicleData.incidents_count === 0
    ? '<p class="text-center text-accent font-medium py-6">✓ Sin incidentes registrados</p>'
    : vehicleData.incidents.map((inc) => `
      <div class="py-4 px-4 border-b border-border last:border-b-0 ${severityColor[inc.severity] || 'bg-muted/20'}">
        <div class="flex items-start justify-between gap-4">
          <div class="flex-1">
            <p class="text-sm font-semibold text-foreground">${inc.description}</p>
            <p class="text-xs text-muted-foreground mt-1">${inc.date}</p>
          </div>
          ${inc.repair ? `<p class="text-xs font-semibold whitespace-nowrap">${inc.repair}</p>` : ''}
        </div>
      </div>
    `).join('');

  const finesHTML = vehicleData.fines.length === 0
    ? '<p class="text-center text-accent font-medium py-6">✓ Sin multas registradas</p>'
    : vehicleData.fines.map((fine) => `
      <div class="py-4 px-4 border-b border-border last:border-b-0">
        <div class="flex items-center justify-between gap-4">
          <div class="flex-1">
            <p class="text-sm font-semibold text-foreground">${fine.concept}</p>
            <p class="text-xs text-muted-foreground mt-1">${fine.date} · Estado: <strong>${fine.status}</strong></p>
          </div>
          <p class="text-sm font-bold text-destructive whitespace-nowrap">${fine.amount}</p>
        </div>
      </div>
    `).join('');

  const debtsHTML = vehicleData.debts.length === 0
    ? '<p class="text-center text-accent font-medium py-6">✓ Sin deudas activas</p>'
    : vehicleData.debts.map((debt) => `
      <div class="py-4 px-4 border-b border-border bg-destructive/5 last:border-b-0">
        <div class="flex items-center justify-between gap-4">
          <div>
            <p class="text-sm font-semibold text-destructive">${debt.concept}</p>
            <p class="text-xs text-muted-foreground mt-1">Año: ${debt.year} · Estado: <strong>${debt.status}</strong></p>
          </div>
          <p class="text-sm font-bold text-destructive whitespace-nowrap">${debt.amount}</p>
        </div>
      </div>
    `).join('');

  const ownershipHTML = vehicleData.ownership_history.map((own) => `
    <div class="py-3 px-4 border-b border-border last:border-b-0">
      <p class="text-sm font-semibold text-foreground">${own.owner}</p>
      <p class="text-xs text-muted-foreground mt-1">${own.from} → ${own.to}</p>
      <p class="text-xs font-medium text-primary mt-1">${own.registration}</p>
    </div>
  `).join('');

  const statusColor = vehicleData.legal_status.includes('CRÍTICO')
    ? 'bg-destructive/10 border-destructive/30 text-destructive'
    : vehicleData.legal_status.includes('⚠')
    ? 'bg-warn/10 border-warn/30 text-warn'
    : 'bg-accent/10 border-accent/30 text-accent';

  resultsContainer.innerHTML = `
    <!-- Vehicle Header -->
    <div class="rounded-2xl border border-border bg-card p-6 mb-6">
      <div class="flex items-start justify-between gap-4 mb-6">
        <div>
          <p class="text-sm font-medium text-muted-foreground">Registro de Vehículo</p>
          <p class="text-2xl font-bold text-foreground font-mono mt-1">${vehicleData.plate}</p>
          <h2 class="text-xl font-bold text-foreground mt-2">${vehicleData.vehicle}</h2>
          <p class="text-sm text-muted-foreground mt-1">${vehicleData.year} · ${vehicleData.color} · ${vehicleData.engine}</p>
        </div>
        <div class="text-right">
          <p class="text-sm font-medium text-muted-foreground mb-2">${vehicleData.ownerIdentity}</p>
          <p class="text-sm font-semibold text-foreground">${vehicleData.owner}</p>
        </div>
      </div>

      <!-- Status Badge -->
      <div class="rounded-lg border ${statusColor} p-4">
        <p class="text-sm font-medium">${vehicleData.legal_status}</p>
        <p class="text-xs mt-2">Revisión técnica: ${vehicleData.inspection_status}</p>
      </div>
    </div>

    <!-- Incidents -->
    <div class="rounded-2xl border border-border bg-card overflow-hidden mb-6">
      <div class="px-6 py-4 border-b border-border bg-muted/40">
        <h3 class="font-semibold text-foreground flex items-center gap-2">
          <i data-lucide="car-crash" class="size-5 text-destructive"></i>
          Siniestros (${vehicleData.incidents_count})
        </h3>
      </div>
      <div>${incidentsHTML}</div>
    </div>

    <!-- Fines -->
    <div class="rounded-2xl border border-border bg-card overflow-hidden mb-6">
      <div class="px-6 py-4 border-b border-border bg-muted/40">
        <h3 class="font-semibold text-foreground flex items-center gap-2">
          <i data-lucide="alert-circle" class="size-5 text-warn"></i>
          Multas (${vehicleData.fines.length})
        </h3>
      </div>
      <div>${finesHTML}</div>
    </div>

    <!-- Debts -->
    <div class="rounded-2xl border border-border bg-card overflow-hidden mb-6">
      <div class="px-6 py-4 border-b border-border bg-muted/40">
        <h3 class="font-semibold text-foreground flex items-center gap-2">
          <i data-lucide="receipt-text" class="size-5 text-destructive"></i>
          Deudas (${vehicleData.debts.length})
        </h3>
      </div>
      <div>${debtsHTML}</div>
    </div>

    <!-- Ownership History -->
    <div class="rounded-2xl border border-border bg-card overflow-hidden">
      <div class="px-6 py-4 border-b border-border bg-muted/40">
        <h3 class="font-semibold text-foreground flex items-center gap-2">
          <i data-lucide="history" class="size-5 text-primary"></i>
          Historial de Propietarios (${vehicleData.ownership_history.length})
        </h3>
      </div>
      <div>${ownershipHTML}</div>
    </div>
  `;
  lucide.createIcons();
}

// Export for global scope
window.PLATE_REGISTRY = PLATE_REGISTRY;
