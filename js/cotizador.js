/* ═══════════════════════════════════════════════════════════════
   ARMONY BAKERY — cotizador.js  (v3)
   Dos modos: catalog (producto existente) | custom (diseño propio)
   ═══════════════════════════════════════════════════════════════ */
'use strict';

/* ── TELÉFONO WHATSAPP ───────────────────────────────────────────── */
const WA_NUMBER = '50760602689';

/* ══════════════════════════════════════════════════════════════════
   CONSTANTES DE NEGOCIO
   ══════════════════════════════════════════════════════════════════ */

/* Bizcochos estándar — incluidos en el precio base */
const STANDARD_CAKE_FLAVORS = ['Vainilla', 'Chocolate', 'Marmoleado'];

/* Bizcochos especiales — generan UN recargo según el tamaño */
const SPECIAL_CAKE_FLAVORS = [
  'Zanahoria',
  'Limón',
  'Limón con blueberries',
  'Naranja',
  'Guineo caramelizado',
  'Red Velvet',
];

/* Rellenos para bizcochos estándar — siempre incluidos */
const STANDARD_FILLINGS = ['Dulce de leche', 'Ganache de chocolate'];

/* Rellenos compatibles por bizcocho especial.
   El cliente elige UNO de esta lista.
   El recargo ya cubre la combinación completa — no se cobra por relleno. */
const SPECIAL_FLAVOR_FILLINGS = {
  zanahoria:           ['Frosting de queso crema', 'Dulce de leche', 'Crema de avellana'],
  limon:               ['Frosting de queso crema',
                        'Frosting de queso crema con salsa de blueberries',
                        'Brigadeiro de limón', 'Curd de limón'],
  limon_blueberries:   ['Frosting de queso crema',
                        'Frosting de queso crema con salsa de blueberries',
                        'Brigadeiro de limón', 'Curd de limón'],
  naranja:             ['Frosting de queso crema', 'Dulce de leche'],
  guineo_caramelizado: ['Dulce de leche', 'Crema de avellana',
                        'Frosting de queso crema', 'Chocolate blanco'],
  red_velvet:          ['Frosting de queso crema',
                        'Frosting de queso crema con salsa de frutos rojos',
                        'Chocolate blanco'],
};

/* Recargo especial por sizeKey estable.
   Fórmula: total = basePrice + (isSpecialFlavor ? SPECIAL_SURCHARGES[sizeKey] : 0)
   El relleno NO suma un segundo recargo. */
const SPECIAL_SURCHARGES = {
  round_6x3:               5,
  round_8x3:               5,
  round_10x3:              8,
  round_6x6:               7,
  round_8x5:              12,
  round_10x5:             15,
  tiered_6x5_4x5:         12,
  tiered_8x5_6x5:         10,
  chocolate_7x4x5:        10,
  fondant_6x6:             7,
  fondant_8x5:            12,
  fondant_7x4x5:          15,
  buttercream_fondant_6x6:  7,
  buttercream_fondant_8x5: 12,
  rectangular_8x4x5:      10,
  rectangular_12x4x5:     12,
  rectangular_21x4x5:     20,
  rectangular_two_tiers:  22,
  quarter_sheet:           7,
  half_sheet:             15,
};

/* ══════════════════════════════════════════════════════════════════
   HELPERS DE SABORES, RELLENOS Y TAMAÑOS
   ══════════════════════════════════════════════════════════════════ */

/** Clave interna de SPECIAL_FLAVOR_FILLINGS para un sabor especial */
function flavorKey(flavorName) {
  const MAP = {
    'Zanahoria':             'zanahoria',
    'Limón':                 'limon',
    'Limón con blueberries': 'limon_blueberries',
    'Naranja':               'naranja',
    'Guineo caramelizado':   'guineo_caramelizado',
    'Red Velvet':            'red_velvet',
  };
  return MAP[flavorName] || null;
}

/**
 * Lista de rellenos compatibles con el bizcocho elegido.
 *   - Estándar → STANDARD_FILLINGS
 *   - Especial  → SPECIAL_FLAVOR_FILLINGS[key]
 */
function getCompatibleFillings(flavorName, isSpecial) {
  if (!isSpecial) return STANDARD_FILLINGS;
  const key = flavorKey(flavorName);
  return key ? (SPECIAL_FLAVOR_FILLINGS[key] || []) : [];
}

/**
 * Convierte el campo `tamano` (y opcionalmente `cobertura`) de una variante
 * en un sizeKey estable del mapa SPECIAL_SURCHARGES.
 * El orden de checks es importante: de más específico a más genérico.
 */
function tamanoToSizeKey(tamano, cobertura) {
  if (!tamano) return null;
  const t  = String(tamano);
  const tl = t.toLowerCase();
  const cl = String(cobertura || '').toLowerCase();

  // ── Rectangular dos pisos ────────────────────────────────────────
  if (cl.includes('dos pisos')) return 'rectangular_two_tiers';
  if (t.includes('+') && (t.includes('12"x4"') || t.includes('21"x4"') || t.includes('8"x4"')))
    return 'rectangular_two_tiers';

  // ── Planchas ─────────────────────────────────────────────────────
  if (tl.includes('1/2')) return 'half_sheet';
  if (tl.includes('1/4')) return 'quarter_sheet';

  // ── Dos pisos redondos ───────────────────────────────────────────
  if (t.includes('+') || tl.includes('2p')) {
    if (t.includes('8"x5"') && t.includes('6"x5"')) return 'tiered_8x5_6x5';
    if (t.includes('6"x5"') && t.includes('4"x5"')) return 'tiered_6x5_4x5';
    // Variantes sin comillas tipográficas
    if (/8.x5.*6.x5|6.x5.*8.x5/.test(tl)) return 'tiered_8x5_6x5';
    if (/6.x5.*4.x5|4.x5.*6.x5/.test(tl)) return 'tiered_6x5_4x5';
  }

  // ── 7"x4"x5" — cobertura define si es chocolate o fondant ────────
  if (/7.x4.x5/.test(tl)) {
    return cl.includes('fondant') ? 'fondant_7x4x5' : 'chocolate_7x4x5';
  }

  // ── Rectangulares (un piso) ──────────────────────────────────────
  if (/21.x4/.test(tl)) return 'rectangular_21x4x5';
  if (/12.x4/.test(tl)) return 'rectangular_12x4x5';
  if (/8.x4/.test(tl))  return 'rectangular_8x4x5';

  // ── BC + Fondant ─────────────────────────────────────────────────
  if (tl.includes('bc+fondant') || (tl.includes('fondant') && tl.includes('bc'))) {
    return /8.x5/.test(tl) ? 'buttercream_fondant_8x5' : 'buttercream_fondant_6x6';
  }

  // ── Fondant solo ─────────────────────────────────────────────────
  if (tl.includes('fondant') || cl.includes('fondant')) {
    return /8.x5/.test(tl) ? 'fondant_8x5' : 'fondant_6x6';
  }

  // ── Tamaños estándar (chantillí / buttercream / bare dimensions) ─
  if (/10.x5/.test(tl)) return 'round_10x5';
  if (/10.x3/.test(tl)) return 'round_10x3';
  if (/8.x5/.test(tl))  return 'round_8x5';
  if (/8.x3/.test(tl))  return 'round_8x3';
  if (/6.x6/.test(tl))  return 'round_6x6';
  if (/6.x3/.test(tl))  return 'round_6x3';

  return null;
}

/**
 * sizeKey estimado para el flujo custom.
 * Se calcula al terminar el paso 3 (cobertura).
 * El precio final se confirma por WhatsApp.
 */
function customSizeKeyEstimate(porciones, cobertura, shape) {
  const cl    = String(cobertura || '').toLowerCase();
  const isRect = shape === 'rectangular';
  const hasFondant  = cl.includes('fondant') && !cl.includes('bc');
  const hasBCFondant = cl.includes('fondant') && cl.includes('bc');
  const isChoco = cl.includes('chocolate');

  if (porciones === 'plancha') return 'quarter_sheet';
  if (porciones === 'dp') return 'tiered_6x5_4x5';

  if (isRect) {
    const map = {
      s1:'rectangular_8x4x5', s2:'rectangular_8x4x5', s3:'rectangular_8x4x5',
      s4:'rectangular_8x4x5', s5:'rectangular_12x4x5', s6:'rectangular_21x4x5',
    };
    return map[porciones] || 'rectangular_8x4x5';
  }
  if (hasBCFondant) {
    return (porciones === 's5' || porciones === 's6') ? 'buttercream_fondant_8x5' : 'buttercream_fondant_6x6';
  }
  if (hasFondant) {
    const fmap = { s1:'fondant_6x6', s2:'fondant_6x6', s3:'fondant_6x6',
                   s4:'fondant_6x6', s5:'fondant_8x5', s6:'fondant_8x5' };
    return fmap[porciones] || 'fondant_6x6';
  }
  if (isChoco) return 'chocolate_7x4x5';
  const stdMap = {
    s1:'round_6x3', s2:'round_8x3', s3:'round_10x3',
    s4:'round_6x6', s5:'round_8x5', s6:'round_10x5',
  };
  return stdMap[porciones] || null;
}

/**
 * Calcula el recargo especial basado en sizeKey.
 * Devuelve { charge: number, error: boolean }.
 * error = true si el sizeKey es desconocido con un sabor especial seleccionado.
 */
function computeSurcharge(isSpecialFlavor, sizeKey) {
  if (!isSpecialFlavor) return { charge: 0, error: false };
  if (!sizeKey) {
    console.warn('[Cotizador] sizeKey desconocido — no se puede calcular el recargo.');
    return { charge: 0, error: true };
  }
  const charge = SPECIAL_SURCHARGES[sizeKey];
  if (charge === undefined) {
    console.warn('[Cotizador] sizeKey sin recargo configurado:', sizeKey);
    return { charge: 0, error: true };
  }
  return { charge, error: false };
}

/* ── PRECIOS (custom mode — tabla original) ──────────────────────── */
const M_DATA = {
  'Vainilla': {
    'Dulce de leche':        { 'Crema de chantillí': {s1:25,s2:35,s3:45,s4:40,s5:50,s6:65,s7:40} },
    'Ganache de chocolate':  { 'Crema de chantillí': {s1:28,s2:39,s3:50,s4:45,s5:68,s6:83} },
  },
  'Chocolate': {
    'Dulce de leche':        { 'Crema de chantillí': {s1:28,s2:38,s3:48,s4:45,s5:60,s6:75} },
    'Ganache de chocolate':  { 'Crema de chantillí': {s1:29,s2:39,s3:49,s4:46,s5:61,s6:76,s7:42} },
  },
  'Marmoleado': {
    'Dulce de leche':        { 'Crema de chantillí': {s1:25,s2:35,s3:45,s4:40,s5:50,s6:65} },
    'Ganache de chocolate':  { 'Crema de chantillí': {s1:27,s2:37,s3:47,s4:45,s5:60,s6:75} },
  },
};

const M_TAM = {
  s1: { label:'6"×3"',          porciones:'6 a 8 porciones' },
  s2: { label:'8"×3"',          porciones:'10 a 12 porciones' },
  s3: { label:'10"×3"',         porciones:'14 a 16 porciones' },
  s4: { label:'6"×6"',          porciones:'18 a 20 porciones' },
  s5: { label:'8"×5"',          porciones:'30 a 35 porciones' },
  s6: { label:'10"×5"',         porciones:'50 a 55 porciones' },
  s7: { label:'1/4 de plancha', porciones:'21 a 24 porciones' },
};

/* ══════════════════════════════════════════════════════════════════
   ESTADO
   ══════════════════════════════════════════════════════════════════ */
const quoteState = {
  mode: null,           // 'catalog' | 'custom'
  productCode:  null,
  productName:  null,
  image:        null,
  shape:        null,
  size:         null,   // descripción legible del tamaño (variante)
  sizeKey:      null,   // clave estable para SPECIAL_SURCHARGES
  tiers:        1,
  coverage:     null,
  basePrice:    0,
  anticipation: null,
  surchargeError: false,// true si sizeKey inválido con sabor especial
  // Analítica — identificador único de esta cotización
  quoteId:      null,
  // Selecciones del usuario
  flavor:           null,
  isSpecialFlavor:  false,
  filling:          null,
  extraCharge:      0,
  // Solo modo custom
  portionsApprox: null,
  customShape:    null,
  customCoverage: null,
  designTheme:    null,
  designColors:   null,
  eventDate:      null,
  comments:       null,
};

let currentStep = 1;
let totalSteps  = 3;

const CATALOG_STEPS = ['Sabor', 'Relleno', 'Resumen'];
const CUSTOM_STEPS  = ['Porciones', 'Forma', 'Cobertura', 'Sabor', 'Relleno', 'Diseño', 'Resumen'];

/* ══════════════════════════════════════════════════════════════════
   INIT
   ══════════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  if (!document.getElementById('cotizador-modal')) return;
  initCotizador();
});

function initCotizador() {
  // Botones generales → modo custom (excluye los del modal de producto)
  document.querySelectorAll('[data-open-cotizador]').forEach(btn => {
    if (btn.closest('#product-modal')) return;
    btn.addEventListener('click', () => openCotizador({ mode: 'custom' }));
  });

  const overlay = document.getElementById('cotizador-overlay');
  const closeBtn = document.getElementById('cotizador-close');
  if (overlay) overlay.addEventListener('click', e => { if (e.target === overlay) closeCotizador(); });
  if (closeBtn) closeBtn.addEventListener('click', closeCotizador);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCotizador(); });

  const btnPrev = document.getElementById('cot-prev');
  const btnNext = document.getElementById('cot-next');
  if (btnPrev) btnPrev.addEventListener('click', () => changeStep(-1));
  if (btnNext) btnNext.addEventListener('click', () => changeStep(+1));

  const waBtn = document.getElementById('cot-whatsapp');
  if (waBtn) waBtn.addEventListener('click', sendWhatsApp);
}

/* ══════════════════════════════════════════════════════════════════
   ABRIR / CERRAR
   ══════════════════════════════════════════════════════════════════ */
function openCotizador(opts) {
  opts = opts || { mode: 'custom' };
  resetState();

  if (opts.mode === 'catalog' && opts.product && opts.variant) {
    quoteState.mode        = 'catalog';
    quoteState.productCode = opts.product.codigo
                          || opts.product.slug
                          || ('AB-' + String(opts.product.id).padStart(3, '0'));
    quoteState.productName = opts.product.nombre;
    quoteState.image       = opts.product.imagen;
    quoteState.shape       = opts.product.forma;
    quoteState.tiers       = opts.product.pisos || 1;
    quoteState.anticipation= opts.product.tiempoAnticipacion || null;
    quoteState.basePrice   = parseFloat(opts.variant.price) || 0;

    // Leer cobertura, tamano y sizeKey desde la variante completa
    const varObj = (opts.product.variantes || [])[opts.variant.idx];
    if (varObj) {
      quoteState.coverage = varObj.cobertura;
      quoteState.size     = varObj.tamano;
      quoteState.sizeKey  = tamanoToSizeKey(varObj.tamano, varObj.cobertura);
    }
    totalSteps = CATALOG_STEPS.length;
  } else {
    quoteState.mode = 'custom';
    totalSteps = CUSTOM_STEPS.length;
  }

  // Generar quoteId único para esta sesión del cotizador
  quoteState.quoteId = (typeof crypto !== 'undefined' && crypto.randomUUID)
    ? crypto.randomUUID()
    : 'qid-' + Date.now() + '-' + Math.random().toString(36).slice(2);

  currentStep = 1;
  buildStepIndicators(totalSteps, getStepLabels());
  renderStep(currentStep);

  const overlay = document.getElementById('cotizador-overlay');
  if (overlay) {
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  // ── Analítica: quote_started ─────────────────────────────────
  if (typeof window.AB_track === 'function') {
    window.AB_track('quote_started', {
      product_code: quoteState.productCode || null,
      product_name: quoteState.productName || null,
      variant_key:  quoteState.size        || null,
      quote_id:     quoteState.quoteId,
    });
  }

  if (window.AB_analytics) window.AB_analytics.event('cotizador_open', { mode: quoteState.mode });
}

function closeCotizador() {
  const overlay = document.getElementById('cotizador-overlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function resetState() {
  Object.assign(quoteState, {
    mode: null, productCode: null, productName: null, image: null,
    shape: null, size: null, sizeKey: null, tiers: 1,
    coverage: null, basePrice: 0, anticipation: null,
    surchargeError: false,
    quoteId: null,
    flavor: null, isSpecialFlavor: false,
    filling: null, extraCharge: 0,
    portionsApprox: null, customShape: null, customCoverage: null,
    designTheme: null, designColors: null, eventDate: null, comments: null,
  });
}

/* ══════════════════════════════════════════════════════════════════
   INDICADORES DE PASO
   ══════════════════════════════════════════════════════════════════ */
function getStepLabels() {
  return quoteState.mode === 'catalog' ? CATALOG_STEPS : CUSTOM_STEPS;
}

function buildStepIndicators(count, labels) {
  const container = document.querySelector('.cot-steps');
  if (!container) return;
  container.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const div = document.createElement('div');
    div.className = 'cot-step-indicator pending';
    div.setAttribute('aria-label', `Paso ${i + 1}: ${labels[i]}`);
    container.appendChild(div);
  }
}

function updateProgress(step) {
  const indicators = document.querySelectorAll('.cot-step-indicator');
  indicators.forEach((el, i) => {
    el.classList.toggle('active',   i + 1 === step);
    el.classList.toggle('complete', i + 1 < step);
    el.classList.toggle('pending',  i + 1 > step);
  });
  const labels = getStepLabels();
  const label  = document.getElementById('cot-step-label');
  if (label) label.textContent = `Paso ${step} de ${totalSteps} — ${labels[step - 1]}`;
}

/* ══════════════════════════════════════════════════════════════════
   NAVEGACIÓN
   ══════════════════════════════════════════════════════════════════ */
function changeStep(dir) {
  const next = currentStep + dir;
  if (next < 1 || next > totalSteps) return;
  if (dir > 0 && !isStepComplete(currentStep)) return;
  currentStep = next;
  renderStep(currentStep);
}

function isStepComplete(step) {
  if (quoteState.mode === 'catalog') {
    switch (step) {
      case 1: return !!quoteState.flavor;
      case 2: {
        if (!quoteState.filling) return false;
        const ok = getCompatibleFillings(quoteState.flavor, quoteState.isSpecialFlavor);
        return ok.includes(quoteState.filling);
      }
      default: return true;
    }
  } else {
    switch (step) {
      case 1: return !!quoteState.portionsApprox;
      case 2: return !!quoteState.customShape;
      case 3: return !!quoteState.customCoverage;
      case 4: return !!quoteState.flavor;
      case 5: {
        if (!quoteState.filling) return false;
        const ok = getCompatibleFillings(quoteState.flavor, quoteState.isSpecialFlavor);
        return ok.includes(quoteState.filling);
      }
      case 6: return true;  // Diseño es opcional
      default: return true;
    }
  }
}

function updateNav(step) {
  const btnPrev = document.getElementById('cot-prev');
  const btnNext = document.getElementById('cot-next');
  const waBtn   = document.getElementById('cot-whatsapp');
  const isLast  = step === totalSteps;

  if (btnPrev) btnPrev.disabled = step === 1;
  if (btnNext) {
    btnNext.style.display = isLast ? 'none' : '';
    btnNext.disabled = !isStepComplete(step);
  }
  if (waBtn) waBtn.style.display = isLast ? '' : 'none';
}

/* ══════════════════════════════════════════════════════════════════
   RENDER DEL PASO ACTIVO
   ══════════════════════════════════════════════════════════════════ */
function renderStep(step) {
  updateProgress(step);
  updateNav(step);
  const body = document.getElementById('cot-body');
  if (!body) return;

  if (quoteState.mode === 'catalog') {
    switch (step) {
      case 1: renderSaborCatalog(body);  break;
      case 2: renderRellenoCatalog(body);break;
      case 3: renderResumenCatalog(body);break;
    }
  } else {
    switch (step) {
      case 1: renderCustomPorciones(body); break;
      case 2: renderCustomForma(body);     break;
      case 3: renderCustomCobertura(body); break;
      case 4: renderCustomSabor(body);     break;
      case 5: renderCustomRelleno(body);   break;
      case 6: renderCustomDiseno(body);    break;
      case 7: renderResumenCustom(body);   break;
    }
  }
}

/* ══════════════════════════════════════════════════════════════════
   FLUJO CATÁLOGO — 3 PASOS
   ══════════════════════════════════════════════════════════════════ */

/* ── Paso 1 catálogo: Sabor ──────────────────────────────────────── */
function renderSaborCatalog(body) {
  // Calcular recargo para el tamaño de esta variante
  const surchargeResult = computeSurcharge(true, quoteState.sizeKey);
  const charge     = surchargeResult.error ? null : surchargeResult.charge;
  const chargeText = charge !== null ? `$${charge}` : '(a confirmar)';
  const sizeLabel  = quoteState.size || 'este tamaño';

  body.innerHTML = `
    <h3 class="cot-step-title">Elige el sabor de tu pastel</h3>

    <p class="cot-step-label" style="margin-bottom:.4rem">Sabores estándar — incluidos en el precio</p>
    <div class="cot-options" style="margin-bottom:1.1rem">
      ${STANDARD_CAKE_FLAVORS.map(f => `
        <button class="cot-option ${quoteState.flavor === f && !quoteState.isSpecialFlavor ? 'selected' : ''}"
                data-value="${f}" data-special="0" aria-pressed="${quoteState.flavor === f && !quoteState.isSpecialFlavor}">
          ${f} <small class="cot-included">Incluido</small>
        </button>`).join('')}
    </div>

    <p class="cot-step-label" style="margin-bottom:.4rem">Sabores especiales</p>
    <p class="cot-note" style="margin-bottom:.6rem">
      Los sabores especiales tienen un recargo de <strong>${chargeText}</strong>
      para ${sizeLabel}. El recargo incluye uno de los rellenos compatibles.
    </p>
    <div class="cot-options">
      ${SPECIAL_CAKE_FLAVORS.map(f => `
        <button class="cot-option ${quoteState.flavor === f && quoteState.isSpecialFlavor ? 'selected' : ''}"
                data-value="${f}" data-special="1" aria-pressed="${quoteState.flavor === f && quoteState.isSpecialFlavor}">
          ${f} <small class="cot-charge">${charge !== null ? '+$' + charge : ''}</small>
        </button>`).join('')}
    </div>`;

  body.querySelectorAll('.cot-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const wasSpecial = quoteState.isSpecialFlavor;
      const wasName    = quoteState.flavor;
      quoteState.flavor          = btn.dataset.value;
      quoteState.isSpecialFlavor = btn.dataset.special === '1';

      // Limpiar relleno si no es compatible con el nuevo sabor
      if (quoteState.filling) {
        const compat = getCompatibleFillings(quoteState.flavor, quoteState.isSpecialFlavor);
        if (!compat.includes(quoteState.filling)) quoteState.filling = null;
      }

      // Calcular recargo
      const sr = computeSurcharge(quoteState.isSpecialFlavor, quoteState.sizeKey);
      quoteState.extraCharge    = sr.charge;
      quoteState.surchargeError = sr.error;

      renderSaborCatalog(body);
      updateNav(currentStep);
    });
  });
}

/* ── Paso 2 catálogo: Relleno ────────────────────────────────────── */
function renderRellenoCatalog(body) {
  if (!quoteState.flavor) {
    body.innerHTML = '<p class="cot-empty">Selecciona un sabor primero.</p>';
    return;
  }

  const fillings = getCompatibleFillings(quoteState.flavor, quoteState.isSpecialFlavor);
  const note     = quoteState.isSpecialFlavor
    ? `<p class="cot-note">Elige un relleno compatible.
         Ya está incluido en el recargo especial — no se cobra por separado.</p>`
    : `<p class="cot-subtitle">Sabor: <strong>${quoteState.flavor}</strong>.
         Rellenos incluidos en el precio:</p>`;

  body.innerHTML = `
    <h3 class="cot-step-title">¿Con qué relleno?</h3>
    ${note}
    <div class="cot-options">
      ${fillings.map(r => `
        <button class="cot-option ${quoteState.filling === r ? 'selected' : ''}"
                data-value="${r}" aria-pressed="${quoteState.filling === r}">
          ${r}
          ${!quoteState.isSpecialFlavor ? '<small class="cot-included">Incluido</small>' : ''}
        </button>`).join('')}
    </div>`;

  body.querySelectorAll('.cot-option').forEach(btn => {
    btn.addEventListener('click', () => {
      quoteState.filling = btn.dataset.value;
      renderRellenoCatalog(body);
      updateNav(currentStep);
    });
  });
}

/* ── Paso 3 catálogo: Resumen ────────────────────────────────────── */
function renderResumenCatalog(body) {
  // Validar recargo
  if (quoteState.isSpecialFlavor && quoteState.surchargeError) {
    body.innerHTML = `
      <div class="cot-resumen">
        <div class="cot-resumen-icon">⚠️</div>
        <h3 class="cot-resumen-title">No pudimos calcular el precio</h3>
        <p class="cot-note cot-note--warn">
          No pudimos calcular automáticamente esta combinación.
          Contáctanos por WhatsApp para confirmar el precio.
        </p>
      </div>`;
    // El botón de WhatsApp igualmente envía la solicitud sin precio confirmado
    return;
  }

  const total = quoteState.basePrice + quoteState.extraCharge;

  const rows = [
    { label:'Código',      value: quoteState.productCode },
    { label:'Pastel',      value: quoteState.productName },
    { label:'Variante',    value: quoteState.size },
    { label:'Cobertura',   value: quoteState.coverage },
    quoteState.shape ? { label:'Forma',  value: capitalize(quoteState.shape) }  : null,
    { label:'Pisos',       value: quoteState.tiers + (quoteState.tiers === 1 ? ' piso' : ' pisos') },
    {
      label: 'Bizcocho',
      value: quoteState.flavor + (quoteState.isSpecialFlavor ? '' : ' — incluido'),
    },
    {
      label: 'Relleno',
      value: quoteState.filling + (quoteState.isSpecialFlavor ? '' : ' — incluido'),
    },
    { label:'Precio base', value: '$' + quoteState.basePrice },
    quoteState.extraCharge > 0
      ? { label: `Combinación especial ${quoteState.size || ''}`, value: '+$' + quoteState.extraCharge }
      : null,
    { label:'Precio estimado', value: '$' + total },
    quoteState.anticipation ? { label:'Anticipación', value: quoteState.anticipation } : null,
  ].filter(Boolean);

  body.innerHTML = `
    <div class="cot-resumen">
      <div class="cot-resumen-icon">🎂</div>
      <h3 class="cot-resumen-title">${quoteState.productName}</h3>
      <dl class="cot-resumen-list">
        ${rows.map(r => r.value ? `
          <div class="cot-resumen-row">
            <dt>${r.label}</dt><dd>${r.value}</dd>
          </div>` : '').join('')}
      </dl>
      <div class="cot-resumen-price">
        <span class="cot-price-label">Precio estimado</span>
        <span class="cot-price-value">$${total}</span>
      </div>
      <p class="cot-disclaimer">
        El precio final se confirma por WhatsApp.
        Puede variar según decoración y detalles adicionales.
      </p>
    </div>`;

  if (window.AB_analytics) {
    window.AB_analytics.event('cotizador_complete', {
      mode: 'catalog', product: quoteState.productCode, total,
    });
  }

  // ── Analítica: quote_completed (deduplicado por quoteId en analytics.js) ──
  if (typeof window.AB_track === 'function') {
    window.AB_track('quote_completed', {
      product_code: quoteState.productCode || null,
      product_name: quoteState.productName || null,
      variant_key:  quoteState.size        || null,
      quote_id:     quoteState.quoteId,
      metadata: {
        cake_flavor_type:    quoteState.isSpecialFlavor ? 'special' : 'standard',
        filling:             quoteState.filling  || null,
        estimated_total:     total,
        has_special_surcharge: quoteState.extraCharge > 0,
      },
    });
  }
}

/* ══════════════════════════════════════════════════════════════════
   FLUJO PERSONALIZADO — 7 PASOS
   ══════════════════════════════════════════════════════════════════ */

/* ── Paso 1 custom: Porciones ────────────────────────────────────── */
function renderCustomPorciones(body) {
  const sizes = [
    { key:'s1', label:'6 a 8 porciones',            dim:'6"×3"' },
    { key:'s2', label:'10 a 12 porciones',           dim:'8"×3"' },
    { key:'s3', label:'14 a 16 porciones',           dim:'10"×3"' },
    { key:'s4', label:'18 a 20 porciones',           dim:'6"×6"' },
    { key:'s5', label:'30 a 35 porciones',           dim:'8"×5"' },
    { key:'s6', label:'50 a 55 porciones',           dim:'10"×5"' },
    { key:'dp', label:'Dos pisos (22 a 75)',          dim:'Varios tamaños' },
    { key:'plancha', label:'21 a 55 porciones plancha', dim:'1/4 o 1/2 plancha' },
  ];

  body.innerHTML = `
    <h3 class="cot-step-title">¿Cuántas porciones necesitas?</h3>
    <p class="cot-subtitle">Elige el rango aproximado de invitados:</p>
    <div class="cot-options cot-options--size">
      ${sizes.map(s => `
        <button class="cot-option cot-option--size ${quoteState.portionsApprox === s.key ? 'selected' : ''}"
                data-value="${s.key}" aria-pressed="${quoteState.portionsApprox === s.key}">
          <span class="cot-size-label">${s.label}</span>
          <span class="cot-size-porciones">${s.dim}</span>
        </button>`).join('')}
    </div>`;

  body.querySelectorAll('.cot-option').forEach(btn => {
    btn.addEventListener('click', () => {
      quoteState.portionsApprox = btn.dataset.value;
      renderCustomPorciones(body);
      updateNav(currentStep);
    });
  });
}

/* ── Paso 2 custom: Forma ────────────────────────────────────────── */
function renderCustomForma(body) {
  const shapes = [
    { key:'redondo',     label:'Redondo',     icon:'⭕' },
    { key:'rectangular', label:'Rectangular', icon:'▬' },
    { key:'corazon',     label:'Corazón',     icon:'❤️' },
    { key:'cuadrado',    label:'Cuadrado',    icon:'⬛' },
  ];
  const pisos = [
    { key:'1', label:'1 piso' },
    { key:'2', label:'2 pisos' },
  ];

  body.innerHTML = `
    <h3 class="cot-step-title">Forma del pastel</h3>
    <div class="cot-options" style="margin-bottom:1rem">
      ${shapes.map(s => `
        <button class="cot-option ${quoteState.customShape === s.key ? 'selected' : ''}"
                data-value="${s.key}" data-group="shape" aria-pressed="${quoteState.customShape === s.key}">
          ${s.icon} ${s.label}
        </button>`).join('')}
    </div>
    <h3 class="cot-step-title">¿Cuántos pisos?</h3>
    <div class="cot-options">
      ${pisos.map(p => `
        <button class="cot-option ${quoteState.tiers === parseInt(p.key) ? 'selected' : ''}"
                data-value="${p.key}" data-group="pisos" aria-pressed="${quoteState.tiers === parseInt(p.key)}">
          ${p.label}
        </button>`).join('')}
    </div>`;

  body.querySelectorAll('[data-group="shape"]').forEach(btn => {
    btn.addEventListener('click', () => {
      quoteState.customShape = btn.dataset.value;
      renderCustomForma(body);
      updateNav(currentStep);
    });
  });
  body.querySelectorAll('[data-group="pisos"]').forEach(btn => {
    btn.addEventListener('click', () => {
      quoteState.tiers = parseInt(btn.dataset.value);
      renderCustomForma(body);
      updateNav(currentStep);
    });
  });
}

/* ── Paso 3 custom: Cobertura ────────────────────────────────────── */
function renderCustomCobertura(body) {
  const coberturas = [
    { key:'Crema de chantillí',    label:'Crema de chantillí',  desc:'Suave y ligera' },
    { key:'Butter cream',          label:'Buttercream',          desc:'Firme y decorativa' },
    { key:'Fondant',               label:'Fondant',              desc:'Lisa, ideal para detalles' },
    { key:'BC+Fondant',            label:'Buttercream + Fondant',desc:'Lo mejor de ambas' },
    { key:'Cubierta de chocolate', label:'Cubierta de chocolate',desc:'Ganache intenso' },
    { key:'Otro',                  label:'Otra / No sé',         desc:'Lo conversamos por WhatsApp' },
  ];

  body.innerHTML = `
    <h3 class="cot-step-title">¿Qué cobertura prefieres?</h3>
    <div class="cot-options">
      ${coberturas.map(c => `
        <button class="cot-option ${quoteState.customCoverage === c.key ? 'selected' : ''}"
                data-value="${c.key}" aria-pressed="${quoteState.customCoverage === c.key}">
          <strong>${c.label}</strong>
          <small>${c.desc}</small>
        </button>`).join('')}
    </div>`;

  body.querySelectorAll('.cot-option').forEach(btn => {
    btn.addEventListener('click', () => {
      quoteState.customCoverage = btn.dataset.value;
      // Estimar sizeKey con la información disponible
      quoteState.sizeKey = customSizeKeyEstimate(
        quoteState.portionsApprox, quoteState.customCoverage, quoteState.customShape
      );
      // Recalcular recargo si el sabor ya fue seleccionado antes
      if (quoteState.isSpecialFlavor) {
        const sr = computeSurcharge(true, quoteState.sizeKey);
        quoteState.extraCharge    = sr.charge;
        quoteState.surchargeError = sr.error;
      }
      renderCustomCobertura(body);
      updateNav(currentStep);
    });
  });
}

/* ── Paso 4 custom: Sabor ────────────────────────────────────────── */
function renderCustomSabor(body) {
  const surchargeResult = computeSurcharge(true, quoteState.sizeKey);
  const charge     = surchargeResult.error ? null : surchargeResult.charge;
  const chargeText = charge !== null ? `$${charge} aprox.` : 'a confirmar por WhatsApp';

  body.innerHTML = `
    <h3 class="cot-step-title">Elige el sabor de tu pastel</h3>

    <p class="cot-step-label" style="margin-bottom:.4rem">Sabores estándar — incluidos en el precio</p>
    <div class="cot-options" style="margin-bottom:1.1rem">
      ${STANDARD_CAKE_FLAVORS.map(f => `
        <button class="cot-option ${quoteState.flavor === f && !quoteState.isSpecialFlavor ? 'selected' : ''}"
                data-value="${f}" data-special="0" aria-pressed="${quoteState.flavor === f && !quoteState.isSpecialFlavor}">
          ${f} <small class="cot-included">Incluido</small>
        </button>`).join('')}
    </div>

    <p class="cot-step-label" style="margin-bottom:.4rem">Sabores especiales</p>
    <p class="cot-note" style="margin-bottom:.6rem">
      Los sabores especiales tienen un recargo de <strong>${chargeText}</strong>
      para el tamaño seleccionado. El recargo incluye uno de los rellenos compatibles.
    </p>
    <div class="cot-options">
      ${SPECIAL_CAKE_FLAVORS.map(f => `
        <button class="cot-option ${quoteState.flavor === f && quoteState.isSpecialFlavor ? 'selected' : ''}"
                data-value="${f}" data-special="1" aria-pressed="${quoteState.flavor === f && quoteState.isSpecialFlavor}">
          ${f} <small class="cot-charge">${charge !== null ? '+$' + charge : ''}</small>
        </button>`).join('')}
    </div>`;

  body.querySelectorAll('.cot-option').forEach(btn => {
    btn.addEventListener('click', () => {
      quoteState.flavor          = btn.dataset.value;
      quoteState.isSpecialFlavor = btn.dataset.special === '1';

      // Limpiar relleno si no es compatible
      if (quoteState.filling) {
        const compat = getCompatibleFillings(quoteState.flavor, quoteState.isSpecialFlavor);
        if (!compat.includes(quoteState.filling)) quoteState.filling = null;
      }

      const sr = computeSurcharge(quoteState.isSpecialFlavor, quoteState.sizeKey);
      quoteState.extraCharge    = sr.charge;
      quoteState.surchargeError = sr.error;

      renderCustomSabor(body);
      updateNav(currentStep);
    });
  });
}

/* ── Paso 5 custom: Relleno ──────────────────────────────────────── */
function renderCustomRelleno(body) {
  if (!quoteState.flavor) {
    body.innerHTML = '<p class="cot-empty">Selecciona un sabor primero.</p>';
    return;
  }

  const fillings = getCompatibleFillings(quoteState.flavor, quoteState.isSpecialFlavor);
  const note     = quoteState.isSpecialFlavor
    ? `<p class="cot-note">Elige un relleno compatible.
         Ya está incluido en el recargo especial — no se cobra por separado.</p>`
    : `<p class="cot-subtitle">Sabor: <strong>${quoteState.flavor}</strong>.
         Rellenos incluidos en el precio:</p>`;

  body.innerHTML = `
    <h3 class="cot-step-title">¿Con qué relleno?</h3>
    ${note}
    <div class="cot-options">
      ${fillings.map(r => `
        <button class="cot-option ${quoteState.filling === r ? 'selected' : ''}"
                data-value="${r}" aria-pressed="${quoteState.filling === r}">
          ${r}
          ${!quoteState.isSpecialFlavor ? '<small class="cot-included">Incluido</small>' : ''}
        </button>`).join('')}
    </div>`;

  body.querySelectorAll('.cot-option').forEach(btn => {
    btn.addEventListener('click', () => {
      quoteState.filling = btn.dataset.value;
      renderCustomRelleno(body);
      updateNav(currentStep);
    });
  });
}

/* ── Paso 6 custom: Diseño (opcional) ───────────────────────────── */
function renderCustomDiseno(body) {
  body.innerHTML = `
    <h3 class="cot-step-title">Cuéntanos tu diseño</h3>
    <p class="cot-subtitle">Estos datos son opcionales pero nos ayudan a preparar una mejor propuesta.</p>
    <div class="cot-form">
      <label class="cot-label" for="cot-tema">Tema o estilo del pastel</label>
      <input type="text" id="cot-tema" class="cot-input"
             placeholder="Ej: Jardín floral, Fútbol, Unicornio, Elegante…"
             value="${esc(quoteState.designTheme)}">

      <label class="cot-label" for="cot-colores">Colores principales</label>
      <input type="text" id="cot-colores" class="cot-input"
             placeholder="Ej: Blanco y dorado, Rosa y beige…"
             value="${esc(quoteState.designColors)}">

      <label class="cot-label" for="cot-fecha">Fecha del evento</label>
      <input type="date" id="cot-fecha" class="cot-input"
             value="${esc(quoteState.eventDate)}">

      <label class="cot-label" for="cot-notas">Notas adicionales</label>
      <textarea id="cot-notas" class="cot-input cot-textarea"
                placeholder="Mensaje para el pastel, alergias, referencias de fotos…"
                rows="3">${esc(quoteState.comments)}</textarea>
    </div>`;

  const save = () => {
    quoteState.designTheme  = document.getElementById('cot-tema')?.value.trim()    || null;
    quoteState.designColors = document.getElementById('cot-colores')?.value.trim() || null;
    quoteState.eventDate    = document.getElementById('cot-fecha')?.value          || null;
    quoteState.comments     = document.getElementById('cot-notas')?.value.trim()   || null;
    updateNav(currentStep);
  };
  body.querySelectorAll('.cot-input').forEach(el => el.addEventListener('input', save));
}

/* ── Paso 7 custom: Resumen personalizado ────────────────────────── */
function renderResumenCustom(body) {
  const shapeLabel = {
    redondo:'Redondo', rectangular:'Rectangular', corazon:'Corazón', cuadrado:'Cuadrado',
  }[quoteState.customShape] || quoteState.customShape || '—';

  const portionLabels = {
    s1:'6-8 porciones', s2:'10-12 porciones', s3:'14-16 porciones', s4:'18-20 porciones',
    s5:'30-35 porciones', s6:'50-55 porciones', dp:'Dos pisos (22-75 porciones)',
    plancha:'1/4 o 1/2 plancha',
  };

  const rows = [
    { label:'Porciones aprox.', value: portionLabels[quoteState.portionsApprox] || quoteState.portionsApprox },
    { label:'Forma',            value: shapeLabel },
    { label:'Pisos',            value: quoteState.tiers + (quoteState.tiers === 1 ? ' piso' : ' pisos') },
    { label:'Cobertura',        value: quoteState.customCoverage },
    { label:'Bizcocho',         value: quoteState.flavor + (quoteState.isSpecialFlavor ? ' (especial)' : '') },
    { label:'Relleno',          value: quoteState.filling },
    quoteState.designTheme  ? { label:'Tema / estilo',   value: quoteState.designTheme  } : null,
    quoteState.designColors ? { label:'Colores',          value: quoteState.designColors } : null,
    quoteState.eventDate    ? { label:'Fecha del evento', value: quoteState.eventDate    } : null,
    quoteState.comments     ? { label:'Notas',            value: quoteState.comments     } : null,
  ].filter(Boolean);

  const specialNote = quoteState.isSpecialFlavor
    ? `<p class="cot-note cot-note--warn">
         ✨ Elegiste un sabor especial. Se aplicará un cargo adicional según el tamaño final
         (confirmado por WhatsApp).
       </p>`
    : '';

  body.innerHTML = `
    <div class="cot-resumen">
      <div class="cot-resumen-icon">🎂</div>
      <h3 class="cot-resumen-title">Solicitud de diseño personalizado</h3>
      <dl class="cot-resumen-list">
        ${rows.map(r => r.value ? `
          <div class="cot-resumen-row"><dt>${r.label}</dt><dd>${r.value}</dd></div>` : '').join('')}
      </dl>
      ${specialNote}
      <p class="cot-disclaimer">
        El precio se confirma por WhatsApp una vez revisados todos los detalles de diseño.
      </p>
    </div>`;

  if (window.AB_analytics) {
    window.AB_analytics.event('cotizador_complete', { mode: 'custom' });
  }

  // ── Analítica: quote_completed (custom) — deduplicado por quoteId ──────────
  if (typeof window.AB_track === 'function') {
    window.AB_track('quote_completed', {
      product_code: null,
      product_name: null,
      variant_key:  null,
      quote_id:     quoteState.quoteId,
      metadata: {
        cake_flavor_type:    quoteState.isSpecialFlavor ? 'special' : 'standard',
        filling:             quoteState.filling || null,
        has_special_surcharge: quoteState.isSpecialFlavor,
        mode:                'custom',
      },
    });
  }
}

/* ══════════════════════════════════════════════════════════════════
   WHATSAPP
   ══════════════════════════════════════════════════════════════════ */
function sendWhatsApp() {
  const msg = quoteState.mode === 'catalog'
    ? buildCatalogMsg()
    : buildCustomMsg();

  // ── Analítica: whatsapp_clicked — keepalive para que el fetch se complete
  //    aunque la ventana quede en segundo plano al abrir la app de WhatsApp.
  if (typeof window.AB_track === 'function') {
    const isCatalog = quoteState.mode === 'catalog';
    const total     = isCatalog
      ? quoteState.basePrice + quoteState.extraCharge
      : null;
    window.AB_track('whatsapp_clicked', {
      product_code: quoteState.productCode || null,
      product_name: quoteState.productName || null,
      variant_key:  quoteState.size        || null,
      quote_id:     quoteState.quoteId,
      metadata: {
        estimated_total: total,
        source:          isCatalog ? 'catalog_quote' : 'custom_quote',
      },
    }, { keepalive: true });
  }

  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank', 'noopener,noreferrer');

  if (window.AB_analytics) {
    window.AB_analytics.event('cotizador_whatsapp', { mode: quoteState.mode });
  }
}

function buildCatalogMsg() {
  const total = quoteState.basePrice + quoteState.extraCharge;
  const surchargeError = quoteState.isSpecialFlavor && quoteState.surchargeError;
  const lines = [
    '🎂 *Hola, Armony Bakery!*',
    '',
    `Me interesa cotizar el siguiente pastel:`,
    `*${quoteState.productName}* (${quoteState.productCode})`,
    '',
    `*Variante seleccionada:* ${quoteState.size}`,
    `*Cobertura:* ${quoteState.coverage}`,
    quoteState.shape ? `*Forma:* ${capitalize(quoteState.shape)}` : null,
    `*Pisos:* ${quoteState.tiers}`,
    '',
    `*Bizcocho:* ${quoteState.flavor}`,
    `*Relleno:* ${quoteState.filling}`,
    '',
    `*Precio base:* $${quoteState.basePrice}`,
    quoteState.extraCharge > 0
      ? `*Recargo por combinación especial:* $${quoteState.extraCharge}`
      : null,
    surchargeError
      ? `*Nota:* No pude calcular el recargo automáticamente. Por favor confirmen el precio.`
      : null,
    surchargeError
      ? `*Total estimado:* A confirmar`
      : `*Total estimado:* $${total}`,
    quoteState.anticipation
      ? `*Anticipación recomendada:* ${quoteState.anticipation}`
      : null,
    '',
    'Entiendo que el precio final será confirmado por WhatsApp.',
    '¡Gracias! 😊',
  ].filter(l => l !== null).join('\n');
  return lines;
}

function buildCustomMsg() {
  const portionLabels = {
    s1:'6-8 porciones', s2:'10-12 porciones', s3:'14-16 porciones', s4:'18-20 porciones',
    s5:'30-35 porciones', s6:'50-55 porciones', dp:'Dos pisos (22-75 porciones)',
    plancha:'1/4 o 1/2 plancha',
  };
  const shapeLabel = {
    redondo:'Redondo', rectangular:'Rectangular', corazon:'Corazón', cuadrado:'Cuadrado',
  }[quoteState.customShape] || quoteState.customShape || 'Por definir';

  const lines = [
    '🎂 *Hola, Armony Bakery!*',
    '',
    '*Solicitud de diseño personalizado*',
    '',
    `*Porciones aprox.:* ${portionLabels[quoteState.portionsApprox] || '—'}`,
    `*Forma:* ${shapeLabel}`,
    `*Pisos:* ${quoteState.tiers}`,
    `*Cobertura:* ${quoteState.customCoverage || '—'}`,
    `*Bizcocho:* ${quoteState.flavor || '—'}${quoteState.isSpecialFlavor ? ' (especial — cargo adicional)' : ''}`,
    `*Relleno:* ${quoteState.filling || '—'}`,
    quoteState.designTheme  ? `*Tema / estilo:* ${quoteState.designTheme}`  : null,
    quoteState.designColors ? `*Colores:* ${quoteState.designColors}`        : null,
    quoteState.eventDate    ? `*Fecha del evento:* ${quoteState.eventDate}`  : null,
    quoteState.comments     ? `*Notas:* ${quoteState.comments}`              : null,
    '',
    'Entiendo que el precio final será confirmado por WhatsApp.',
    '¡Gracias! 😊',
  ].filter(l => l !== null).join('\n');
  return lines;
}

/* ══════════════════════════════════════════════════════════════════
   CSS DINÁMICO — badge "Incluido"
   ══════════════════════════════════════════════════════════════════ */
(function injectIncludedStyle() {
  if (document.getElementById('cot-included-style')) return;
  const s = document.createElement('style');
  s.id = 'cot-included-style';
  s.textContent = `
    .cot-included {
      font-size: .65rem; font-weight: 600; letter-spacing: .04em;
      color: var(--celadon-d, #6fad8c);
      margin-left: .35rem;
    }
    .cot-option.selected .cot-included { color: rgba(255,255,255,.85); }
  `;
  document.head.appendChild(s);
})();

/* ── HELPERS ─────────────────────────────────────────────────────── */
function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function esc(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* ── EXPORTAR ────────────────────────────────────────────────────── */
window.openCotizador = openCotizador;
