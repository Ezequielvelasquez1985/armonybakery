/* ═══════════════════════════════════════════════════════════════
   ARMONY BAKERY — catalogo.js
   Catálogo dinámico: fetch productos.json, filtros, búsqueda,
   modal de producto con selección de variante
   ═══════════════════════════════════════════════════════════════ */

'use strict';

// WA_NUMBER definido en cotizador.js (cargado antes)

let CATALOG = null;        // datos cargados
let filteredProducts = []; // resultado filtrado actual

/* ── FILTROS ACTIVOS ────────────────────────────────────────────── */
const filters = {
  coleccion: '',
  forma:     '',
  pisos:     '',
  busqueda:  '',
  precioMax: Infinity,   // Infinity = sin límite de precio
  orden:     'default',
};

/* ── INIT ─────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', async () => {
  // El catálogo puede estar en index.html (sección mini) o en catalogo.html (completo)
  const grid = document.querySelector('[data-catalog-grid]');
  if (!grid) return;

  CATALOG = await loadCatalog();
  if (!CATALOG) {
    grid.innerHTML = '<p class="catalog-empty">No se pudo cargar el catálogo.</p>';
    return;
  }

  initFilters();
  applyFilters();
  initProductModal();
});

/* ── CARGA DE DATOS ──────────────────────────────────────────────── */
async function loadCatalog() {
  // Fallback para file:// (Chrome bloquea fetch en ese protocolo)
  if (window.ARMONY_PRODUCTOS) return window.ARMONY_PRODUCTOS;
  try {
    const res = await fetch('data/productos.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('[Catálogo] Error al cargar productos.json:', err);
    return null;
  }
}

/* ── INICIALIZAR FILTROS ─────────────────────────────────────────── */
function initFilters() {
  if (!CATALOG) return;

  // Poblar selects dinámicamente
  populateSelect('filter-coleccion', CATALOG.colecciones?.map(c => c.id) || []);
  populateSelect('filter-forma',     [...new Set(CATALOG.productos.map(p => p.forma).filter(Boolean))]);
  populateSelect('filter-pisos',     [...new Set(CATALOG.productos.map(p => p.pisos).filter(Boolean))]);

  // Event listeners
  bindFilter('filter-coleccion', v => { filters.coleccion = v; });
  bindFilter('filter-forma',     v => { filters.forma = v; });
  bindFilter('filter-pisos',     v => { filters.pisos = String(v); });
  bindFilter('filter-orden',     v => { filters.orden = v; });

  const searchInput = document.getElementById('catalog-search');
  if (searchInput) {
    searchInput.addEventListener('input', debounce(e => {
      filters.busqueda = e.target.value.trim().toLowerCase();
      applyFilters();
    }, 220));
  }

  const resetBtn = document.getElementById('catalog-reset');
  if (resetBtn) resetBtn.addEventListener('click', resetFilters);

  // Rango de precio: se calcula con los precios reales del catálogo
  ajustarRangoPrecio();

  const priceRange = document.getElementById('filter-precio');
  const priceLabel = document.getElementById('filter-precio-label');
  if (priceRange) {
    priceRange.addEventListener('input', () => {
      const valor = parseInt(priceRange.value, 10);
      filters.precioMax = valor >= Number(priceRange.max) ? Infinity : valor;
      if (priceLabel) priceLabel.textContent = `Hasta $${valor}`;
      applyFilters();
    });
  }
}

function populateSelect(id, options) {
  const sel = document.getElementById(id);
  if (!sel) return;
  options.forEach(val => {
    const opt = document.createElement('option');
    opt.value = val;
    opt.textContent = formatLabel(val);
    sel.appendChild(opt);
  });
}

function bindFilter(id, setter) {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('change', () => {
    setter(el.value);
    applyFilters();
  });
}

function resetFilters() {
  filters.coleccion = '';
  filters.forma     = '';
  filters.pisos     = '';
  filters.busqueda  = '';
  filters.precioMax = Infinity;
  filters.orden     = 'default';

  ['filter-coleccion','filter-forma','filter-pisos','filter-orden'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.selectedIndex = 0;   // primera opción: "Todas" / "Por defecto"
  });
  const searchInput = document.getElementById('catalog-search');
  if (searchInput) searchInput.value = '';
  const priceRange = document.getElementById('filter-precio');
  if (priceRange) priceRange.value = priceRange.max;
  const priceLabel = document.getElementById('filter-precio-label');
  if (priceLabel && priceRange) priceLabel.textContent = `Hasta $${priceRange.max}`;

  applyFilters();
}

function ajustarRangoPrecio() {
  const range = document.getElementById('filter-precio');
  if (!range) return;
  const precios = CATALOG.productos
    .filter(p => p.publicado !== false)
    .map(getMinPrice)
    .filter(p => p !== null);
  if (!precios.length) return;

  const paso = Number(range.step) || 5;
  const min = Math.floor(Math.min(...precios) / paso) * paso;   // nunca por encima del más barato
  const max = Math.ceil(Math.max(...precios) / paso) * paso;
  range.min = min;
  range.max = max;
  range.value = max;

  const textos = { 'filter-precio-label': `Hasta $${max}`, 'filter-precio-min': `$${min}`, 'filter-precio-tope': `$${max}` };
  Object.entries(textos).forEach(([id, texto]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = texto;
  });
}

/* ── FILTRAR Y ORDENAR ───────────────────────────────────────────── */
function applyFilters() {
  if (!CATALOG) return;

  let productos = CATALOG.productos.filter(p => p.publicado !== false);

  if (filters.coleccion) productos = productos.filter(p => p.coleccion === filters.coleccion);
  if (filters.forma)     productos = productos.filter(p => p.forma === filters.forma);
  if (filters.pisos)     productos = productos.filter(p => String(p.pisos) === filters.pisos);
  if (filters.busqueda) {
    const q = filters.busqueda;
    productos = productos.filter(p =>
      p.nombre?.toLowerCase().includes(q) ||
      p.descripcion?.toLowerCase().includes(q) ||
      p.etiquetas?.some(t => t.toLowerCase().includes(q)) ||
      p.coleccion?.toLowerCase().includes(q)
    );
  }

  // Precio máximo (primer precio de variante)
  if (Number.isFinite(filters.precioMax)) {
    productos = productos.filter(p => {
      const minPrice = getMinPrice(p);
      return minPrice === null || minPrice <= filters.precioMax;
    });
  }

  // Ordenar
  switch (filters.orden) {
    case 'precio-asc':  productos.sort((a,b) => (getMinPrice(a)||0) - (getMinPrice(b)||0)); break;
    case 'precio-desc': productos.sort((a,b) => (getMinPrice(b)||0) - (getMinPrice(a)||0)); break;
    case 'nombre':      productos.sort((a,b) => a.nombre.localeCompare(b.nombre, 'es')); break;
    default: break; // orden JSON
  }

  filteredProducts = productos;
  renderGrid(productos);
  updateResultCount(productos.length);
}

function getMinPrice(producto) {
  const variantes = producto.variantes || [];
  if (!variantes.length) return null;
  const prices = variantes.map(v => v.precio).filter(p => typeof p === 'number');
  return prices.length ? Math.min(...prices) : null;
}

/* ── RENDERIZAR GRID ─────────────────────────────────────────────── */
function renderGrid(productos) {
  const grid = document.querySelector('[data-catalog-grid]');
  if (!grid) return;

  if (!productos.length) {
    grid.innerHTML = `
      <div class="catalog-empty">
        <p>No encontramos pasteles con esos filtros.</p>
        <button class="btn btn-outline" onclick="document.getElementById('catalog-reset').click()">Limpiar filtros</button>
      </div>`;
    return;
  }

  grid.innerHTML = productos.map((p, i) => renderProductCard(p, i)).join('');

  // Event listeners para abrir modal
  grid.querySelectorAll('[data-product-id]').forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.dataset.productId, 10);
      const producto = CATALOG.productos.find(p => p.id === id);
      if (producto) openProductModal(producto);
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
    });
  });
}

/* Derivados WebP responsivos (tools/optimize-images.mjs): x.webp -> x-480.webp / x-800.webp */
function imgSrcset(src) {
  const m = /^(assets\/images\/catalogo\/cake-\d+)\.webp$/.exec(src || '');
  return m ? `${m[1]}-480.webp 480w, ${m[1]}-800.webp 800w, ${m[1]}.webp 1122w` : '';
}

function renderProductCard(p, idx = 99) {
  const minPrice = getMinPrice(p);
  const priceStr = minPrice !== null ? `Desde $${minPrice}` : 'Consultar precio';
  const imgSrc   = p.imagen || 'images/placeholder.jpg';
  const isHighlight = p.destacado ? 'producto-card--highlight' : '';
  const tag = p.etiquetas?.[0] || '';

  return `
    <article class="producto-card ${isHighlight}" role="button" tabindex="0"
             data-product-id="${p.id}" aria-label="Ver detalles de ${p.nombre}">
      <div class="producto-card__img-wrap">
        <img src="${imgSrc}"${imgSrcset(imgSrc) ? ` srcset="${imgSrcset(imgSrc)}" sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"` : ''}
             alt="${p.nombre}" ${idx < 4 ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'} width="400" height="400"
             onerror="this.removeAttribute('srcset');this.src='images/placeholder.jpg'">
        ${tag ? `<span class="producto-card__tag">${formatLabel(tag)}</span>` : ''}
        ${p.destacado ? '<span class="producto-card__badge">Destacado</span>' : ''}
      </div>
      <div class="producto-card__body">
        <h3 class="producto-card__name">${p.nombre}</h3>
        ${p.descripcion ? `<p class="producto-card__desc">${p.descripcion}</p>` : ''}
        <div class="producto-card__footer">
          <span class="producto-card__price">${priceStr}</span>
          <button class="btn btn-sm btn-primary" aria-label="Cotizar ${p.nombre}">
            <i data-lucide="message-circle" aria-hidden="true"></i> Cotizar
          </button>
        </div>
      </div>
    </article>`;
}

function updateResultCount(count) {
  const el = document.getElementById('catalog-count');
  if (el) el.textContent = `${count} ${count === 1 ? 'pastel' : 'pasteles'}`;
}

/* ── MODAL DE PRODUCTO ───────────────────────────────────────────── */
function initProductModal() {
  const overlay = document.getElementById('product-modal-overlay');
  const closeBtn = document.getElementById('product-modal-close');
  if (!overlay) return;

  overlay.addEventListener('click', e => { if (e.target === overlay) closeProductModal(); });
  if (closeBtn) closeBtn.addEventListener('click', closeProductModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeProductModal();
  });
}

function openProductModal(producto) {
  const overlay = document.getElementById('product-modal-overlay');
  if (!overlay) return;

  // Rellenar contenido del modal
  fillModal(producto);

  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  // ── Analítica: product_opened ─────────────────────────────────
  if (typeof window.AB_track === 'function') {
    window.AB_track('product_opened', {
      product_code:    producto.codigo || null,
      product_name:    producto.nombre || null,
      collection_name: producto.coleccion || null,
    });
  }
}

function closeProductModal() {
  const overlay = document.getElementById('product-modal-overlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function fillModal(producto) {
  const modal = document.getElementById('product-modal');
  if (!modal) return;

  const imgSrc = producto.imagen || 'images/placeholder.jpg';
  const minPrice = getMinPrice(producto);

  // Imagen
  const img = modal.querySelector('.modal-img');
  if (img) {
    const ss = imgSrcset(imgSrc);
    if (ss) { img.srcset = ss; img.sizes = '(max-width: 640px) 100vw, 480px'; } else { img.removeAttribute('srcset'); }
    img.src = imgSrc;
    img.alt = producto.nombre;
    img.onerror = () => { img.removeAttribute('srcset'); img.src = 'images/placeholder.jpg'; };
  }

  // Nombre
  const nameEl = modal.querySelector('.modal-name');
  if (nameEl) nameEl.textContent = producto.nombre;

  // Descripción
  const descEl = modal.querySelector('.modal-desc');
  if (descEl) descEl.textContent = producto.descripcion || '';

  // Precio base
  const priceEl = modal.querySelector('.modal-price');
  if (priceEl) priceEl.textContent = minPrice !== null ? `Desde $${minPrice}` : 'Consultar precio';

  // Porciones / detalles
  const detailEl = modal.querySelector('.modal-details');
  if (detailEl) {
    const rows = [];
    if (producto.forma)     rows.push(`<span><strong>Forma:</strong> ${formatLabel(producto.forma)}</span>`);
    if (producto.pisos)     rows.push(`<span><strong>Pisos:</strong> ${producto.pisos}</span>`);
    if (producto.tiempoAnticipacion) rows.push(`<span><strong>Anticipación:</strong> ${producto.tiempoAnticipacion}</span>`);
    detailEl.innerHTML = rows.join('');
  }

  // Variantes
  renderVariantes(modal, producto);

  // Botón WhatsApp
  const waBtn = modal.querySelector('[data-modal-wa]');
  if (waBtn) {
    waBtn.onclick = () => sendProductWhatsApp(producto, getSelectedVariant(modal));
  }

  // Botón Cotizador — pasa producto y variante seleccionada al cotizador
  const cotBtn = modal.querySelector('[data-open-cotizador]');
  if (cotBtn) {
    cotBtn.onclick = () => {
      const variant = getSelectedVariant(modal);
      closeProductModal();
      if (window.openCotizador) {
        window.openCotizador({ mode: 'catalog', product: producto, variant });
      }
    };
  }
}

/* ── VARIANTES ────────────────────────────────────────────────────── */
function renderVariantes(modal, producto) {
  const container = modal.querySelector('.modal-variantes');
  if (!container) return;

  const variantes = producto.variantes || [];
  if (!variantes.length) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = `
    <label class="modal-variante-label">Tamaño / variante</label>
    <div class="modal-variante-grid">
      ${variantes.map((v, i) => `
        <button class="modal-variante-btn ${i === 0 ? 'selected' : ''}"
                data-variante-idx="${i}"
                data-price="${v.precio || ''}"
                aria-pressed="${i === 0}">
          <span class="var-size">${v.tamano || v.nombre || v.tamanoKey || ''}</span>
          ${v.porciones ? `<span class="var-porciones">${v.porciones}</span>` : ''}
          ${v.precio ? `<span class="var-price">$${v.precio}</span>` : ''}
        </button>
      `).join('')}
    </div>`;

  // Actualizar precio al seleccionar variante
  container.querySelectorAll('.modal-variante-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.modal-variante-btn').forEach(b => {
        b.classList.remove('selected');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('selected');
      btn.setAttribute('aria-pressed', 'true');

      const price = btn.dataset.price;
      const priceEl = modal.querySelector('.modal-price');
      if (priceEl && price) priceEl.textContent = `$${price}`;

      // ── Analítica: variant_selected ───────────────────────────
      if (typeof window.AB_track === 'function') {
        const sizeText = btn.querySelector('.var-size')?.textContent?.trim() || '';
        window.AB_track('variant_selected', {
          product_code: producto.codigo || null,
          product_name: producto.nombre || null,
          variant_key:  sizeText,
          metadata: {
            base_price:  price ? parseFloat(price) : null,
            coverage:    (producto.variantes || [])[parseInt(btn.dataset.varianteIdx, 10)]?.cobertura || null,
          },
        });
      }
    });
  });
}

function getSelectedVariant(modal) {
  const btn = modal.querySelector('.modal-variante-btn.selected');
  if (!btn) return null;
  return {
    idx:   parseInt(btn.dataset.varianteIdx, 10),
    price: btn.dataset.price,
    size:  btn.querySelector('.var-size')?.textContent || '',
  };
}

/* ── WHATSAPP PRODUCTO ────────────────────────────────────────────── */
function sendProductWhatsApp(producto, variant) {
  const varStr = variant?.size ? ` (${variant.size})` : '';
  const priceStr = variant?.price ? ` — $${variant.price}` : '';
  const msg = [
    `🎂 *Hola Armony Bakery!* Me interesa este producto:`,
    '',
    `*${producto.nombre}*${varStr}${priceStr}`,
    producto.descripcion || '',
    '',
    '¿Pueden confirmarme disponibilidad y precio? ¡Gracias! 😊',
  ].filter(Boolean).join('\n');

  // ── Analítica: whatsapp_clicked (modal de producto) ───────────
  // keepalive: true — el fetch debe completarse aunque la página navegue.
  if (typeof window.AB_track === 'function') {
    window.AB_track('whatsapp_clicked', {
      product_code: producto.codigo || null,
      product_name: producto.nombre || null,
      variant_key:  variant?.size || null,
      metadata: {
        estimated_total: variant?.price ? parseFloat(variant.price) : null,
        source:          'product_modal',
      },
    }, { keepalive: true });
  }

  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

/* ── HELPERS ─────────────────────────────────────────────────────── */
// Valores internos sin tilde ni ñ que se muestran al público
const ETIQUETAS = { cumpleanos: 'Cumpleaños' };

function formatLabel(str) {
  if (str === null || str === undefined || str === '') return '';
  const s = String(str);
  if (ETIQUETAS[s]) return ETIQUETAS[s];
  return s.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

function debounce(fn, ms) {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms); };
}
