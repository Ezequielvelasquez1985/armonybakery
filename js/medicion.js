/* ═══════════════════════════════════════════════════════════════
   ARMONY BAKERY — medicion.js
   Medición comercial: menú, WhatsApp, cómo llegar, idioma y cotizador.

   PARA ACTIVAR: escribir los identificadores aquí abajo. Mientras estén
   vacíos no se carga nada externo ni se crea ninguna cookie.
   Solo mide en armonybakery.com (las previews no ensucian los datos).
   No envía nombres, teléfonos, textos escritos ni códigos de solicitud.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var IDS = {
    ga4:       '',   // p. ej. 'G-XXXXXXXXXX'
    metaPixel: '',   // p. ej. '123456789012345'
    googleAds: '',   // p. ej. 'AW-123456789'
    adsLabels: { whatsapp_click: '', quote_whatsapp: '', directions_click: '' }
  };
  var META = {
    whatsapp_click: 'Contact', quote_whatsapp: 'Lead', directions_click: 'FindLocation',
    menu_click: 'ViewContent', product_view: 'ViewContent'
  };

  var produccion = ['armonybakery.com', 'www.armonybakery.com'].indexOf(location.hostname) !== -1;
  var idioma = document.documentElement.lang === 'en' ? 'en' : 'es';
  window.dataLayer = window.dataLayer || [];
  window.AB_EVENT_LOG = [];

  function cargar(src) {
    var s = document.createElement('script');
    s.async = true; s.src = src;
    document.head.appendChild(s);
  }

  if (produccion && (IDS.ga4 || IDS.googleAds)) {
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    var opciones = { allow_google_signals: false, allow_ad_personalization_signals: false };
    if (IDS.ga4) window.gtag('config', IDS.ga4, opciones);
    if (IDS.googleAds) window.gtag('config', IDS.googleAds, opciones);
    cargar('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(IDS.ga4 || IDS.googleAds));
  }
  if (produccion && IDS.metaPixel) {
    var fbq = window.fbq = function () {
      fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
    };
    fbq.queue = []; fbq.loaded = true; fbq.version = '2.0'; window._fbq = fbq;
    fbq('init', IDS.metaPixel);
    fbq('track', 'PageView');
    cargar('https://connect.facebook.net/en_US/fbevents.js');
  }

  /* Un mismo evento repetido en menos de 1 segundo cuenta una sola vez. */
  var ultimos = {};
  function medir(nombre, datos) {
    datos = datos || {};
    datos.site_language = idioma;
    var clave = nombre + '|' + (datos.context || datos.product_code || '');
    var ahora = Date.now();
    if (ultimos[clave] && ahora - ultimos[clave] < 1000) return;
    ultimos[clave] = ahora;

    window.AB_EVENT_LOG.push({ event: nombre, params: datos });
    if (!produccion) return;
    if (window.gtag) {
      window.gtag('event', nombre, datos);
      var label = IDS.adsLabels[nombre];
      if (IDS.googleAds && label) window.gtag('event', 'conversion', { send_to: IDS.googleAds + '/' + label });
    }
    if (window.fbq) {
      if (META[nombre]) window.fbq('track', META[nombre]);
      else window.fbq('trackCustom', nombre);
    }
  }

  function zona(el) {
    if (el.closest('.whatsapp-fab')) return 'boton_flotante';
    if (el.closest('footer')) return 'pie';
    if (el.closest('.mobile-menu')) return 'menu_movil';
    if (el.closest('nav')) return 'barra';
    var s = el.closest('section[id], div[id]');
    return s ? s.id : 'pagina';
  }

  /* Enlaces: un solo escuchador para toda la página. */
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('a[href], [data-cargar-mapa], [data-ver-video]');
    if (!el) return;
    var href = el.getAttribute('href') || '';
    var datos = { context: zona(el) };
    if (el.dataset.track === 'menu') medir('menu_click', datos);
    else if (el.dataset.track === 'idioma') medir('language_switch', { context: el.getAttribute('hreflang') });
    else if (href.indexOf('wa.me/') !== -1) medir('whatsapp_click', datos);
    else if (/google\.com\/maps|maps\.app\.goo\.gl/.test(href)) medir('directions_click', datos);
    else if (href.indexOf('tel:') === 0) medir('phone_click', datos);
    else if (el.hasAttribute('data-cargar-mapa')) medir('map_view', datos);
    else if (el.hasAttribute('data-ver-video')) medir('visit_video', datos);
  }, true);

  /* Cotizador y catálogo: se reutilizan los eventos que ya existen. */
  var MAPA = {
    product_opened: 'product_view', quote_started: 'quote_start', quote_completed: 'quote_complete',
    whatsapp_clicked: 'quote_whatsapp', custom_whatsapp_clicked: 'quote_whatsapp',
    custom_quote_created: 'quote_request_created'
  };
  var original = window.AB_track;
  if (typeof original === 'function') {
    window.AB_track = function (evento, payload, opts) {
      try {
        if (MAPA[evento]) {
          var p = payload || {};
          var datos = {};
          if (p.product_code) datos.product_code = p.product_code;
          if (p.quote_id) datos.context = p.quote_id.slice(0, 8);
          medir(MAPA[evento], datos);
        }
      } catch (err) { /* la medición nunca interrumpe la página */ }
      return original(evento, payload, opts);
    };
  }
  window.AB_medir = medir;
})();
