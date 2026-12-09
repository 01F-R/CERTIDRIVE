// ==========================================
// CERTIDRIVE ADMIN PANEL - JAVASCRIPT
// ==========================================

/**
 * MOCK DATA FOR ADMIN PANEL
 */
const ADMIN_DATA = {
  metrics: {
    totalUsers: 1247,
    totalVehicles: 3892,
    totalIncidents: 156,
    fraudDetected: 12,
    totalRevenue: 48500,
  },
  activityLog: [
    { id: 1, user: 'Juan Pérez', action: 'Consulta de placa ABC-123', time: 'Hace 2 min', type: 'search' },
    { id: 2, user: 'María López', action: 'Publicó vehículo Toyota Corolla', time: 'Hace 5 min', type: 'publish' },
    { id: 3, user: 'Sistema', action: 'Fraude detectado en placa XYZ-987', time: 'Hace 12 min', type: 'fraud' },
    { id: 4, user: 'Carlos Ramírez', action: 'Registró nueva cuenta', time: 'Hace 18 min', type: 'register' },
    { id: 5, user: 'Ana García', action: 'Realizó búsqueda de modelo Tucson', time: 'Hace 25 min', type: 'search' },
    { id: 6, user: 'Sistema', action: 'Alerta: Precio anormalmente bajo detectado', time: 'Hace 35 min', type: 'alert' },
    { id: 7, user: 'Roberto Silva', action: 'Dejó reseña positiva (5★)', time: 'Hace 42 min', type: 'review' },
    { id: 8, user: 'Sistema', action: 'Validación de DNI completada', time: 'Hace 1 h', type: 'verification' },
  ],
  suspiciousPublications: [
    {
      id: 1,
      plate: 'XYZ-987',
      title: 'Kia Rio Hatchback',
      price: 'S/. 31,000',
      reason: 'Precio 45% por debajo del mercado',
      severity: 'high',
      user: 'Usuario No Verificado',
      status: 'pending',
    },
    {
      id: 2,
      plate: 'QWE-654',
      title: 'Nissan Sentra',
      price: 'S/. 22,500',
      reason: 'Múltiples relistados en corto tiempo',
      severity: 'medium',
      user: 'Vendedor IP Repetida',
      status: 'under_review',
    },
    {
      id: 3,
      plate: 'ASD-321',
      title: 'Chevrolet Spark',
      price: 'S/. 18,000',
      reason: 'Fotos sospechosas + descripción genérica',
      severity: 'high',
      user: 'Cuenta Nueva',
      status: 'pending',
    },
  ],
  userStats: {
    totalBuyers: 821,
    totalSellers: 426,
    verifiedIdentity: 1205,
    pendingVerification: 42,
    trustedSellers: 89,
  },
};

/**
 * INITIALIZE ADMIN PANEL
 */
document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  initAdminPanel();
  loadMetrics();
  loadActivityLog();
  loadSuspiciousPublications();
});

function initAdminPanel() {
  // Add click handlers for admin features
  const moderateButtons = document.querySelectorAll('.admin-moderate-btn');
  moderateButtons.forEach((btn) => {
    btn.addEventListener('click', function () {
      const id = this.getAttribute('data-id');
      const action = this.getAttribute('data-action');
      handleModerationAction(id, action);
    });
  });

  const dismissAlertButtons = document.querySelectorAll('.admin-dismiss-alert');
  dismissAlertButtons.forEach((btn) => {
    btn.addEventListener('click', function () {
      const alertEl = this.closest('.admin-alert-item');
      if (alertEl) alertEl.remove();
    });
  });
}

/**
 * LOAD METRICS
 */
function loadMetrics() {
  const metricsEl = document.getElementById('adminMetricsContainer');
  if (!metricsEl) return;

  const { metrics } = ADMIN_DATA;
  metricsEl.innerHTML = `
    <!-- Métrica 1 -->
    <div class="admin-metric-card dash-animate dash-animate-delay-1">
      <div class="flex items-start justify-between">
        <div class="flex-1">
          <p class="text-sm font-medium text-muted-foreground">Total de Usuarios</p>
          <p class="mt-2 text-3xl font-bold text-foreground">${metrics.totalUsers.toLocaleString('es-PE')}</p>
          <span class="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-accent">
            <i data-lucide="trending-up" class="size-3.5"></i> +12% este mes
          </span>
        </div>
        <div class="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
          <i data-lucide="users" class="size-6"></i>
        </div>
      </div>
    </div>

    <!-- Métrica 2 -->
    <div class="admin-metric-card dash-animate dash-animate-delay-2">
      <div class="flex items-start justify-between">
        <div class="flex-1">
          <p class="text-sm font-medium text-muted-foreground">Vehículos Registrados</p>
          <p class="mt-2 text-3xl font-bold text-foreground">${metrics.totalVehicles.toLocaleString('es-PE')}</p>
          <span class="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-accent">
            <i data-lucide="trending-up" class="size-3.5"></i> +5% esta semana
          </span>
        </div>
        <div class="flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 text-accent">
          <i data-lucide="car-front" class="size-6"></i>
        </div>
      </div>
    </div>

    <!-- Métrica 3 -->
    <div class="admin-metric-card dash-animate dash-animate-delay-3">
      <div class="flex items-start justify-between">
        <div class="flex-1">
          <p class="text-sm font-medium text-muted-foreground">Fraudes Detectados</p>
          <p class="mt-2 text-3xl font-bold text-foreground">${metrics.fraudDetected}</p>
          <span class="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-warn">
            <i data-lucide="alert-triangle" class="size-3.5"></i> 3 hoy
          </span>
        </div>
        <div class="flex items-center justify-center w-12 h-12 rounded-xl bg-destructive/10 text-destructive">
          <i data-lucide="shield-alert" class="size-6"></i>
        </div>
      </div>
    </div>

    <!-- Métrica 4 -->
    <div class="admin-metric-card dash-animate dash-animate-delay-4">
      <div class="flex items-start justify-between">
        <div class="flex-1">
          <p class="text-sm font-medium text-muted-foreground">Ingresos Totales</p>
          <p class="mt-2 text-3xl font-bold text-foreground">S/. ${metrics.totalRevenue.toLocaleString('es-PE')}</p>
          <span class="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-accent">
            <i data-lucide="trending-up" class="size-3.5"></i> +8.2% MoM
          </span>
        </div>
        <div class="flex items-center justify-center w-12 h-12 rounded-xl bg-warn/10 text-warn">
          <i data-lucide="dollar-sign" class="size-6"></i>
        </div>
      </div>
    </div>
  `;
  lucide.createIcons();
}

/**
 * LOAD ACTIVITY LOG
 */
function loadActivityLog() {
  const logEl = document.getElementById('adminActivityLog');
  if (!logEl) return;

  const { activityLog } = ADMIN_DATA;
  logEl.innerHTML = activityLog.map((log) => {
    const typeIcon = {
      search: 'search',
      publish: 'plus-circle',
      fraud: 'shield-alert',
      register: 'user-check',
      alert: 'alert-triangle',
      review: 'star',
      verification: 'shield-check',
    }[log.type] || 'info';

    const typeColor = {
      search: 'text-muted-foreground',
      publish: 'text-accent',
      fraud: 'text-destructive',
      register: 'text-primary',
      alert: 'text-warn',
      review: 'text-warn',
      verification: 'text-accent',
    }[log.type] || 'text-muted-foreground';

    return `
      <div class="admin-log-item">
        <div class="flex items-center gap-3 pb-3 border-b border-border last:border-b-0">
          <div class="flex items-center justify-center w-9 h-9 rounded-lg bg-muted/40">
            <i data-lucide="${typeIcon}" class="size-4 ${typeColor}"></i>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-foreground truncate">${log.user}</p>
            <p class="text-xs text-muted-foreground mt-0.5">${log.action}</p>
          </div>
          <p class="text-xs font-medium text-muted-foreground whitespace-nowrap">${log.time}</p>
        </div>
      </div>
    `;
  }).join('');
  lucide.createIcons();
}

/**
 * LOAD SUSPICIOUS PUBLICATIONS
 */
function loadSuspiciousPublications() {
  const pubsEl = document.getElementById('adminSuspiciousPublications');
  if (!pubsEl) return;

  const { suspiciousPublications } = ADMIN_DATA;
  pubsEl.innerHTML = suspiciousPublications.map((pub) => {
    const severityBadge = {
      high: '<span class="dash-badge dash-badge--red"><i data-lucide="alert-circle" class="size-3"></i> Crítico</span>',
      medium: '<span class="dash-badge dash-badge--yellow"><i data-lucide="alert-triangle" class="size-3"></i> Moderado</span>',
    }[pub.severity] || '';

    const statusBadge = {
      pending: '<span class="dash-badge dash-badge--blue"><i data-lucide="clock" class="size-3"></i> Pendiente</span>',
      under_review: '<span class="dash-badge dash-badge--yellow"><i data-lucide="eye" class="size-3"></i> En revisión</span>',
    }[pub.status] || '';

    return `
      <div class="admin-alert-item bg-white border border-border rounded-lg p-4 mb-3">
        <div class="flex items-start justify-between gap-4">
          <div class="flex-1">
            <div class="flex items-center gap-2 mb-2">
              <span class="font-mono text-sm font-semibold text-foreground">${pub.plate}</span>
              ${severityBadge}
            </div>
            <h4 class="font-medium text-foreground">${pub.title}</h4>
            <p class="text-sm text-muted-foreground mt-1">${pub.price} · ${pub.user}</p>
            <p class="text-xs text-destructive font-medium mt-2">⚠ ${pub.reason}</p>
          </div>
          <div class="flex items-center gap-2 flex-shrink-0">
            <button data-id="${pub.id}" data-action="approve" class="admin-moderate-btn px-2.5 py-1 rounded-lg bg-accent/10 text-accent text-xs font-semibold hover:bg-accent/20 transition-colors">
              <i data-lucide="check" class="size-3 inline mr-1"></i>Aprobar
            </button>
            <button data-id="${pub.id}" data-action="reject" class="admin-moderate-btn px-2.5 py-1 rounded-lg bg-destructive/10 text-destructive text-xs font-semibold hover:bg-destructive/20 transition-colors">
              <i data-lucide="x" class="size-3 inline mr-1"></i>Rechazar
            </button>
            <button class="admin-dismiss-alert px-2.5 py-1 rounded-lg bg-muted text-muted-foreground text-xs font-semibold hover:bg-muted/70 transition-colors">
              <i data-lucide="x" class="size-3"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
  lucide.createIcons();
}

/**
 * HANDLE MODERATION ACTION
 */
function handleModerationAction(id, action) {
  const message = action === 'approve' ? 'Publicación aprobada ✓' : 'Publicación rechazada ✗';
  alert(`[Admin] ${message}\nID: ${id}`);
}

// Export for global scope
window.handleModerationAction = handleModerationAction;
