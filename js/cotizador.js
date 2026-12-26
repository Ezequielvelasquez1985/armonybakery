/* ═══════════════════════════════════════════════════════════════
   ARMONY BAKERY — cotizador.js  (v4 — Sprint 39)
   Dos modos: catalog (producto existente) | custom (diseño propio)
   Sprint 39 agrega: foto de referencia (paso 1 custom),
   flujo de dos acciones (PREPARAR SOLICITUD → CONTINUAR A WHATSAPP),
   carga directa al bucket privado vía URL firmada.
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

/* Rellenos compatibles por bizcocho especial. */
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

function getCompatibleFillings(flavorName, isSpecial) {
  if (!isSpecial) return STANDARD_FILLINGS;
  const key = flavorKey(flavorName);
  return key ? (SPECIAL_FLAVOR_FILLINGS[key] || []) : [];
}

function tamanoToSizeKey(tamano, cobertura) {
  if (!tamano) return null;
  const t  = String(tamano);
  const tl = t.toLowerCase();
  const cl = String(cobertura || '').toLowerCase();

  if (cl.includes('dos pisos')) return 'rectangular_two_tiers';
  if (t.includes('+') && (t.includes('12"x4"') || t.includes('21"x4"') || t.includes('8"x4"')))
    return 'rectangular_two_tiers';
  if (tl.includes('1/2')) return 'half_sheet';
  if (tl.includes('1/4')) return 'quarter_sheet';
  if (t.includes('+') || tl.includes('2p')) {
    if (t.includes('8"x5"') && t.includes('6"x5"')) return 'tiered_8x5_6x5';
    if (t.includes('6"x5"') && t.includes('4"x5"')) return 'tiered_6x5_4x5';
    if (/8.x5.*6.x5|6.x5.*8.x5/.test(tl)) return 'tiered_8x5_6x5';
    if (/6.x5.*4.x5|4.x5.*6.x5/.test(tl)) return 'tiered_6x5_4x5';
  }
  if (/7.x4.x5/.test(tl)) {
    return cl.includes('fondant') ? 'fondant_7x4x5' : 'chocolate_7x4x5';
  }
  if (/21.x4/.test(tl)) return 'rectangular_21x4x5';
  if (/12.x4/.test(tl)) return 'rectangular_12x4x5';
  if (/8.x4/.test(tl))  return 'rectangular_8x4x5';
  if (tl.includes('bc+fondant') || (tl.includes('fondant') && tl.includes('bc'))) {
    return /8.x5/.test(tl) ? 'buttercream_fondant_8x5' : 'buttercream_fondant_6x6';
  }
  if (tl.includes('fondant') || cl.includes('fondant')) {
    return /8.x5/.test(tl) ? 'fondant_8x5' : 'fondant_6x6';
  }
  if (/10.x5/.test(tl)) return 'round_10x5';
  if (/10.x3/.test(tl)) return 'round_10x3';
  if (/8.x5/.test(tl))  return 'round_8x5';
  if (/8.x3/.test(tl))  return 'round_8x3';
  if (/6.x6/.test(tl))  return 'round_6x6';
  if (/6.x3/.test(tl))  return 'round_6x3';
  return null;
}

function customSizeKeyEstimate(porciones, cobertura, shape) {
  const cl    = String(cobertura || '').toLowerCase();
  const isRect = shape === 'rectangular';
  const hasFondant   = cl.includes('fondant') && !cl.includes('bc');
  const hasBCFondant = cl.includes('fondant') && cl.includes('bc');
  const isChoco      = cl.includes('chocolate');

  if (porciones === 'plancha') return 'quarter_sheet';
  if (porciones === 'dp')      return 'tiered_6x5_4x5';
  if (isRect) {
    const map = {
      s1:'rectangular_8x4x5', s2:'rectangular_8x4x5', s3:'rectangular_8x4x5',
      s4:'rectangular_8x4x5', s5:'rectangular_12x4x5', s6:'rectangular_21x4x5',
    };
    return map[porciones] || 'rectangular_8x4x5';
  }
  if (hasBCFondant) {
    return (porciones === 's5' || porciones === 's6')
      ? 'buttercream_fondant_8x5' : 'buttercream_fondant_6x6';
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
  size:         null,
  sizeKey:      null,
  tiers:        1,
  coverage:     null,
  basePrice:    0,
  anticipation: null,
  surchargeError: false,
  quoteId:      null,
  // Selecciones del usuario
  flavor:           null,
  isSpecialFlavor:  false,
  filling:          null,
  extraCharge:      0,
  // Solo modo custom — configuración del pastel
  portionsApprox: null,
  customShape:    null,
  customCoverage: null,
  designTheme:    null,
  designColors:   null,
  eventDate:      null,
  comments:       null,
  // Sprint 39 — foto de referencia y flujo de preparación
  referenceFile:       null,    // Blob procesado por Canvas API
  referencePreviewUrl: null,    // ObjectURL para vista previa local
  photoError:          null,    // Mensaje de error al seleccionar foto
  requestId:           null,    // UUID retornado por create-custom-quote
  requestCode:         null,    // AB-COT-XXXXXX retornado por create-custom-quote
  clientToken:         null,    // Token secreto retornado por create-custom-quote
  storagePath:         null,    // Ruta en el bucket donde se cargó la foto
  signedReferenceUrl:  null,    // URL firmada de lectura (30 días) retornada por finalize
  uploadStatus:        'idle',  // 'idle'|'creating'|'uploading'|'finalizing'|'ready'|'failed'
  uploadError:         null,    // Mensaje de error visible al usuario
};

let currentStep = 1;
let totalSteps  = 3;

/* Catalog: sin cambios (3 pasos).
   Custom: ahora 8 pasos — "Foto de referencia" es el primer paso (opcional). */
const CATALOG_STEPS = ['Sabor', 'Relleno', 'Resumen'];
const CUSTOM_STEPS  = [
  'Foto de referencia',  // paso 1 — opcional
  'Porciones',           // paso 2
  'Forma',               // paso 3
  'Cobertura',           // paso 4
  'Sabor',               // paso 5
  'Relleno',             // paso 6
  'Diseño',              // paso 7 — opcional
  'Resumen',             // paso 8
];

/* ══════════════════════════════════════════════════════════════════
   INIT
   ══════════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  if (!document.getElementById('cotizador-modal')) return;
  initCotizador();
});

function initCotizador() {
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

    const varObj = (opts.product.variantes || [])[opts.variant.idx];
    if (varObj) {
      quoteState.coverage = varObj.cobertura;
      quoteState.size     = varObj.tamano;
      quoteState.sizeKey  = tamanoToSizeKey(varObj.tamano, varObj.cobertura);
    }
    totalSteps = CATALOG_STEPS.length;
  } else {
    quoteState.mode = 'custom';
    totalSteps = CUSTOM_STEPS.length;   // 8
  }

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

  // ── Analítica ────────────────────────────────────────────────
  if (typeof window.AB_track === 'function') {
    window.AB_track('quote_started', {
      product_code: quoteState.productCode || null,
      product_name: quoteState.productName || null,
      variant_key:  quoteState.size        || null,
      quote_id:     quoteState.quoteId,
    });

    // Evento adicional solo para modo custom
    if (quoteState.mode === 'custom') {
      window.AB_track('custom_quote_started', {
        quote_id: quoteState.quoteId,
        metadata: { source: 'custom_flow' },
      });
    }
  }

  if (window.AB_analytics) window.AB_analytics.event('cotizador_open', { mode: quoteState.mode });
}

function closeCotizador() {
  const overlay = document.getElementById('cotizador-overlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  // Liberar ObjectURL para evitar memory leaks
  if (quoteState.referencePreviewUrl) {
    URL.revokeObjectURL(quoteState.referencePreviewUrl);
    quoteState.referencePreviewUrl = null;
  }
}

function resetState() {
  // Liberar ObjectURL antes de limpiar
  if (quoteState.referencePreviewUrl) {
    URL.revokeObjectURL(quoteState.referencePreviewUrl);
  }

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
    // Sprint 39
    referenceFile:       null,
    referencePreviewUrl: null,
    photoError:          null,
    requestId:           null,
    requestCode:         null,
    clientToken:         null,
    storagePath:         null,
    signedReferenceUrl:  null,
    uploadStatus:        'idle',
    uploadError:         null,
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
    // Custom — 8 pasos
    switch (step) {
      case 1: return true;  // Foto de referencia — opcional, siempre puede avanzar
      case 2: return !!quoteState.portionsApprox;
      case 3: return !!quoteState.customShape;
      case 4: return !!quoteState.customCoverage;
      case 5: return !!quoteState.flavor;
      case 6: {
        if (!quoteState.filling) return false;
        const ok = getCompatibleFillings(quoteState.flavor, quoteState.isSpecialFlavor);
        return ok.includes(quoteState.filling);
      }
      case 7: return true;  // Diseño — opcional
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
  // Botón WA del nav: solo aparece en el último paso del flujo CATÁLOGO.
  // En flujo custom, el botón WA vive dentro del cuerpo del resumen.
  if (waBtn) {
    waBtn.style.display = (isLast && quoteState.mode === 'catalog') ? '' : 'none';
  }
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
      case 1: renderCustomFotoReferencia(body); break;
      case 2: renderCustomPorciones(body);      break;
      case 3: renderCustomForma(body);          break;
      case 4: renderCustomCobertura(body);      break;
      case 5: renderCustomSabor(body);          break;
      case 6: renderCustomRelleno(body);        break;
      case 7: renderCustomDiseno(body);         break;
      case 8: renderResumenCustom(body);        break;
    }
  }
}

/* ══════════════════════════════════════════════════════════════════
   FLUJO CATÁLOGO — 3 PASOS  (sin cambios respecto a v3)
   ══════════════════════════════════════════════════════════════════ */

function renderSaborCatalog(body) {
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
      quoteState.flavor          = btn.dataset.value;
      quoteState.isSpecialFlavor = btn.dataset.special === '1';
      if (quoteState.filling) {
        const compat = getCompatibleFillings(quoteState.flavor, quoteState.isSpecialFlavor);
        if (!compat.includes(quoteState.filling)) quoteState.filling = null;
      }
      const sr = computeSurcharge(quoteState.isSpecialFlavor, quoteState.sizeKey);
      quoteState.extraCharge    = sr.charge;
      quoteState.surchargeError = sr.error;
      renderSaborCatalog(body);
      updateNav(currentStep);
    });
  });
}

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

function renderResumenCatalog(body) {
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
    return;
  }

  const total = quoteState.basePrice + quoteState.extraCharge;
  const rows = [
    { label:'Código',      value: quoteState.productCode },
    { label:'Pastel',      value: quoteState.productName },
    { label:'Variante',    value: quoteState.size },
    { label:'Cobertura',   value: quoteState.coverage },
    quoteState.shape ? { label:'Forma', value: capitalize(quoteState.shape) } : null,
    { label:'Pisos',       value: quoteState.tiers + (quoteState.tiers === 1 ? ' piso' : ' pisos') },
    { label:'Bizcocho',    value: quoteState.flavor + (quoteState.isSpecialFlavor ? '' : ' — incluido') },
    { label:'Relleno',     value: quoteState.filling + (quoteState.isSpecialFlavor ? '' : ' — incluido') },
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
  if (typeof window.AB_track === 'function') {
    window.AB_track('quote_completed', {
      product_code: quoteState.productCode || null,
      product_name: quoteState.productName || null,
      variant_key:  quoteState.size        || null,
      quote_id:     quoteState.quoteId,
      metadata: {
        cake_flavor_type:     quoteState.isSpecialFlavor ? 'special' : 'standard',
        filling:              quoteState.filling  || null,
        estimated_total:      total,
        has_special_surcharge: quoteState.extraCharge > 0,
      },
    });
  }
}

/* ══════════════════════════════════════════════════════════════════
   FLUJO PERSONALIZADO — 8 PASOS
   ══════════════════════════════════════════════════════════════════ */

/* ── HELPERS DE FOTO ─────────────────────────────────────────────── */

/** Libera la ObjectURL del preview y limpia los campos de foto en el estado. */
function clearPhoto() {
  if (quoteState.referencePreviewUrl) {
    URL.revokeObjectURL(quoteState.referencePreviewUrl);
  }
  quoteState.referenceFile       = null;
  quoteState.referencePreviewUrl = null;
  quoteState.photoError          = null;
}

/**
 * Procesa un File de imagen via Canvas API:
 *   · Valida tipo MIME y tamaño (≤ 10 MB).
 *   · Redimensiona a máx. 2000 px en cualquier eje.
 *   · Convierte a JPEG 85% → elimina metadatos EXIF automáticamente.
 * Devuelve una Promise<Blob> o lanza un Error descriptivo.
 */
function processImageFile(file) {
  return new Promise(function (resolve, reject) {
    // Validar tamaño
    if (file.size > 10 * 1024 * 1024) {
      return reject(new Error('La imagen supera el límite de 10 MB.'));
    }
    // Validar MIME
    const ALLOWED = [
      'image/jpeg', 'image/jpg', 'image/png',
      'image/webp', 'image/heic', 'image/heif',
    ];
    const ftype = (file.type || '').toLowerCase();
    if (!ALLOWED.includes(ftype)) {
      return reject(new Error(
        'Este formato no es compatible. Utiliza JPG, PNG o WebP.'
      ));
    }
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = function () {
      URL.revokeObjectURL(objectUrl);
      const MAX = 2000;
      let w = img.naturalWidth, h = img.naturalHeight;
      if (!w || !h) {
        return reject(new Error(
          'No pudimos procesar esta fotografía. Intenta con otra imagen.'
        ));
      }
      if (w > MAX || h > MAX) {
        if (w >= h) { h = Math.round(h * MAX / w); w = MAX; }
        else        { w = Math.round(w * MAX / h); h = MAX; }
      }
      const canvas = document.createElement('canvas');
      canvas.width  = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return reject(new Error(
          'No pudimos procesar esta fotografía. Intenta con otra imagen.'
        ));
      }
      ctx.drawImage(img, 0, 0, w, h);
      canvas.toBlob(function (blob) {
        if (!blob) {
          return reject(new Error(
            'No pudimos procesar esta fotografía. Intenta con otra imagen.'
          ));
        }
        resolve(blob);
      }, 'image/jpeg', 0.85);
    };
    img.onerror = function () {
      URL.revokeObjectURL(objectUrl);
      const isHEIC = ftype.includes('heic') || ftype.includes('heif');
      reject(new Error(
        isHEIC
          ? 'Este formato (HEIC) no es compatible con tu navegador. Convierte la imagen a JPG o PNG e inténtalo de nuevo.'
          : 'No pudimos procesar esta fotografía. Intenta con otra imagen.'
      ));
    };
    img.src = objectUrl;
  });
}

/**
 * Maneja la selección de un archivo (desde input o drag-drop).
 * Procesa, actualiza el estado y vuelve a renderizar el paso.
 */
async function handleFileSelect(file, body) {
  clearPhoto();
  quoteState.photoError = null;
  try {
    const blob       = await processImageFile(file);
    const previewUrl = URL.createObjectURL(blob);
    quoteState.referenceFile       = blob;
    quoteState.referencePreviewUrl = previewUrl;
    // Analítica
    if (typeof window.AB_track === 'function') {
      window.AB_track('reference_selected', {
        quote_id: quoteState.quoteId,
        metadata: { source: 'custom_flow', has_reference: true },
      });
    }
  } catch (err) {
    quoteState.photoError = err.message
      || 'No pudimos procesar esta fotografía. Intenta con otra imagen.';
  }
  renderCustomFotoReferencia(body);
  updateNav(currentStep);
}

/* ── Paso 1 custom: Foto de referencia (opcional) ────────────────── */
function renderCustomFotoReferencia(body) {
  const hasPhoto = !!quoteState.referencePreviewUrl;

  body.innerHTML = `
    <h3 class="cot-step-title">Foto de referencia</h3>
    <p class="cot-subtitle" style="margin-bottom:.85rem">
      ¿Tienes una idea en mente? Sube una fotografía del diseño que te gustaría cotizar.
    </p>

    <div class="cot-photo-zone" id="cot-drop-zone">
      ${hasPhoto ? `
        <img src="${esc(quoteState.referencePreviewUrl)}"
             class="cot-photo-preview"
             alt="Fotografía de referencia seleccionada">
        <div class="cot-photo-actions">
          <button class="cot-btn-photo" id="cot-photo-change">CAMBIAR FOTO</button>
          <button class="cot-btn-photo cot-btn-photo--delete" id="cot-photo-delete">ELIMINAR</button>
        </div>
      ` : `
        <div class="cot-photo-icon">📷</div>
        <p class="cot-photo-hint">
          Arrastra una imagen aquí o presiona el botón.
          <small>JPG · PNG · WebP — máximo 10 MB</small>
        </p>
        <div class="cot-photo-actions">
          <button class="cot-btn-photo" id="cot-photo-select">SELECCIONAR FOTO</button>
        </div>
      `}
    </div>

    <input type="file" id="cot-file-input"
           accept="image/jpeg,image/jpg,image/png,image/webp,image/heic,image/heif"
           style="display:none" aria-hidden="true">

    <p class="cot-note" style="margin-top:.65rem;margin-bottom:0">
      La imagen se utilizará únicamente para preparar tu cotización. No se comparte.
    </p>

    ${quoteState.photoError ? `
      <div class="cot-photo-error">${esc(quoteState.photoError)}</div>
    ` : ''}

    ${!hasPhoto ? `
      <button class="cot-skip-link" id="cot-skip-photo">
        Continuar sin fotografía →
      </button>
    ` : ''}
  `;

  // ── Wire up eventos ─────────────────────────────────────────────
  const fileInput  = document.getElementById('cot-file-input');
  const dropZone   = document.getElementById('cot-drop-zone');
  const selectBtn  = document.getElementById('cot-photo-select');
  const changeBtn  = document.getElementById('cot-photo-change');
  const deleteBtn  = document.getElementById('cot-photo-delete');
  const skipBtn    = document.getElementById('cot-skip-photo');

  const triggerSelect = () => { if (fileInput) fileInput.click(); };

  if (selectBtn) selectBtn.addEventListener('click', triggerSelect);
  if (changeBtn) changeBtn.addEventListener('click', triggerSelect);

  if (deleteBtn) deleteBtn.addEventListener('click', () => {
    clearPhoto();
    renderCustomFotoReferencia(body);
    updateNav(currentStep);
  });

  if (skipBtn) skipBtn.addEventListener('click', () => changeStep(+1));

  if (fileInput) {
    fileInput.addEventListener('change', function (e) {
      const f = e.target.files && e.target.files[0];
      if (f) handleFileSelect(f, body);
    });
  }

  if (dropZone) {
    dropZone.addEventListener('dragenter', e => {
      e.preventDefault();
      dropZone.classList.add('drag-over');
    });
    dropZone.addEventListener('dragover', e => {
      e.preventDefault();
    });
    dropZone.addEventListener('dragleave', () => {
      dropZone.classList.remove('drag-over');
    });
    dropZone.addEventListener('drop', e => {
      e.preventDefault();
      dropZone.classList.remove('drag-over');
      const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) handleFileSelect(f, body);
    });
  }
}

/* ── Paso 2 custom: Porciones ────────────────────────────────────── */
function renderCustomPorciones(body) {
  const sizes = [
    { key:'s1',     label:'6 a 8 porciones',          dim:'6"×3"' },
    { key:'s2',     label:'10 a 12 porciones',         dim:'8"×3"' },
    { key:'s3',     label:'14 a 16 porciones',         dim:'10"×3"' },
    { key:'s4',     label:'18 a 20 porciones',         dim:'6"×6"' },
    { key:'s5',     label:'30 a 35 porciones',         dim:'8"×5"' },
    { key:'s6',     label:'50 a 55 porciones',         dim:'10"×5"' },
    { key:'dp',     label:'Dos pisos (22 a 75)',        dim:'Varios tamaños' },
    { key:'plancha',label:'21 a 55 porciones plancha', dim:'1/4 o 1/2 plancha' },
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

/* ── Paso 3 custom: Forma ────────────────────────────────────────── */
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

/* ── Paso 4 custom: Cobertura ────────────────────────────────────── */
function renderCustomCobertura(body) {
  const coberturas = [
    { key:'Crema de chantillí',    label:'Crema de chantillí',   desc:'Suave y ligera' },
    { key:'Butter cream',          label:'Buttercream',           desc:'Firme y decorativa' },
    { key:'Fondant',               label:'Fondant',               desc:'Lisa, ideal para detalles' },
    { key:'BC+Fondant',            label:'Buttercream + Fondant', desc:'Lo mejor de ambas' },
    { key:'Cubierta de chocolate', label:'Cubierta de chocolate', desc:'Ganache intenso' },
    { key:'Otro',                  label:'Otra / No sé',          desc:'Lo conversamos por WhatsApp' },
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
      quoteState.sizeKey = customSizeKeyEstimate(
        quoteState.portionsApprox, quoteState.customCoverage, quoteState.customShape
      );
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

/* ── Paso 5 custom: Sabor ────────────────────────────────────────── */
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

/* ── Paso 6 custom: Relleno ──────────────────────────────────────── */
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

/* ── Paso 7 custom: Diseño (opcional) ───────────────────────────── */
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

/* ── Paso 8 custom: Resumen personalizado ────────────────────────── */
function renderResumenCustom(body) {
  const shapeLabel = {
    redondo:'Redondo', rectangular:'Rectangular', corazon:'Corazón', cuadrado:'Cuadrado',
  }[quoteState.customShape] || quoteState.customShape || '—';

  const portionLabels = {
    s1:'6-8 porciones', s2:'10-12 porciones', s3:'14-16 porciones',
    s4:'18-20 porciones', s5:'30-35 porciones', s6:'50-55 porciones',
    dp:'Dos pisos (22-75 porciones)', plancha:'1/4 o 1/2 plancha',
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

  // ── Sección de preparación según uploadStatus ─────────────────────────────
  let prepSection = '';
  const st = quoteState.uploadStatus;

  if (st === 'ready') {
    prepSection = `
      <div class="cot-request-ready">
        <p class="cot-note" style="margin:0 0 .35rem">✅ ¡Tu solicitud está lista!</p>
        <p class="cot-prepare-status" style="margin-bottom:.2rem;font-size:.75rem">
          Código de solicitud:
        </p>
        <div class="cot-request-code">${esc(quoteState.requestCode)}</div>
        <button class="cot-wa-final-btn" id="cot-wa-final">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.104.548 4.079 1.504 5.789L.057 23.535a.5.5 0 0 0 .609.609l5.747-1.448A11.943 11.943 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.666-.517-5.186-1.418l-.372-.22-3.862.973.984-3.861-.227-.376A9.956 9.956 0 0 1 2 12C2 6.478 6.478 2 12 2s10 4.478 10 10-4.478 10-10 10z"/>
          </svg>
          CONTINUAR A WHATSAPP
        </button>
      </div>`;
  } else if (st === 'failed') {
    prepSection = `
      <div class="cot-request-failed">
        <div class="cot-photo-error" style="margin:0 0 .75rem">${esc(
          quoteState.uploadError || 'Ocurrió un error al preparar tu solicitud.'
        )}</div>
        <div class="cot-photo-actions">
          <button class="cot-btn-photo" id="cot-retry-btn">REINTENTAR</button>
          ${quoteState.referenceFile ? `
            <button class="cot-btn-photo cot-btn-photo--delete" id="cot-no-photo-btn">
              CONTINUAR SIN FOTO
            </button>
          ` : ''}
        </div>
      </div>`;
  } else if (st === 'creating' || st === 'uploading' || st === 'finalizing') {
    const statusMsg = {
      creating:   'Preparando tu solicitud…',
      uploading:  'Subiendo fotografía…',
      finalizing: 'Finalizando tu solicitud…',
    }[st] || 'Procesando…';
    prepSection = `
      <div class="cot-prepare-section">
        <p class="cot-prepare-status loading">${statusMsg}</p>
        <button class="cot-btn-photo" disabled>PREPARANDO…</button>
      </div>`;
  } else {
    // idle — mostrar botón PREPARAR SOLICITUD
    prepSection = `
      <div class="cot-prepare-section">
        <button class="btn btn-primary" id="cot-prepare-btn"
                style="font-size:.82rem;letter-spacing:.07em;padding:.8rem 2rem;width:100%">
          PREPARAR SOLICITUD
        </button>
      </div>`;
  }

  body.innerHTML = `
    <div class="cot-resumen">
      <div class="cot-resumen-icon">🎂</div>
      <h3 class="cot-resumen-title">Solicitud de diseño personalizado</h3>
      ${quoteState.referencePreviewUrl && st !== 'failed' ? `
        <img src="${esc(quoteState.referencePreviewUrl)}"
             class="cot-photo-preview" alt="Foto de referencia"
             style="margin-bottom:.75rem">
      ` : ''}
      <dl class="cot-resumen-list">
        ${rows.map(r => r.value ? `
          <div class="cot-resumen-row"><dt>${r.label}</dt><dd>${esc(r.value)}</dd></div>
        ` : '').join('')}
      </dl>
      ${specialNote}
      <p class="cot-disclaimer">
        El precio se confirma por WhatsApp una vez revisados todos los detalles de diseño.
      </p>
    </div>
    ${prepSection}
  `;

  // Wire up botones de la sección de preparación
  const prepBtn    = document.getElementById('cot-prepare-btn');
  const waFinalBtn = document.getElementById('cot-wa-final');
  const retryBtn   = document.getElementById('cot-retry-btn');
  const noPhotoBtn = document.getElementById('cot-no-photo-btn');

  if (prepBtn)    prepBtn.addEventListener('click', prepareCustomQuote);
  if (waFinalBtn) waFinalBtn.addEventListener('click', openWhatsAppCustom);

  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      quoteState.uploadStatus = 'idle';
      quoteState.uploadError  = null;
      // Limpiar IDs de solicitud previos para forzar una nueva creación
      quoteState.requestId    = null;
      quoteState.requestCode  = null;
      quoteState.clientToken  = null;
      quoteState.storagePath  = null;
      quoteState.signedReferenceUrl = null;
      renderResumenCustom(body);
    });
  }

  if (noPhotoBtn) {
    noPhotoBtn.addEventListener('click', () => {
      clearPhoto();
      quoteState.uploadStatus = 'idle';
      quoteState.uploadError  = null;
      quoteState.requestId    = null;
      quoteState.requestCode  = null;
      quoteState.clientToken  = null;
      quoteState.storagePath  = null;
      quoteState.signedReferenceUrl = null;
      renderResumenCustom(body);
    });
  }

  // Analítica: quote_completed (deduplicado por quoteId)
  if (st === 'idle' && typeof window.AB_track === 'function') {
    window.AB_track('quote_completed', {
      product_code: null,
      product_name: null,
      variant_key:  null,
      quote_id:     quoteState.quoteId,
      metadata: {
        cake_flavor_type:     quoteState.isSpecialFlavor ? 'special' : 'standard',
        filling:              quoteState.filling || null,
        has_special_surcharge: quoteState.isSpecialFlavor,
        mode:                 'custom',
      },
    });
  }
}

/* ── Flujo de preparación asíncrono (Etapas A → B → C) ──────────── */

/**
 * Orquesta las tres etapas de creación de solicitud.
 * Protección contra doble clic: si uploadStatus != 'idle', retorna inmediatamente.
 */
async function prepareCustomQuote() {
  if (quoteState.uploadStatus !== 'idle') return;

  const cfg = window.AB_CONFIG || {};
  const createUrl   = cfg.CREATE_CUSTOM_QUOTE_ENDPOINT;
  const finalizeUrl = cfg.FINALIZE_CUSTOM_QUOTE_ENDPOINT;

  if (!createUrl || !finalizeUrl) {
    quoteState.uploadStatus = 'failed';
    quoteState.uploadError  =
      'Los servicios de cotización no están configurados. ' +
      'Contáctanos directamente por WhatsApp.';
    renderResumenCustom(document.getElementById('cot-body'));
    return;
  }

  const hasPhoto   = !!quoteState.referenceFile;
  const sessionId  = typeof window.AB_getSessionId === 'function'
    ? window.AB_getSessionId()
    : null;

  // ── Etapa A: Crear solicitud draft ─────────────────────────────────────────
  quoteState.uploadStatus = 'creating';
  renderResumenCustom(document.getElementById('cot-body'));

  let createResp;
  try {
    const reqBody = {
      session_id:   sessionId,
      has_photo:    hasPhoto,
      servings:     quoteState.portionsApprox || null,
      shape:        quoteState.customShape    || null,
      tiers:        quoteState.tiers          || 1,
      coverage:     quoteState.customCoverage || null,
      cake_flavor:  quoteState.flavor         || null,
      filling:      quoteState.filling        || null,
      event_date:   quoteState.eventDate      || null,
      design_notes: quoteState.comments
        ? quoteState.comments.slice(0, 1000)
        : null,
    };

    const res = await fetch(createUrl, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(reqBody),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || 'No pudimos crear tu solicitud.');
    }

    createResp = await res.json();
    if (!createResp.request_id || !createResp.request_code || !createResp.client_token) {
      throw new Error('Respuesta inesperada del servidor.');
    }

    quoteState.requestId   = createResp.request_id;
    quoteState.requestCode = createResp.request_code;
    quoteState.clientToken = createResp.client_token;
    quoteState.storagePath = createResp.storage_path || null;

  } catch (err) {
    quoteState.uploadStatus = 'failed';
    quoteState.uploadError  =
      (err && err.message) ||
      'No pudimos crear tu solicitud. Intenta nuevamente o contáctanos por WhatsApp.';
    renderResumenCustom(document.getElementById('cot-body'));
    return;
  }

  // ── Etapa B: Carga directa de la fotografía al bucket ─────────────────────
  if (hasPhoto && createResp.signed_upload_url && quoteState.referenceFile) {
    quoteState.uploadStatus = 'uploading';
    renderResumenCustom(document.getElementById('cot-body'));

    try {
      const uploadRes = await fetch(createResp.signed_upload_url, {
        method:  'PUT',
        body:    quoteState.referenceFile,
        headers: { 'Content-Type': 'image/jpeg' },
      });
      if (!uploadRes.ok) {
        throw new Error(`HTTP ${uploadRes.status}`);
      }
    } catch (err) {
      // La carga falló — informar al usuario con opciones de recuperación
      quoteState.uploadStatus = 'failed';
      quoteState.uploadError  =
        'No pudimos subir tu fotografía. ' +
        'Puedes reintentar o continuar a WhatsApp y enviarla directamente en el chat.';
      renderResumenCustom(document.getElementById('cot-body'));
      return;
    }
  }

  // ── Etapa C: Finalizar solicitud ──────────────────────────────────────────
  quoteState.uploadStatus = 'finalizing';
  renderResumenCustom(document.getElementById('cot-body'));

  try {
    const finRes = await fetch(finalizeUrl, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({
        request_id:   quoteState.requestId,
        client_token: quoteState.clientToken,
      }),
    });

    if (!finRes.ok) {
      const errData = await finRes.json().catch(() => ({}));
      // photo_not_found tiene manejo especial (botón "continuar sin foto")
      if (errData.error === 'photo_not_found') {
        quoteState.uploadStatus = 'failed';
        quoteState.uploadError  = errData.error_detail ||
          'La fotografía no llegó al servidor. Puedes reintentar o continuar sin foto.';
        renderResumenCustom(document.getElementById('cot-body'));
        return;
      }
      throw new Error(errData.error || 'No pudimos finalizar tu solicitud.');
    }

    const finData = await finRes.json();
    quoteState.signedReferenceUrl = finData.signed_reference_url || null;
    quoteState.uploadStatus = 'ready';

    // Analítica: custom_quote_created
    if (typeof window.AB_track === 'function') {
      window.AB_track('custom_quote_created', {
        quote_id: quoteState.quoteId,
        metadata: {
          request_code:  quoteState.requestCode,
          has_reference: !!quoteState.signedReferenceUrl,
          source:        'custom_flow',
        },
      });
    }

  } catch (err) {
    quoteState.uploadStatus = 'failed';
    quoteState.uploadError  =
      (err && err.message) ||
      'No pudimos finalizar tu solicitud. Intenta nuevamente.';
    renderResumenCustom(document.getElementById('cot-body'));
    return;
  }

  // ¡Listo! Re-renderizar para mostrar el estado de éxito.
  renderResumenCustom(document.getElementById('cot-body'));
}

/**
 * Acción directa del botón CONTINUAR A WHATSAPP (modo custom).
 * Esta función se llama desde un clic del usuario → window.open no es bloqueado.
 */
function openWhatsAppCustom() {
  // Analítica (keepalive: el navegador puede navegar a WA mientras el fetch termina)
  if (typeof window.AB_track === 'function') {
    window.AB_track('custom_whatsapp_clicked', {
      quote_id: quoteState.quoteId,
      metadata: {
        request_code:  quoteState.requestCode || null,
        has_reference: !!quoteState.signedReferenceUrl,
        source:        'custom_quote',
      },
    }, { keepalive: true });
  }

  const msg = buildCustomMsg();
  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank', 'noopener,noreferrer');

  if (window.AB_analytics) {
    window.AB_analytics.event('cotizador_whatsapp', { mode: 'custom' });
  }
}

/* ══════════════════════════════════════════════════════════════════
   WHATSAPP — FLUJO CATÁLOGO
   ══════════════════════════════════════════════════════════════════ */
function sendWhatsApp() {
  // Solo para modo catálogo (el botón WA del nav está oculto en custom)
  const msg = buildCatalogMsg();

  if (typeof window.AB_track === 'function') {
    const total = quoteState.basePrice + quoteState.extraCharge;
    window.AB_track('whatsapp_clicked', {
      product_code: quoteState.productCode || null,
      product_name: quoteState.productName || null,
      variant_key:  quoteState.size        || null,
      quote_id:     quoteState.quoteId,
      metadata: {
        estimated_total: total,
        source:          'catalog_quote',
      },
    }, { keepalive: true });
  }

  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank', 'noopener,noreferrer');

  if (window.AB_analytics) {
    window.AB_analytics.event('cotizador_whatsapp', { mode: 'catalog' });
  }
}

function buildCatalogMsg() {
  const total = quoteState.basePrice + quoteState.extraCharge;
  const surchargeError = quoteState.isSpecialFlavor && quoteState.surchargeError;
  const lines = [
    '🎂 *Hola, Armony Bakery!*',
    '',
    'Me interesa cotizar el siguiente pastel:',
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
      ? '*Nota:* No pude calcular el recargo automáticamente. Por favor confirmen el precio.'
      : null,
    surchargeError
      ? '*Total estimado:* A confirmar'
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

/**
 * Construye el mensaje de WhatsApp para el flujo custom.
 * Incluye el código AB-COT-XXXXXX y el enlace firmado de la foto si existen.
 */
function buildCustomMsg() {
  const portionLabels = {
    s1:'6-8 porciones', s2:'10-12 porciones', s3:'14-16 porciones',
    s4:'18-20 porciones', s5:'30-35 porciones', s6:'50-55 porciones',
    dp:'Dos pisos (22-75 porciones)', plancha:'1/4 o 1/2 plancha',
  };
  const shapeLabel = {
    redondo:'Redondo', rectangular:'Rectangular', corazon:'Corazón', cuadrado:'Cuadrado',
  }[quoteState.customShape] || quoteState.customShape || 'Por definir';

  const pisoText = quoteState.tiers === 1
    ? '1 piso'
    : `${quoteState.tiers} pisos`;

  const lines = [
    '🎂 *Hola, Armony Bakery!*',
    '',
    '*Solicitud de diseño personalizado*',
    '',
  ];

  if (quoteState.requestCode) lines.push(`*Solicitud:* ${quoteState.requestCode}`);
  if (quoteState.eventDate)   lines.push(`*Fecha del evento:* ${quoteState.eventDate}`);

  lines.push(
    `*Porciones aprox.:* ${portionLabels[quoteState.portionsApprox] || '—'}`,
    `*Forma:* ${shapeLabel}`,
    `*Pisos:* ${pisoText}`,
    `*Cobertura:* ${quoteState.customCoverage || '—'}`,
    `*Bizcocho:* ${quoteState.flavor || '—'}${quoteState.isSpecialFlavor ? ' (especial — cargo adicional)' : ''}`,
    `*Relleno:* ${quoteState.filling || '—'}`,
  );

  if (quoteState.designTheme)  lines.push(`*Tema / estilo:* ${quoteState.designTheme}`);
  if (quoteState.designColors) lines.push(`*Colores:* ${quoteState.designColors}`);
  if (quoteState.comments)     lines.push('', `*Notas:* ${quoteState.comments}`);

  lines.push('');

  if (quoteState.signedReferenceUrl) {
    lines.push('*Foto de referencia:*', quoteState.signedReferenceUrl);
  } else {
    lines.push('*Foto de referencia:* La enviaré directamente por WhatsApp.');
  }

  lines.push('', 'Entiendo que el precio final será confirmado por WhatsApp.', '¡Gracias! 😊');

  return lines.join('\n');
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
