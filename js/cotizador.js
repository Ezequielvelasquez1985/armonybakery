/* ═══════════════════════════════════════════════════════════════
   ARMONY BAKERY — cotizador.js
   Cotizador de pasteles personalizado
   Precios: M_DATA extraído del sitio existente
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ── TABLA DE PRECIOS (datos reales del sitio) ──────────────────── */
const M_DATA = {
  'Vainilla': {
    'Dulce de leche':    { 'Crema de chantillí': {s1:25,s2:35,s3:45,s4:40,s5:50,s6:65,s7:40} },
    'Crema pastelera':   { 'Crema de chantillí': {s1:25,s2:35,s3:45,s4:40,s5:50,s6:65} },
    'Chocolate':         { 'Crema de chantillí': {s1:28,s2:39,s3:50,s4:45,s5:68,s6:83} },
    'Crema de avellana': { 'Crema de chantillí': {s1:28,s2:39,s3:50,s4:45,s5:55,s6:65} },
  },
  'Chocolate': {
    'Dulce de leche': { 'Crema de chantillí': {s1:28,s2:38,s3:48,s4:45,s5:60,s6:75} },
    'Chocolate':      { 'Crema de chantillí': {s1:29,s2:39,s3:49,s4:46,s5:61,s6:76,s7:42} },
  },
  'Marmoleado': {
    'Dulce de leche':    { 'Crema de chantillí': {s1:25,s2:35,s3:45,s4:40,s5:50,s6:65} },
    'Crema de avellana': { 'Crema de chantillí': {s1:27,s2:37,s3:47,s4:45,s5:60,s6:75} },
  },
  'Zanahoria': {
    'Frosting de queso': {
      'Crema de chantillí': {s1:28,s2:40,s3:52,s4:50,s5:70,s6:90},
      'Frosting de queso':  {s1:28,s2:40,s3:52,s4:50,s5:70,s6:90},
    },
    'Dulce de leche':    { 'Crema de chantillí': {s1:28,s2:38,s3:47,s4:49,s5:65,s6:85} },
    'Crema de avellana': { 'Crema de chantillí': {s1:28,s2:38,s3:47,s4:49,s5:65,s6:85} },
  },
  'Limón': {
    'Frosting de queso': { 'Crema de chantillí': {s1:30,s2:40,s3:50,s4:48,s5:62,s6:78} },
  },
  'Limón con blueberries': {
    'Frosting de queso + Salsa de blueberries': {
      'Crema de chantillí': {s1:32,s2:42,s3:52,s4:50,s5:64,s6:80},
      'Frosting de queso':  {s1:32,s2:42,s3:52,s4:50,s5:64,s6:80},
    },
  },
  'Naranja': {
    'Frosting de queso': { 'Crema de chantillí': {s1:28,s2:38,s3:48,s4:45,s5:60,s6:75} },
  },
  'Red Velvet': {
    'Frosting de queso': {
      'Crema de chantillí': {s1:28,s2:38,s3:48,s4:45,s5:60,s6:75,s7:42},
      'Frosting de queso':  {s1:30,s2:36,s3:45,s4:50,s5:65,s6:80},
    },
  },
  'Vainilla - Dos Pisos':   { 'Dulce de leche': { 'Crema de chantillí': {dp1:60, dp2:90} } },
  'Marmoleado - Dos Pisos': { 'Dulce de leche': { 'Crema de chantillí': {dp1:60, dp2:90} } },
  'Zanahoria - Dos Pisos':  { 'Dulce de leche': { 'Crema de chantillí': {dp1:65, dp2:115} } },
  'Chocolate - Dos Pisos':  { 'Chocolate':      { 'Crema de chantillí': {dp1:80, dp2:105} } },
};

const M_TAM = {
  s1:  { label: '6"×3"',                    porciones: '6 a 8 porciones' },
  s2:  { label: '8"×3"',                    porciones: '10 a 12 porciones' },
  s3:  { label: '10"×3"',                   porciones: '14 a 16 porciones' },
  s4:  { label: '6"×6"',                    porciones: '18 a 20 porciones' },
  s5:  { label: '8"×5"',                    porciones: '30 a 35 porciones' },
  s6:  { label: '10"×5"',                   porciones: '50 a 55 porciones' },
  s7:  { label: '1/4 de plancha',           porciones: '21 a 24 porciones' },
  dp1: { label: '4"×5" + 6"×5" (Dos Pisos)',porciones: '22 a 25 porciones' },
  dp2: { label: '6"×3" + 8"×5" (Dos Pisos)',porciones: '70 a 75 porciones' },
};

const WA_NUMBER = '50760602689';

/* ── ESTADO DEL COTIZADOR ────────────────────────────────────────── */
const state = {
  step: 1,
  bizcocho: null,
  relleno: null,
  cobertura: null,
  tamano: null,
  precio: null,
};

/* ── INIT ─────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('cotizador-modal');
  if (!modal) return;
  initCotizador();
});

function initCotizador() {
  // Botones que abren el cotizador
  document.querySelectorAll('[data-open-cotizador]').forEach(btn => {
    btn.addEventListener('click', () => openCotizador());
  });

  // Cerrar modal
  const overlay = document.getElementById('cotizador-overlay');
  const closeBtn = document.getElementById('cotizador-close');
  if (overlay) overlay.addEventListener('click', e => { if (e.target === overlay) closeCotizador(); });
  if (closeBtn) closeBtn.addEventListener('click', closeCotizador);

  // Tecla Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeCotizador();
  });

  // Botones Anterior / Siguiente
  const btnPrev = document.getElementById('cot-prev');
  const btnNext = document.getElementById('cot-next');
  if (btnPrev) btnPrev.addEventListener('click', () => changeStep(-1));
  if (btnNext) btnNext.addEventListener('click', () => changeStep(+1));

  // WhatsApp
  const waBtn = document.getElementById('cot-whatsapp');
  if (waBtn) waBtn.addEventListener('click', sendWhatsApp);

  // Renderizar paso 1
  renderStep(1);
}

/* ── ABRIR / CERRAR ─────────────────────────────────────────────── */
function openCotizador() {
  const overlay = document.getElementById('cotizador-overlay');
  if (!overlay) return;
  resetState();
  renderStep(1);
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (window.AB_analytics) window.AB_analytics.event('cotizador_open');
}

function closeCotizador() {
  const overlay = document.getElementById('cotizador-overlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function resetState() {
  state.step = 1;
  state.bizcocho = null;
  state.relleno = null;
  state.cobertura = null;
  state.tamano = null;
  state.precio = null;
}

/* ── NAVEGACIÓN ENTRE PASOS ─────────────────────────────────────── */
function changeStep(dir) {
  const next = state.step + dir;
  if (next < 1 || next > 5) return;
  if (dir > 0 && !isStepComplete(state.step)) return;
  state.step = next;
  renderStep(state.step);
}

function isStepComplete(step) {
  switch (step) {
    case 1: return !!state.bizcocho;
    case 2: return !!state.relleno;
    case 3: return !!state.cobertura;
    case 4: return !!state.tamano;
    default: return true;
  }
}

/* ── RENDER DEL PASO ACTIVO ─────────────────────────────────────── */
function renderStep(step) {
  updateProgress(step);
  updateNav(step);

  const body = document.getElementById('cot-body');
  if (!body) return;

  switch (step) {
    case 1: renderBizcocho(body); break;
    case 2: renderRelleno(body);  break;
    case 3: renderCobertura(body); break;
    case 4: renderTamano(body);    break;
    case 5: renderResumen(body);   break;
  }
}

function updateProgress(step) {
  const indicators = document.querySelectorAll('.cot-step-indicator');
  indicators.forEach((el, i) => {
    el.classList.toggle('active',    i + 1 === step);
    el.classList.toggle('complete',  i + 1 < step);
    el.classList.toggle('pending',   i + 1 > step);
  });

  const label = document.getElementById('cot-step-label');
  const labels = ['Bizcocho', 'Relleno', 'Cobertura', 'Tamaño', 'Resumen'];
  if (label) label.textContent = `Paso ${step} de 5 — ${labels[step - 1]}`;
}

function updateNav(step) {
  const btnPrev = document.getElementById('cot-prev');
  const btnNext = document.getElementById('cot-next');
  const waBtn   = document.getElementById('cot-whatsapp');
  if (btnPrev) btnPrev.disabled = step === 1;
  if (btnNext) {
    btnNext.style.display = step === 5 ? 'none' : '';
    btnNext.disabled = !isStepComplete(step);
  }
  if (waBtn) waBtn.style.display = step === 5 ? '' : 'none';
}

/* ── PASO 1: BIZCOCHO ────────────────────────────────────────────── */
function renderBizcocho(body) {
  const options = Object.keys(M_DATA);
  body.innerHTML = `
    <h3 class="cot-step-title">¿Qué sabor de bizcocho deseas?</h3>
    <div class="cot-options">
      ${options.map(b => `
        <button class="cot-option ${state.bizcocho === b ? 'selected' : ''}"
                data-value="${b}" aria-pressed="${state.bizcocho === b}">
          ${b}
        </button>
      `).join('')}
    </div>`;

  body.querySelectorAll('.cot-option').forEach(btn => {
    btn.addEventListener('click', () => {
      state.bizcocho = btn.dataset.value;
      state.relleno = null;
      state.cobertura = null;
      state.tamano = null;
      renderBizcocho(body);
      updateNav(state.step);
    });
  });
}

/* ── PASO 2: RELLENO ─────────────────────────────────────────────── */
function renderRelleno(body) {
  if (!state.bizcocho) { body.innerHTML = '<p class="cot-empty">Selecciona un bizcocho primero.</p>'; return; }
  const options = Object.keys(M_DATA[state.bizcocho] || {});
  body.innerHTML = `
    <h3 class="cot-step-title">¿Con qué relleno?</h3>
    <p class="cot-subtitle">Bizcocho: <strong>${state.bizcocho}</strong></p>
    <div class="cot-options">
      ${options.map(r => `
        <button class="cot-option ${state.relleno === r ? 'selected' : ''}"
                data-value="${r}" aria-pressed="${state.relleno === r}">
          ${r}
        </button>
      `).join('')}
    </div>`;

  body.querySelectorAll('.cot-option').forEach(btn => {
    btn.addEventListener('click', () => {
      state.relleno = btn.dataset.value;
      state.cobertura = null;
      state.tamano = null;
      renderRelleno(body);
      updateNav(state.step);
    });
  });
}

/* ── PASO 3: COBERTURA ───────────────────────────────────────────── */
function renderCobertura(body) {
  if (!state.relleno) { body.innerHTML = '<p class="cot-empty">Selecciona un relleno primero.</p>'; return; }
  const options = Object.keys(M_DATA[state.bizcocho]?.[state.relleno] || {});
  body.innerHTML = `
    <h3 class="cot-step-title">¿Qué cobertura prefieres?</h3>
    <p class="cot-subtitle">Bizcocho: <strong>${state.bizcocho}</strong> · Relleno: <strong>${state.relleno}</strong></p>
    <div class="cot-options">
      ${options.map(c => `
        <button class="cot-option ${state.cobertura === c ? 'selected' : ''}"
                data-value="${c}" aria-pressed="${state.cobertura === c}">
          ${c}
        </button>
      `).join('')}
    </div>`;

  body.querySelectorAll('.cot-option').forEach(btn => {
    btn.addEventListener('click', () => {
      state.cobertura = btn.dataset.value;
      state.tamano = null;
      renderCobertura(body);
      updateNav(state.step);
    });
  });
}

/* ── PASO 4: TAMAÑO ──────────────────────────────────────────────── */
function renderTamano(body) {
  if (!state.cobertura) { body.innerHTML = '<p class="cot-empty">Selecciona una cobertura primero.</p>'; return; }
  const prices = M_DATA[state.bizcocho]?.[state.relleno]?.[state.cobertura] || {};
  const options = Object.entries(prices);

  if (!options.length) {
    body.innerHTML = '<p class="cot-empty">Combinación no disponible. Vuelve y cambia tus opciones.</p>';
    return;
  }

  body.innerHTML = `
    <h3 class="cot-step-title">¿De qué tamaño?</h3>
    <p class="cot-subtitle">Bizcocho: <strong>${state.bizcocho}</strong> · Relleno: <strong>${state.relleno}</strong> · Cobertura: <strong>${state.cobertura}</strong></p>
    <div class="cot-options cot-options--size">
      ${options.map(([key, price]) => {
        const tam = M_TAM[key] || { label: key, porciones: '' };
        return `
          <button class="cot-option cot-option--size ${state.tamano === key ? 'selected' : ''}"
                  data-value="${key}" data-price="${price}" aria-pressed="${state.tamano === key}">
            <span class="cot-size-label">${tam.label}</span>
            <span class="cot-size-porciones">${tam.porciones}</span>
            <span class="cot-size-price">$${price}</span>
          </button>`;
      }).join('')}
    </div>`;

  body.querySelectorAll('.cot-option').forEach(btn => {
    btn.addEventListener('click', () => {
      state.tamano = btn.dataset.value;
      state.precio = parseFloat(btn.dataset.price);
      renderTamano(body);
      updateNav(state.step);
    });
  });
}

/* ── PASO 5: RESUMEN ─────────────────────────────────────────────── */
function renderResumen(body) {
  const tam = M_TAM[state.tamano] || { label: state.tamano, porciones: '' };
  body.innerHTML = `
    <div class="cot-resumen">
      <div class="cot-resumen-icon">🎂</div>
      <h3 class="cot-resumen-title">Tu pastel personalizado</h3>
      <dl class="cot-resumen-list">
        <div class="cot-resumen-row">
          <dt>Bizcocho</dt><dd>${state.bizcocho}</dd>
        </div>
        <div class="cot-resumen-row">
          <dt>Relleno</dt><dd>${state.relleno}</dd>
        </div>
        <div class="cot-resumen-row">
          <dt>Cobertura</dt><dd>${state.cobertura}</dd>
        </div>
        <div class="cot-resumen-row">
          <dt>Tamaño</dt><dd>${tam.label}</dd>
        </div>
        <div class="cot-resumen-row">
          <dt>Porciones</dt><dd>${tam.porciones}</dd>
        </div>
      </dl>
      <div class="cot-resumen-price">
        <span class="cot-price-label">Precio estimado</span>
        <span class="cot-price-value">$${state.precio}</span>
      </div>
      <p class="cot-disclaimer">
        Este precio es una guía. El precio final puede variar según decoración,
        personalización y detalles adicionales. Confírmalo con nosotros por WhatsApp.
      </p>
    </div>`;

  if (window.AB_analytics) {
    window.AB_analytics.event('cotizador_complete', {
      bizcocho: state.bizcocho,
      tamano: state.tamano,
      precio: state.precio,
    });
  }
}

/* ── WHATSAPP ────────────────────────────────────────────────────── */
function sendWhatsApp() {
  const tam = M_TAM[state.tamano] || { label: state.tamano, porciones: '' };
  const msg = [
    '🎂 *Hola Armony Bakery!* Me gustaría cotizar un pastel:',
    '',
    `*Bizcocho:* ${state.bizcocho}`,
    `*Relleno:* ${state.relleno}`,
    `*Cobertura:* ${state.cobertura}`,
    `*Tamaño:* ${tam.label} (${tam.porciones})`,
    `*Precio estimado:* $${state.precio}`,
    '',
    '¿Pueden confirmarme disponibilidad y precio final? ¡Gracias! 😊',
  ].join('\n');

  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank', 'noopener,noreferrer');

  if (window.AB_analytics) {
    window.AB_analytics.event('cotizador_whatsapp', { precio: state.precio });
  }
}

/* ── EXPONER FUNCIÓN GLOBAL PARA ABRIR EL COTIZADOR ─────────────── */
window.openCotizador = openCotizador;
