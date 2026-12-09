/**
 * CERTIDRIVE - MAIN JAVASCRIPT
 * 
 * Architecture: Vanilla JavaScript
 * This code is cleanly structured into standard modules: Constants, DOM Cache, 
 * Initialization, and Feature Modules (Auth, Vehicles, Calculator).
 * Global functions are exported at the bottom for HTML inline handlers.
 */

// ==========================================
// 1. MOCK DATA & CONSTANTS
// ==========================================
const VEHICLE_DB = {
  1: {
    title: 'Toyota Corolla XEI', 
    img: 'assets/image/sedan-gray.png', 
    year: 2021, 
    km: '58,000 km',
    price: 'S/. 68,900', 
    priceAnalysis: '<span class="text-accent font-medium">Precio Justo ✓</span>',
    trans: 'Automática CVT', 
    motor: '1.8L Gasolina',
    loc: 'Santiago de Surco, Lima',
    badgeHTML: '<div class="size-10 flex items-center justify-center rounded-full bg-accent text-white shadow-md" title="Verificado"><i data-lucide="shield-check" class="size-5"></i></div>',
    reports: [
      { icon: 'check-circle-2', color: 'text-accent', text: 'Sin gravámenes ni órdenes de captura.' },
      { icon: 'check-circle-2', color: 'text-accent', text: 'Mantenimientos registrados al día.' },
      { icon: 'alert-triangle', color: 'text-warn', text: 'Multa menor pagada en 2023.' }
    ]
  },
  2: {
    title: 'Hyundai Tucson GLS', 
    img: 'assets/image/suv-white.png', 
    year: 2022, 
    km: '41,200 km',
    price: 'S/. 85,200', 
    priceAnalysis: '<span class="text-accent font-medium">1% por debajo del mercado</span>',
    trans: 'Automática DCT', 
    motor: '1.6L Turbo',
    loc: 'Miraflores, Lima',
    badgeHTML: '<div class="size-10 flex items-center justify-center rounded-full bg-accent text-white shadow-md" title="Verificado"><i data-lucide="shield-check" class="size-5"></i></div>',
    reports: [
      { icon: 'check-circle-2', color: 'text-accent', text: 'Único dueño verificado.' },
      { icon: 'check-circle-2', color: 'text-accent', text: 'Sin accidentes registrados.' }
    ]
  },
  3: {
    title: 'Kia Rio Hatchback', 
    img: 'assets/image/hatchback-red.png', 
    year: 2020, 
    km: '33,000 km',
    price: 'S/. 31,000', 
    priceAnalysis: '<span class="text-destructive font-medium">Precio anormalmente bajo ⚠</span>',
    trans: 'Manual', 
    motor: '1.4L Gasolina',
    loc: 'Los Olivos, Lima',
    badgeHTML: '<div class="size-10 flex items-center justify-center rounded-full bg-destructive text-white shadow-md" title="Alerta de Fraude"><i data-lucide="shield-alert" class="size-5"></i></div>',
    reports: [
      { icon: 'alert-triangle', color: 'text-destructive', text: 'Siniestro grave reportado en 2021 (Pérdida parcial).' },
      { icon: 'alert-triangle', color: 'text-destructive', text: 'Odómetro posiblemente adulterado (último registro 75k km).' },
      { icon: 'x-circle', color: 'text-destructive', text: 'Deuda tributaria activa (S/. 1,450).' }
    ]
  }
};


// ==========================================
// 2. DOM ELEMENT CACHE & INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  initMenu();
  initSearch();
  initValuationEngine();
  initFooterYear();
  initGlobalEventListeners();
});

function initGlobalEventListeners() {
  // Setup forms to use our JS handlers instead of full page reloads
  const loginForm = document.getElementById('loginForm');
  if (loginForm) loginForm.addEventListener('submit', handleLogin);

  const registerForm = document.getElementById('registerForm');
  if (registerForm) registerForm.addEventListener('submit', handleRegister);

  // Close modals on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const authOverlay = document.getElementById('authOverlay');
      if (authOverlay && authOverlay.classList.contains('active')) closeAuthModal();
      
      const vehicleOverlay = document.getElementById('vehicleOverlay');
      if (vehicleOverlay && vehicleOverlay.classList.contains('active')) closeVehicleModal();
    }
  });
}


// ==========================================
// 3. NAVIGATION MODULE
// ==========================================
function initMenu() {
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuIcon = document.getElementById('menuIcon');
  if (!menuBtn || !mobileMenu || !menuIcon) return;

  let menuOpen = false;

  menuBtn.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('hidden', !menuOpen);
    menuBtn.setAttribute('aria-expanded', String(menuOpen));
    menuIcon.setAttribute('data-lucide', menuOpen ? 'x' : 'menu');
    lucide.createIcons();
  });

  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => {
      menuOpen = false;
      mobileMenu.classList.add('hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuIcon.setAttribute('data-lucide', 'menu');
      lucide.createIcons();
    });
  });
}


// ==========================================
// 4. SEARCH & REPORT MODULE
// ==========================================
function initSearch() {
  const searchForm = document.getElementById('searchForm');
  if (!searchForm) return;

  const plateInput = document.getElementById('plate');
  const reportLoading = document.getElementById('reportLoading');
  const reportWrap = document.getElementById('reportWrap');
  const reportPlate = document.getElementById('reportPlate');
  const previewLabel = document.getElementById('reportPreviewLabel');
  const searchBtn = document.getElementById('searchBtn');
  const searchBtnIcon = document.getElementById('searchBtnIcon');
  const searchBtnText = document.getElementById('searchBtnText');

  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const plateValue = (plateInput.value.trim() || 'ABC-123').toUpperCase();
    
    // Set loading state
    reportWrap.classList.add('hidden');
    reportLoading.classList.remove('hidden');
    reportLoading.classList.add('flex');
    searchBtn.disabled = true;
    searchBtnIcon.setAttribute('data-lucide', 'loader-circle');
    searchBtnIcon.classList.add('animate-spin');
    searchBtnText.textContent = 'Analizando...';
    lucide.createIcons();

    // Simulate API delay
    setTimeout(() => {
      reportPlate.textContent = plateValue;
      previewLabel.classList.add('hidden');
      reportLoading.classList.add('hidden');
      reportLoading.classList.remove('flex');
      reportWrap.classList.remove('hidden');
      
      // Trigger CSS animation
      reportWrap.classList.remove('animate-fade-up');
      void reportWrap.offsetWidth; // Force reflow
      reportWrap.classList.add('animate-fade-up');

      // Reset button
      searchBtn.disabled = false;
      searchBtnIcon.setAttribute('data-lucide', 'sparkles');
      searchBtnIcon.classList.remove('animate-spin');
      searchBtnText.textContent = 'Consultar con IA';
      lucide.createIcons();
    }, 1100);
  });
}


// ==========================================
// 5. VALUATION ENGINE MODULE
// ==========================================
function initValuationEngine() {
  const brandEl = document.getElementById('brand');
  const modelEl = document.getElementById('model');
  const yearEl = document.getElementById('year');
  const kmEl = document.getElementById('km');
  const kmRange = document.getElementById('kmRange');
  const kmLabel = document.getElementById('kmLabel');
  
  if (!brandEl || !modelEl || !yearEl || !kmEl || !kmRange || !kmLabel) return;

  const valTitle = document.getElementById('valTitle');
  const valAvg = document.getElementById('valAvg');
  const valMin = document.getElementById('valMin');
  const valMax = document.getElementById('valMax');
  const valDep = document.getElementById('valDep');

  const formatCurrency = (n) => `S/. ${n.toLocaleString('es-PE', { maximumFractionDigits: 0 })}`;

  const calculateValuation = () => {
    const km = Math.max(0, Number(kmEl.value) || 0);
    const year = Number(yearEl.value);
    const basePrice = 95000;
    
    const age = new Date().getFullYear() - year;
    const depByAge = age * 0.072;
    const depByKm = Math.min(km / 200000, 0.45);
    const totalDepreciation = Math.min(0.85, depByAge + depByKm);
    
    const avgPrice = Math.round((basePrice * (1 - totalDepreciation)) / 100) * 100;
    const minPrice = Math.round((avgPrice * 0.92) / 100) * 100;
    const maxPrice = Math.round((avgPrice * 1.08) / 100) * 100;

    valTitle.textContent = `Precio Justo de Mercado · ${brandEl.value} ${modelEl.value} ${year}`;
    valAvg.textContent = formatCurrency(avgPrice);
    valMin.textContent = `Mín ${formatCurrency(minPrice)}`;
    valMax.textContent = `Máx ${formatCurrency(maxPrice)}`;
    valDep.textContent = `${Math.round(totalDepreciation * 100)}%`;
    kmLabel.textContent = `${km.toLocaleString('es-PE')} km`;
  };

  // Sync inputs
  kmRange.addEventListener('input', () => { 
    kmEl.value = kmRange.value; 
    calculateValuation(); 
  });
  
  kmEl.addEventListener('input', () => {
    const validKm = Math.max(0, Math.min(200000, Number(kmEl.value) || 0));
    kmRange.value = validKm;
    calculateValuation();
  });

  brandEl.addEventListener('input', calculateValuation);
  modelEl.addEventListener('input', calculateValuation);
  yearEl.addEventListener('input', calculateValuation);

  // Initial calculation
  calculateValuation();
}


// ==========================================
// 6. AUTHENTICATION MODULE
// ==========================================
function openAuthModal(tab = 'login') {
  document.getElementById('loginForm')?.reset();
  document.getElementById('registerForm')?.reset();
  goToStep1();
  
  const pswWrap = document.getElementById('passwordStrengthWrap');
  if (pswWrap) pswWrap.style.display = 'none';
  
  const authSuccess = document.getElementById('authSuccess');
  if (authSuccess) authSuccess.style.display = 'none';

  const authOverlay = document.getElementById('authOverlay');
  if (authOverlay) {
    authOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  switchAuthTab(tab);
  setTimeout(() => lucide.createIcons(), 50);
}

function closeAuthModal() {
  const authOverlay = document.getElementById('authOverlay');
  if (authOverlay) {
    authOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function switchAuthTab(tab) {
  const tabLogin = document.getElementById('tabLogin');
  const tabRegister = document.getElementById('tabRegister');
  const tabIndicator = document.getElementById('tabIndicator');
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const authSuccess = document.getElementById('authSuccess');

  if (tab === 'login') {
    tabLogin?.classList.add('auth-tab--active');
    tabRegister?.classList.remove('auth-tab--active');
    tabIndicator?.classList.remove('right');
    if (loginForm) loginForm.style.display = 'flex';
    if (registerForm) registerForm.style.display = 'none';
    if (authSuccess) authSuccess.style.display = 'none';
  } else {
    tabRegister?.classList.add('auth-tab--active');
    tabLogin?.classList.remove('auth-tab--active');
    tabIndicator?.classList.add('right');
    if (loginForm) loginForm.style.display = 'none';
    if (registerForm) registerForm.style.display = 'flex';
    if (authSuccess) authSuccess.style.display = 'none';
    goToStep1();
  }
  
  document.querySelector('.auth-tabs').style.display = 'flex'; // Ensure tabs are visible if returning from success
  setTimeout(() => lucide.createIcons(), 50);
}

function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const icon = btn.querySelector('i');
  
  if (input.type === 'password') {
    input.type = 'text';
    icon.setAttribute('data-lucide', 'eye-off');
  } else {
    input.type = 'password';
    icon.setAttribute('data-lucide', 'eye');
  }
  lucide.createIcons();
}

function updatePasswordStrength(value) {
  const wrap = document.getElementById('passwordStrengthWrap');
  const fill = document.getElementById('strengthFill');
  const label = document.getElementById('strengthLabel');
  if (!wrap || !fill || !label) return;

  if (!value) {
    wrap.style.display = 'none';
    return;
  }
  wrap.style.display = 'flex';

  let score = 0;
  if (value.length >= 8) score++;
  if (value.length >= 12) score++;
  if (/[A-Z]/.test(value)) score++;
  if (/[0-9]/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;

  const levels = [
    { width: '15%', color: '#dc3a2e', text: 'Muy débil' },
    { width: '30%', color: '#dc3a2e', text: 'Débil' },
    { width: '55%', color: '#d99a1e', text: 'Regular' },
    { width: '75%', color: '#d99a1e', text: 'Buena' },
    { width: '90%', color: '#16a36a', text: 'Fuerte' },
    { width: '100%', color: '#16a36a', text: 'Muy fuerte' },
  ];

  const level = levels[Math.min(score, levels.length - 1)];
  fill.style.width = level.width;
  fill.style.background = level.color;
  label.textContent = level.text;
  label.style.color = level.color;
}

function selectRole(radio) {
  document.querySelectorAll('.auth-role-card').forEach(card => card.classList.remove('auth-role-card--selected'));
  const parent = radio.closest('.auth-role-card');
  if (parent) parent.classList.add('auth-role-card--selected');
}

function goToStep1() {
  document.getElementById('registerStep1').style.display = 'block';
  document.getElementById('registerStep2').style.display = 'none';

  const step1 = document.getElementById('step1dot');
  const step2 = document.getElementById('step2dot');
  if (step1) {
    step1.classList.add('auth-step-dot--active');
    step1.classList.remove('auth-step-dot--done');
  }
  if (step2) step2.classList.remove('auth-step-dot--active');
  
  const progress = document.getElementById('stepProgress');
  if (progress) progress.style.width = '0%';
  
  lucide.createIcons();
}

function goToStep2() {
  const name = document.getElementById('regName');
  const email = document.getElementById('regEmail');
  const pass = document.getElementById('regPassword');

  if (name && !name.reportValidity()) return;
  if (email && !email.reportValidity()) return;
  if (pass && !pass.reportValidity()) return;

  document.getElementById('registerStep1').style.display = 'none';
  document.getElementById('registerStep2').style.display = 'block';

  const step1 = document.getElementById('step1dot');
  const step2 = document.getElementById('step2dot');
  if (step1) {
    step1.classList.remove('auth-step-dot--active');
    step1.classList.add('auth-step-dot--done');
  }
  if (step2) step2.classList.add('auth-step-dot--active');
  
  const progress = document.getElementById('stepProgress');
  if (progress) progress.style.width = '100%';
  
  lucide.createIcons();
}

function showAuthSuccess(title, message) {
  const authTabs = document.querySelector('.auth-tabs');
  if (authTabs) authTabs.style.display = 'none';
  
  document.getElementById('loginForm').style.display = 'none';
  document.getElementById('registerForm').style.display = 'none';
  
  const authSuccess = document.getElementById('authSuccess');
  if (authSuccess) authSuccess.style.display = 'block';
  
  document.getElementById('successTitle').textContent = title;
  document.getElementById('successMessage').textContent = message;
  
  lucide.createIcons();
  
  // Wait 1.5 seconds so the user can read the success message, then redirect
  setTimeout(() => {
    window.location.href = 'dashboard.html';
  }, 1500);
}

function handleLogin(e) {
  e.preventDefault();
  const btn = document.getElementById('loginSubmitBtn');

  btn.disabled = true;
  btn.innerHTML = '<i data-lucide="loader-circle" class="size-5 animate-spin"></i> Verificando credenciales...';
  lucide.createIcons();

  // Verification phase
  setTimeout(() => {
    showAuthSuccess('¡Acceso exitoso!', 'Tu sesión se ha iniciado correctamente. Redirigiendo al dashboard...');
  }, 5000);
}

function handleRegister(e) {
  e.preventDefault();
  const btn = document.getElementById('registerSubmitBtn');

  btn.disabled = true;
  btn.innerHTML = '<i data-lucide="loader-circle" class="size-5 animate-spin"></i> Verificando DNI en RENIEC...';
  lucide.createIcons();

  // Multi-step verification phase
  setTimeout(() => {
    btn.innerHTML = '<i data-lucide="loader-circle" class="size-5 animate-spin"></i> Creando cuenta segura...';
    lucide.createIcons();
  }, 2500);

  setTimeout(() => {
    showAuthSuccess('¡Cuenta creada exitosamente!', 'Tu identidad ha sido verificada. Redirigiendo al dashboard...');
  }, 5000);
}

function handleSocialLogin(event) {
  const btn = event.currentTarget;
  const originalHTML = btn.innerHTML;
  
  // Use pure string concatenation to avoid template literal issues in older parsers/minifiers
  btn.innerHTML = '<i data-lucide="loader-circle" class="size-5 animate-spin"></i> Conectando...';
  btn.style.pointerEvents = 'none';
  lucide.createIcons();

  setTimeout(() => {
    showAuthSuccess('¡Acceso exitoso!', 'Tu cuenta social ha sido vinculada. Redirigiendo al dashboard...');
  }, 5000);
}


// ==========================================
// 7. VEHICLE MODAL MODULE
// ==========================================
function openVehicleModal(id) {
  const data = VEHICLE_DB[id];
  if (!data) return;

  const overlay = document.getElementById('vehicleOverlay');
  if (!overlay) return;

  document.getElementById('vmImg').src = data.img;
  document.getElementById('vmBadges').innerHTML = data.badgeHTML;
  document.getElementById('vmTitle').textContent = data.title;
  document.getElementById('vmMeta').textContent = `${data.year} · ${data.km}`;
  document.getElementById('vmPrice').textContent = data.price;
  document.getElementById('vmPriceAnalysis').innerHTML = data.priceAnalysis;
  document.getElementById('vmKm').textContent = data.km;
  document.getElementById('vmTrans').textContent = data.trans;
  document.getElementById('vmMotor').textContent = data.motor;
  document.getElementById('vmLoc').textContent = data.loc;

  const reportList = document.getElementById('vmReportList');
  if (reportList) {
    // Generate HTML string for reports
    reportList.innerHTML = data.reports.map(r => `
      <div class="flex items-start gap-3">
        <i data-lucide="${r.icon}" class="size-5 ${r.color} mt-0.5 shrink-0"></i>
        <span class="text-sm text-foreground leading-relaxed">${r.text}</span>
      </div>
    `).join('');
  }

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  setTimeout(() => lucide.createIcons(), 50);
}

function closeVehicleModal() {
  const overlay = document.getElementById('vehicleOverlay');
  if (overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Helper for Footer Year
function initFooterYear() {
  const el = document.getElementById('footerYear');
  if (el) {
    el.innerHTML = `© ${new Date().getFullYear()} CertiDrive. Demo académica. Datos simulados con fines demostrativos.`;
  }
}


// ==========================================
// 8. GLOBAL EXPORTS
// ==========================================
// We attach these directly to the window object so that inline HTML handlers (e.g. onclick="...")
// can access them reliably regardless of how the script is bundled or loaded.
window.openAuthModal = openAuthModal;
window.closeAuthModal = closeAuthModal;
window.switchAuthTab = switchAuthTab;
window.togglePasswordVisibility = togglePasswordVisibility;
window.updatePasswordStrength = updatePasswordStrength;
window.selectRole = selectRole;
window.goToStep1 = goToStep1;
window.goToStep2 = goToStep2;
window.handleSocialLogin = handleSocialLogin;
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;
window.openVehicleModal = openVehicleModal;
window.closeVehicleModal = closeVehicleModal;
