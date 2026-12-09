// ---- Dashboard JS ----
document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();

  // ---- Mobile sidebar toggle ----
  const sidebar = document.getElementById('dashSidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const menuBtn = document.getElementById('dashMenuBtn');

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      overlay.classList.toggle('active');
    });
  }
  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('active');
    });
  }

  // ---- Sidebar nav active state ----
  document.querySelectorAll('.dash-nav-item').forEach((item) => {
    item.addEventListener('click', function () {
      document.querySelectorAll('.dash-nav-item').forEach(i => i.classList.remove('dash-nav-item--active'));
      this.classList.add('dash-nav-item--active');
      // Close mobile sidebar
      if (window.innerWidth <= 768) {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
      }
    });
  });

  // ---- Animate stat counters ----
  document.querySelectorAll('[data-counter]').forEach((el) => {
    const target = parseInt(el.getAttribute('data-counter'));
    const duration = 1200;
    const start = Date.now();
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';

    function tick() {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * ease);
      el.textContent = prefix + current.toLocaleString('es-PE') + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    // Delay to let the animation class trigger first
    setTimeout(tick, 300);
  });

  // ---- Animate chart bars ----
  document.querySelectorAll('.dash-chart-bar').forEach((bar) => {
    const h = bar.getAttribute('data-height');
    setTimeout(() => {
      bar.style.height = h;
    }, 400);
  });

  // ---- Progress ring animation ----
  document.querySelectorAll('.dash-progress-ring .fill').forEach((circle) => {
    const pct = parseFloat(circle.getAttribute('data-pct'));
    const r = circle.r.baseVal.value;
    const circumference = 2 * Math.PI * r;
    circle.style.strokeDasharray = circumference;
    circle.style.strokeDashoffset = circumference;
    setTimeout(() => {
      circle.style.strokeDashoffset = circumference - (pct / 100) * circumference;
    }, 500);
  });

  // ---- Tab switching ----
  document.querySelectorAll('.dash-tabs').forEach((tabGroup) => {
    tabGroup.querySelectorAll('.dash-tab-btn').forEach((btn) => {
      btn.addEventListener('click', function () {
        tabGroup.querySelectorAll('.dash-tab-btn').forEach(b => b.classList.remove('dash-tab-btn--active'));
        this.classList.add('dash-tab-btn--active');
      });
    });
  });

  // ---- Notifications dropdown (simple toggle) ----
  const notifBtn = document.getElementById('notifBtn');
  const notifPanel = document.getElementById('notifPanel');
  if (notifBtn && notifPanel) {
    notifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notifPanel.classList.toggle('hidden');
    });
    document.addEventListener('click', () => {
      notifPanel.classList.add('hidden');
    });
    notifPanel.addEventListener('click', (e) => e.stopPropagation());
  }

  // ---- Simulated "last updated" timestamp ----
  const tsEl = document.getElementById('lastUpdated');
  if (tsEl) {
    const now = new Date();
    const h = now.getHours().toString().padStart(2, '0');
    const m = now.getMinutes().toString().padStart(2, '0');
    tsEl.textContent = `Hoy, ${h}:${m}`;
  }

  // ---- Log out handler (visual only) ----
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      window.location.href = 'index.html';
    });
  }
});

// ==========================================
// TASADOR IA MODULE
// ==========================================
window.switchView = function(viewName) {
  // Añadidos 'viewRecomendaciones' y 'viewDetalleVehiculo'
  const viewIds = ['viewDashboard','viewTasador','viewConsultar','viewGuardados','viewAlertas','viewResenias','viewPublicar','viewMisPublicaciones', 'viewRecomendaciones', 'viewDetalleVehiculo'];
  const navIds  = ['navDashboard','navTasador','navConsultar','navGuardados','navAlertas','navResenias','navPublicar','navMisPublicaciones', 'navRecomendaciones'];

  // Ocultar todo
  viewIds.forEach(id => { const el = document.getElementById(id); if(el) el.style.display = 'none'; });
  navIds.forEach(id  => { const el = document.getElementById(id); if(el) el.classList.remove('dash-nav-item--active'); });

  // Títulos
  const titles = {
    dashboard: 'Dashboard',
    tasador: 'Tasador IA',
    consultar: 'Consultar Vehículo',
    guardados: 'Favoritos',
    alertas: 'Alertas de Precio',
    resenias: 'Mis Reseñas',
    publicar: 'Publicar Vehículo',
    misPublicaciones: 'Mis Publicaciones',
    recomendaciones: 'Recomendaciones IA',
    detalleVehiculo: 'Ficha Técnica'
  };

  const titleEl = document.querySelector('.dash-topbar-title');
  if (titleEl) titleEl.textContent = titles[viewName] || 'Dashboard';

  const viewMap = {
    dashboard:        { view: 'viewDashboard',        nav: 'navDashboard' },
    tasador:          { view: 'viewTasador',          nav: 'navTasador' },
    consultar:        { view: 'viewConsultar',        nav: 'navConsultar' },
    guardados:        { view: 'viewGuardados',        nav: 'navGuardados' },
    alertas:          { view: 'viewAlertas',          nav: 'navAlertas' },
    resenias:         { view: 'viewResenias',         nav: 'navResenias' },
    publicar:         { view: 'viewPublicar',         nav: 'navPublicar' },
    misPublicaciones: { view: 'viewMisPublicaciones', nav: 'navMisPublicaciones' },
    recomendaciones:  { view: 'viewRecomendaciones',  nav: 'navRecomendaciones' },
    detalleVehiculo:  { view: 'viewDetalleVehiculo',  nav: null } // No tiene botón activo en el nav
  };

  const target = viewMap[viewName];
  if (!target) return;

  const viewEl = document.getElementById(target.view);
  const navEl  = document.getElementById(target.nav);
  if (viewEl) viewEl.style.display = 'block';
  if (navEl)  navEl.classList.add('dash-nav-item--active');

  // Lógica específica al cargar vistas
  if (viewName === 'consultar') renderConsultarGrid();
  if (viewName === 'guardados') renderGuardadosGrid();
  if (viewName === 'recomendaciones') renderRecomendacionesPremium();

  lucide.createIcons();

  // Cerrar menú móvil
  const sidebar = document.getElementById('dashSidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (sidebar && window.innerWidth <= 768) {
    sidebar.classList.remove('open');
    if(overlay) overlay.classList.remove('active');
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Inicializar grids del home
  renderHomeFavoritos();
  renderRecomendaciones();
});

window.calculateAppraisal = function() {
  const plate = document.getElementById('tasPlate').value.trim() || 'Desconocida';
  const year = parseInt(document.getElementById('tasYear').value) || new Date().getFullYear();
  const history = document.getElementById('tasHistory').value;
  const maint = document.getElementById('tasMaint').value;

  const btn = document.getElementById('tasSubmitBtn');
  const btnText = document.getElementById('tasSubmitText');
  const emptyView = document.getElementById('tasEmpty');
  const loadingView = document.getElementById('tasLoading');
  const resultView = document.getElementById('tasResult');

  // Set Loading state
  btn.disabled = true;
  btn.innerHTML = '<i data-lucide="loader-circle" class="size-5 animate-spin"></i><span>Analizando modelos...</span>';
  emptyView.style.display = 'none';
  resultView.style.display = 'none';
  loadingView.style.display = 'flex';
  lucide.createIcons();

  // Simulate AI delay
  setTimeout(() => {
    // Basic appraisal logic based on year, history, and maintenance
    const baseVal = 95000;
    const currentYear = new Date().getFullYear();
    const age = Math.max(0, currentYear - year);
    
    // Depreciation factors
    let depAge = age * 0.08; 
    let depHistory = history === 'taxi' ? 0.25 : (history === 'empresa' ? 0.15 : 0);
    let depMaint = maint === 'nulo' ? 0.20 : (maint === 'parcial' ? 0.08 : 0);
    
    let totalDep = Math.min(0.85, depAge + depHistory + depMaint);
    let finalPrice = Math.round((baseVal * (1 - totalDep)) / 100) * 100;

    // Reliability score
    let score = 100 - (age * 2) - (history === 'taxi' ? 20 : (history === 'empresa' ? 10 : 0)) - (maint === 'nulo' ? 30 : (maint === 'parcial' ? 10 : 0));
    score = Math.max(20, Math.min(99, score)); // bind between 20 and 99
    
    let label = 'Excelente';
    let color = 'var(--accent)';
    if(score < 60) { label = 'Riesgoso'; color = 'var(--destructive)'; }
    else if(score < 80) { label = 'Aceptable'; color = 'var(--warn)'; }

    // Populate Results
    document.getElementById('tasResPlate').textContent = `Vehículo: ${plate.toUpperCase()} · Año ${year}`;
    document.getElementById('tasResPrice').textContent = `S/. ${finalPrice.toLocaleString('es-PE')}`;
    
    const scoreEl = document.getElementById('tasResScore');
    scoreEl.textContent = `${score}%`;
    scoreEl.style.color = color;
    
    const labelEl = document.getElementById('tasResLabel');
    labelEl.textContent = label;
    labelEl.style.backgroundColor = color === 'var(--accent)' ? 'rgba(22, 163, 106, 0.1)' : (color === 'var(--destructive)' ? 'rgba(220, 38, 38, 0.1)' : 'rgba(217, 119, 6, 0.1)');
    labelEl.style.color = color;

    // Set history list dynamically based on history and maintenance inputs
    const historyList = document.getElementById('tasResHistory');
    if(historyList) {
      let hHtml = '';
      if(maint === 'nulo') {
        hHtml += `<li class="flex gap-3 text-sm"><i data-lucide="x-circle" class="size-5 text-destructive shrink-0"></i><span>Alerta: No se encontraron mantenimientos registrados en talleres formales.</span></li>`;
      } else {
        hHtml += `<li class="flex gap-3 text-sm"><i data-lucide="wrench" class="size-5 text-accent shrink-0"></i><span>Último mantenimiento registrado hace 4 meses (Cambio de aceite y filtros).</span></li>`;
      }

      if(history === 'taxi' || history === 'empresa') {
        hHtml += `<li class="flex gap-3 text-sm"><i data-lucide="alert-triangle" class="size-5 text-warn shrink-0"></i><span>Registrado como vehículo de uso comercial (Flota / Taxi) en los últimos 3 años.</span></li>`;
      }

      // Simulate a random accident based on year
      if(age > 5 && Math.random() > 0.5) {
        hHtml += `<li class="flex gap-3 text-sm"><i data-lucide="shield-alert" class="size-5 text-warn shrink-0"></i><span>Siniestro menor reportado en 2021 (Reparación de parachoques delantero).</span></li>`;
      } else {
        hHtml += `<li class="flex gap-3 text-sm"><i data-lucide="check-circle-2" class="size-5 text-accent shrink-0"></i><span>Sin accidentes graves registrados en el sistema policial.</span></li>`;
      }
      historyList.innerHTML = hHtml;
    }

    // Set details list
    const details = document.getElementById('tasResDetails');
    details.innerHTML = `
      <li class="flex gap-3 text-sm">
        <i data-lucide="check-circle-2" class="size-5 ${color === 'var(--destructive)' ? 'text-destructive' : 'text-accent'} shrink-0"></i>
        <span><b>Impacto por uso (${history}):</b> ${history === 'particular' ? 'Conserva valor por desgaste estándar estimado.' : 'Penalización aplicada por desgaste acelerado del motor y chasis.'}</span>
      </li>
      <li class="flex gap-3 text-sm">
        <i data-lucide="${maint === 'completo' ? 'check-circle-2' : 'alert-triangle'}" class="size-5 ${maint === 'completo' ? 'text-accent' : 'text-warn'} shrink-0"></i>
        <span><b>Impacto por Mantenimiento (${maint}):</b> ${maint === 'completo' ? 'Valor protegido gracias a registro oficial comprobable.' : 'Penalización en el precio por riesgo mecánico oculto.'}</span>
      </li>
      <li class="flex gap-3 text-sm">
        <i data-lucide="trending-down" class="size-5 text-muted-foreground shrink-0"></i>
        <span><b>Depreciación por antigüedad:</b> -${Math.round(depAge*100)}% respecto al valor de un modelo 0km equivalente.</span>
      </li>
    `;

    // Show result
    loadingView.style.display = 'none';
    resultView.style.display = 'flex';
    btn.disabled = false;
    btn.innerHTML = '<i data-lucide="calculator" class="size-5"></i><span>Recalcular Tasación</span>';
    lucide.createIcons();
  }, 1800);
};

// ==========================================
// CONSULTAR VEHICULO MODULE
// ==========================================
let MOCK_VEHICLES_DASH = [
  { id: 1, plate: 'ABC-123', name: 'Toyota Corolla XEI', year: 2021, price: 'S/. 68,900', verified: true, history: 'particular', maint: 'completo', img: 'assets/image/sedan-gray.png' },
  { id: 2, plate: 'XYZ-987', name: 'Hyundai Tucson GLS', year: 2022, price: 'S/. 85,200', verified: true, history: 'particular', maint: 'completo', img: 'assets/image/suv-white.png' },
  { id: 3, plate: 'FGH-456', name: 'Kia Rio Hatchback', year: 2015, price: 'S/. 31,000', verified: false, history: 'taxi', maint: 'nulo', img: 'assets/image/hatchback-red.png' },
  { id: 4, plate: 'LMN-321', name: 'Nissan Sentra Advance', year: 2019, price: 'S/. 52,000', verified: true, history: 'empresa', maint: 'parcial', img: 'assets/image/sedan-gray.png' }
];

if (window.EXPANDED_VEHICLE_DB) {
  MOCK_VEHICLES_DASH = Object.values(window.EXPANDED_VEHICLE_DB).map(v => ({
    id: v.id,
    plate: v.plate,
    name: v.title,
    year: v.year,
    price: v.price,
    verified: true,
    history: 'particular',
    maint: 'completo',
    img: v.img
  }));
}

window.SAVED_VEHICLES = new Set();

const MOCK_RECOMMENDATIONS = [
  { id: 101, plate: 'YAR-444', name: 'Toyota Yaris 1.5 CVT', year: 2022, price: 'S/. 56,900', verified: true, history: 'particular', maint: 'completo', img: 'assets/image/sedan-gray.png', match: 95, tag: 'Precio justo ✓' },
  { id: 102, plate: 'VIT-555', name: 'Suzuki Vitara GLX', year: 2021, price: 'S/. 72,500', verified: true, history: 'particular', maint: 'completo', img: 'assets/image/suv-white.png', match: 88, tag: 'Precio justo ✓' },
  { id: 103, plate: 'GOL-666', name: 'Volkswagen Gol Trend', year: 2023, price: 'S/. 48,200', verified: true, history: 'particular', maint: 'completo', img: 'assets/image/hatchback-red.png', match: 82, tag: '2% sobre mercado' }
];

// Combine all mock data so toggleSaveVehicle can find any vehicle
const ALL_VEHICLES = [...MOCK_VEHICLES_DASH, ...MOCK_RECOMMENDATIONS];

window.toggleSaveVehicle = function(id) {
  const isNowSaved = !window.SAVED_VEHICLES.has(id);
  if (isNowSaved) {
    window.SAVED_VEHICLES.add(id);
  } else {
    window.SAVED_VEHICLES.delete(id);
  }
  
  // Update badge and top stat counter
  const badge = document.getElementById('navGuardadosBadge');
  const statCounter = document.getElementById('statFavoritosCounter');
  const size = window.SAVED_VEHICLES.size;

  if (badge) {
    if (size > 0) {
      badge.textContent = size;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }
  if (statCounter) {
    statCounter.textContent = size;
  }

  // Update DOM icons dynamically to prevent focus loss in search box
  document.querySelectorAll(`button[onclick="toggleSaveVehicle(${id})"]`).forEach(btn => {
    btn.title = isNowSaved ? 'Quitar de favoritos' : 'Añadir a favoritos';
    const icon = btn.querySelector('svg') || btn.querySelector('i');
    if(icon) {
      if(isNowSaved) {
        icon.classList.remove('text-muted-foreground', 'hover:text-red-500');
        icon.classList.add('fill-red-500', 'text-red-500');
      } else {
        icon.classList.remove('fill-red-500', 'text-red-500');
        icon.classList.add('text-muted-foreground', 'hover:text-red-500');
      }
    }
  });

  // Re-render guardados sections (safe to re-render)
  renderGuardadosGrid();
  renderHomeFavoritos();
};

window.renderConsultarGrid = function(filterPlate = '') {
  const grid = document.getElementById('consultarGrid');
  if(!grid) return;

  const filtered = MOCK_VEHICLES_DASH.filter(v => v.plate.toLowerCase().includes(filterPlate.toLowerCase()));
  
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full p-8 text-center text-muted-foreground">No se encontraron vehículos con esa placa en la base de datos.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(v => {
    const isSaved = window.SAVED_VEHICLES.has(v.id);
    return `
    <div class="bg-white border border-border rounded-2xl overflow-hidden shadow-sm flex flex-col">
      <div class="h-40 bg-muted/30 relative flex items-center justify-center p-4 group">
        <img src="${v.img}" alt="${v.name}" class="max-h-full object-contain drop-shadow-lg">
        <button onclick="toggleSaveVehicle(${v.id})" class="absolute top-3 left-3 bg-white/90 p-2 rounded-full shadow-md hover:bg-white transition-all transform hover:scale-105 active:scale-95" title="${isSaved ? 'Quitar de guardados' : 'Guardar vehículo'}">
          <i data-lucide="heart" class="size-4 ${isSaved ? 'fill-red-500 text-red-500' : 'text-muted-foreground hover:text-red-500'} transition-colors"></i>
        </button>
        ${v.verified 
          ? '<div class="absolute top-3 right-3 bg-accent text-white px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 shadow-md"><i data-lucide="shield-check" class="size-3"></i> VERIFICADO</div>'
          : '<div class="absolute top-3 right-3 bg-destructive text-white px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 shadow-md"><i data-lucide="shield-alert" class="size-3"></i> NO VERIFICADO</div>'
        }
      </div>
      <div class="p-5 flex-1 flex flex-col">
        <div class="text-xs text-muted-foreground mb-1 font-mono">${v.plate} • Año ${v.year}</div>
        <h4 class="font-bold text-lg mb-2">${v.name}</h4>
        <div class="text-xl font-bold text-primary mb-4">${v.price}</div>
<div class="mt-auto space-y-2">
  <button onclick="mostrarDetalleVehiculo(${v.id})" class="w-full h-10 rounded-xl bg-primary/10 text-primary font-semibold flex items-center justify-center gap-2 hover:bg-primary/20 transition-colors">
    <i data-lucide="file-text" class="size-4"></i>
    Ver Ficha Técnica
  </button>
</div>
      </div>
    </div>
  `}).join('');
  
  lucide.createIcons();
};

window.renderGuardadosGrid = function() {
  const grid = document.getElementById('guardadosGrid');
  const empty = document.getElementById('guardadosEmpty');
  if(!grid || !empty) return;

  const saved = MOCK_VEHICLES_DASH.filter(v => window.SAVED_VEHICLES.has(v.id));

  if (saved.length === 0) {
    grid.style.display = 'none';
    empty.style.display = 'flex';
  } else {
    empty.style.display = 'none';
    grid.style.display = 'grid';
    grid.innerHTML = saved.map(v => {
      return `
      <div class="bg-white border border-border rounded-2xl overflow-hidden shadow-sm flex flex-col">
        <div class="h-40 bg-muted/30 relative flex items-center justify-center p-4">
          <img src="${v.img}" alt="${v.name}" class="max-h-full object-contain drop-shadow-lg">
          <button onclick="toggleSaveVehicle(${v.id})" class="absolute top-3 left-3 bg-white/90 p-2 rounded-full shadow-md hover:bg-white transition-all transform hover:scale-105 active:scale-95" title="Quitar de favoritos">
            <i data-lucide="heart" class="size-4 fill-red-500 text-red-500 transition-colors"></i>
          </button>
          ${v.verified 
            ? '<div class="absolute top-3 right-3 bg-accent text-white px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 shadow-md"><i data-lucide="shield-check" class="size-3"></i> VERIFICADO</div>'
            : '<div class="absolute top-3 right-3 bg-destructive text-white px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 shadow-md"><i data-lucide="shield-alert" class="size-3"></i> NO VERIFICADO</div>'
          }
        </div>
        <div class="p-5 flex-1 flex flex-col">
          <div class="text-xs text-muted-foreground mb-1 font-mono">${v.plate} • Año ${v.year}</div>
          <h4 class="font-bold text-lg mb-2">${v.name}</h4>
          <div class="text-xl font-bold text-primary mb-4">${v.price}</div>
          
          <div class="mt-auto space-y-2">
            <button onclick="tasarAutoDesdeConsulta(${v.id})" class="w-full h-10 rounded-xl bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors">
              <i data-lucide="calculator" class="size-4"></i>
              Tasar IA
            </button>
          </div>
        </div>
      </div>
    `}).join('');
    lucide.createIcons();
  }
};

window.renderHomeFavoritos = function() {
  const section = document.getElementById('homeFavoritosSection');
  const grid = document.getElementById('homeFavoritosGrid');
  const count = document.getElementById('homeFavoritosCount');
  if(!section || !grid || !count) return;

  const saved = ALL_VEHICLES.filter(v => window.SAVED_VEHICLES.has(v.id));

  if (saved.length === 0) {
    section.style.display = 'none';
  } else {
    section.style.display = 'block';
    count.textContent = `${saved.length} vehículos`;
    grid.innerHTML = saved.map(v => {
      return `
      <div class="bg-white border border-border rounded-2xl overflow-hidden shadow-sm flex flex-col">
        <div class="h-40 bg-muted/30 relative flex items-center justify-center p-4">
          <img src="${v.img}" alt="${v.name}" class="max-h-full object-contain drop-shadow-lg">
          <button onclick="toggleSaveVehicle(${v.id})" class="absolute top-3 left-3 bg-white/90 p-2 rounded-full shadow-md hover:bg-white transition-all transform hover:scale-105 active:scale-95" title="Quitar de favoritos">
            <i data-lucide="heart" class="size-4 fill-red-500 text-red-500 transition-colors"></i>
          </button>
          ${v.verified 
            ? '<div class="absolute top-3 right-3 bg-accent text-white px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 shadow-md"><i data-lucide="shield-check" class="size-3"></i> VERIFICADO</div>'
            : '<div class="absolute top-3 right-3 bg-destructive text-white px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 shadow-md"><i data-lucide="shield-alert" class="size-3"></i> NO VERIFICADO</div>'
          }
        </div>
        <div class="p-4 flex-1 flex flex-col">
          <h4 class="font-bold text-base mb-1">${v.name}</h4>
          <div class="text-xs text-muted-foreground mb-3">${v.year} • ${v.plate}</div>
          <div class="text-lg font-bold text-primary mb-3">${v.price}</div>
          <div class="mt-auto">
            <button onclick="tasarAutoDesdeConsulta(${v.id})" class="w-full h-9 rounded-xl bg-primary/10 text-primary font-semibold flex items-center justify-center gap-2 hover:bg-primary/20 transition-colors text-sm">
              <i data-lucide="calculator" class="size-3.5"></i>
              Tasar IA
            </button>
          </div>
        </div>
      </div>
    `}).join('');
    lucide.createIcons();
  }
};

window.renderRecomendaciones = function() {
  const grid = document.getElementById('homeRecomendacionesGrid');
  if(!grid) return;

  grid.innerHTML = MOCK_RECOMMENDATIONS.map(v => {
    const isSaved = window.SAVED_VEHICLES.has(v.id);
    return `
    <div class="dash-rec-card">
      <div class="relative">
        <img src="${v.img}" class="dash-rec-img" alt="${v.name}" />
        <span class="dash-rec-match"><i data-lucide="sparkles" class="size-3"></i> ${v.match}% match</span>
        <button onclick="toggleSaveVehicle(${v.id})" class="absolute top-2 right-2 bg-white/90 p-1.5 rounded-full shadow-md hover:bg-white transition-all transform hover:scale-105 active:scale-95" title="${isSaved ? 'Quitar de favoritos' : 'Añadir a favoritos'}">
          <i data-lucide="heart" class="size-3.5 ${isSaved ? 'fill-red-500 text-red-500' : 'text-muted-foreground hover:text-red-500'} transition-colors"></i>
        </button>
        ${v.verified ? `
        <span class="absolute left-2 top-2 dash-badge dash-badge--green text-[0.625rem] shadow-sm">
          <i data-lucide="shield-check" class="size-2.5"></i> Verificado
        </span>
        ` : ''}
      </div>
      <div class="dash-rec-body">
        <h4 class="font-semibold text-sm text-foreground">${v.name}</h4>
        <p class="text-xs text-muted-foreground mt-0.5">${v.year} • ${v.plate}</p>
        <div class="flex items-center justify-between mt-2">
          <span class="text-base font-bold text-foreground">${v.price}</span>
          <span class="text-xs ${v.tag.includes('justo') ? 'text-accent' : 'text-warn'} font-medium">${v.tag}</span>
        </div>
      </div>
    </div>
  `}).join('');
  lucide.createIcons();
};

window.buscarVehiculoEnConsultar = function() {
  const input = document.getElementById('consultarSearch').value;
  renderConsultarGrid(input);
};

window.buscarVehiculoDesdeTop = function(val) {
  // Switch to Consultar view
  switchView('consultar');
  // Fill the specific search input
  const searchInput = document.getElementById('consultarSearch');
  if(searchInput) {
    searchInput.value = val;
  }
  // Run the grid filter
  renderConsultarGrid(val);
};

window.tasarAutoDesdeConsulta = function(id) {
  const v = ALL_VEHICLES.find(x => x.id === id);
  if(!v) return;

  // Switch view to Tasador
  switchView('tasador');

  // Pre-fill form
  document.getElementById('tasPlate').value = v.plate;
  document.getElementById('tasYear').value = v.year;
  document.getElementById('tasHistory').value = v.history;
  document.getElementById('tasMaint').value = v.maint;

  // Auto trigger appraisal
  setTimeout(() => {
    calculateAppraisal();
  }, 300);
};

// ==========================================
// PUBLICAR VEHICULO MODULE
// ==========================================
window.submitPublicar = function() {
  const btn = document.getElementById('publicarSubmitBtn');
  if (!btn) return;

  // Simulate loading
  btn.disabled = true;
  btn.innerHTML = '<i data-lucide="loader-circle" class="size-5 animate-spin"></i><span>Publicando...</span>';
  lucide.createIcons();

  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = '<i data-lucide="send" class="size-5"></i>Publicar Vehículo';
    lucide.createIcons();

    // Show toast
    const toast = document.getElementById('publicarSuccessToast');
    if (toast) {
      toast.classList.remove('hidden');
      toast.style.display = 'flex';
      setTimeout(() => {
        toast.classList.add('hidden');
        toast.style.display = '';
        switchView('misPublicaciones');
      }, 2800);
    }
  }, 1500);
};
// ==========================================
// NUEVAS FUNCIONES PARA LA EXPOSICIÓN
// ==========================================

window.renderRecomendacionesPremium = function() {
  const grid = document.getElementById('recomendacionesPremiumGrid');
  if(!grid) return;

  grid.innerHTML = MOCK_RECOMMENDATIONS.map(v => {
    const isSaved = window.SAVED_VEHICLES.has(v.id);
    // Usamos etiquetas dinámicas premium
    const tagStyle = v.match >= 90 ? 'bg-accent text-white' : 'bg-primary text-white';
    
    return `
    <div class="dash-rec-card h-full flex flex-col shadow-md border-transparent hover:border-primary/50">
      <div class="relative cursor-pointer" onclick="mostrarDetalleVehiculo(${v.id})">
        <img src="${v.img}" class="dash-rec-img h-48 w-full object-cover p-4" alt="${v.name}" />
        <span class="absolute top-3 left-3 ${tagStyle} px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-md">
          <i data-lucide="${v.match >= 90 ? 'flame' : 'thumbs-up'}" class="size-3"></i> ${v.match}% Coincidencia
        </span>
        <span class="absolute bottom-3 left-3 bg-white/90 text-primary px-3 py-1 rounded-full text-xs font-bold shadow-md">
          ${v.tag}
        </span>
      </div>
      <div class="dash-rec-body flex-1 flex flex-col p-5">
        <h4 class="font-bold text-lg text-foreground mb-1">${v.name}</h4>
        <p class="text-sm text-muted-foreground font-mono">${v.plate} • Año ${v.year}</p>
        <div class="mt-auto pt-4 flex items-center justify-between">
          <span class="text-2xl font-black text-foreground">${v.price}</span>
          <button onclick="toggleSaveVehicle(${v.id})" class="p-2 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors" title="${isSaved ? 'Quitar' : 'Guardar'}">
            <i data-lucide="heart" class="size-5 ${isSaved ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}"></i>
          </button>
        </div>
      </div>
    </div>
  `}).join('');
  
  lucide.createIcons();
};

window.mostrarDetalleVehiculo = function(id) {
  const v = ALL_VEHICLES.find(x => x.id === id);
  if(!v) return;

  switchView('detalleVehiculo');

  // Datos simulados para hacer la ficha más realista
  const simulatedKm = (Math.floor(Math.random() * 50) + 15) + ",000 km";
  const simulatedSpeed = v.name.includes('Toyota') || v.name.includes('Nissan') ? '180 km/h' : '195 km/h';
  const simulatedEngine = v.name.includes('Toyota') ? '1.5L Dual VVT-i' : (v.name.includes('Tucson') ? '1.6L Turbo' : '1.4L MPI');
  const simulatedOwners = v.history === 'particular' ? 'Único dueño' : '2 Dueños (Incluye Empresa)';
  
  // Poblar el DOM
  document.getElementById('detImg').src = v.img;
  document.getElementById('detName').textContent = v.name;
  document.getElementById('detPlacaAno').textContent = `Placa: ${v.plate} • Año: ${v.year}`;
  document.getElementById('detPrice').textContent = v.price;
  
  document.getElementById('detKm').textContent = simulatedKm;
  document.getElementById('detSpeed').textContent = simulatedSpeed;
  document.getElementById('detEngine').textContent = simulatedEngine;
  document.getElementById('detOwners').textContent = simulatedOwners;
  
  const statusEl = document.getElementById('detMaintStatus');
  if(v.maint === 'completo') {
    statusEl.innerHTML = '<i data-lucide="check-circle-2" class="size-4"></i> Transmisión y Motor en estado óptimo (Servicios Oficiales)';
    statusEl.className = 'font-bold text-accent text-sm flex items-center gap-2 mt-1';
  } else {
    statusEl.innerHTML = '<i data-lucide="alert-triangle" class="size-4"></i> Requiere revisión de filtros (Mantenimiento parcial)';
    statusEl.className = 'font-bold text-warn text-sm flex items-center gap-2 mt-1';
  }

  const badgeEl = document.getElementById('detBadge');
  if(v.verified) {
    badgeEl.innerHTML = '<div class="bg-accent text-white px-3 py-1.5 rounded-lg text-sm font-bold flex items-center gap-2 shadow-lg"><i data-lucide="shield-check" class="size-4"></i> VERIFICADO POR CERTIDRIVE</div>';
  } else {
    badgeEl.innerHTML = '<div class="bg-destructive text-white px-3 py-1.5 rounded-lg text-sm font-bold flex items-center gap-2 shadow-lg"><i data-lucide="shield-alert" class="size-4"></i> NO VERIFICADO</div>';
  }

  // Actualizar la acción del botón destacado
  const btnTasacion = document.getElementById('detBtnTasacion');
  btnTasacion.onclick = function() {
    tasarAutoDesdeConsulta(v.id);
  };

  lucide.createIcons();
};