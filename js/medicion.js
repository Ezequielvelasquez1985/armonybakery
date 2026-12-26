/* ═══════════════════════════════════════════════════════════════
   ARMONY BAKERY — medicion.js  (Google Analytics 4)

   · Google Analytics solo se carga si la persona acepta, y solo en
     armonybakery.com (previews y pruebas no ensucian las estadísticas).
   · No se envían nombres, teléfonos, correos, fotos, textos escritos,
     montos ni códigos de solicitud.
   · Publicidad (Google Ads / Meta) desactivada.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var GA4 = 'G-0B90VW8QE4';
  var CLAVE = 'ab_consent';

  var produccion = ['armonybakery.com', 'www.armonybakery.com'].indexOf(location.hostname) !== -1;
  var idioma = document.documentElement.lang === 'en' ? 'en' : 'es';
  var cargado = false, cola = [], ultimos = {}, unaVez = {};
  window.AB_EVENT_LOG = [];

  function leer() { try { return localStorage.getItem(CLAVE); } catch (e) { return null; } }
  function guardar(v) { try { localStorage.setItem(CLAVE, v); } catch (e) {} }

  function activar() {
    window['ga-disable-' + GA4] = false;
    if (!produccion || cargado) return;
    cargado = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('set', 'user_properties', { site_language: idioma });
    window.gtag('config', GA4, {
      site_language: idioma,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4;
    document.head.appendChild(s);
  }

  function enviar(nombre, datos) {
    if (produccion && window.gtag) window.gtag('event', nombre, datos);
  }

  function medir(nombre, datos, idUnico) {
    datos = datos || {};
    datos.site_language = idioma;
    if (idUnico) {                                   /* una sola vez por cotización */
      if (unaVez[nombre + idUnico]) return;
      unaVez[nombre + idUnico] = true;
    }
    var clave = nombre + '|' + (datos.context || datos.item_id || datos.network || '');
    var ahora = Date.now();
    if (ultimos[clave] && ahora - ultimos[clave] < 1000) return;
    ultimos[clave] = ahora;

    window.AB_EVENT_LOG.push({ event: nombre, params: datos });
    var decision = leer();
    if (decision === 'si') enviar(nombre, datos);
    else if (!decision && cola.length < 20) cola.push([nombre, datos]);
  }

  function decidir(valor) {
    guardar(valor);
    var aviso = document.getElementById('aviso-privacidad');
    if (aviso) aviso.remove();
    if (valor === 'si') {
      activar();
      cola.forEach(function (e) { enviar(e[0], e[1]); });
    } else {
      window['ga-disable-' + GA4] = true;
      document.cookie.split(';').forEach(function (c) {
        var n = c.split('=')[0].trim();
        if (n.indexOf('_ga') !== 0) return;
        ['', '; domain=.armonybakery.com'].forEach(function (d) {
          document.cookie = n + '=; Max-Age=0; path=/' + d;
        });
      });
    }
    cola = [];
  }

  function mostrarAviso() {
    if (document.getElementById('aviso-privacidad')) return;
    var t = idioma === 'en'
      ? { texto: 'We use Google Analytics cookies to understand visits and improve the site.', mas: 'Privacy', si: 'Accept', no: 'Decline', label: 'Cookie notice' }
      : { texto: 'Usamos cookies de Google Analytics para conocer las visitas y mejorar el sitio.', mas: 'Privacidad', si: 'Aceptar', no: 'Rechazar', label: 'Aviso de cookies' };
    var d = document.createElement('div');
    d.id = 'aviso-privacidad';
    d.className = 'aviso-privacidad';
    d.setAttribute('role', 'region');
    d.setAttribute('aria-label', t.label);
    d.innerHTML = '<p>' + t.texto + ' <a href="privacidad.html' + (idioma === 'en' ? '#en' : '') + '">' + t.mas + '</a></p>' +
      '<div><button type="button" data-consent="no">' + t.no + '</button>' +
      '<button type="button" data-consent="si">' + t.si + '</button></div>';
    document.body.appendChild(d);
  }

  function zona(el) {
    if (el.closest('.whatsapp-fab')) return 'boton_flotante';
    if (el.closest('footer')) return 'pie';
    if (el.closest('.mobile-menu')) return 'menu_movil';
    if (el.closest('nav')) return 'barra';
    var s = el.closest('section[id], div[id]');
    return s ? s.id : 'pagina';
  }

  /* Un solo escuchador de clics para toda la página. */
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var boton = e.target.closest('[data-consent]');
    if (boton) { decidir(boton.getAttribute('data-consent')); return; }
    var el = e.target.closest('a[href], [data-cargar-mapa], [data-ver-video]');
    if (!el) return;
    var href = el.getAttribute('href') || '';
    var datos = { context: zona(el) };
    var red = /instagram\.com/.test(href) ? 'instagram' : /facebook\.com/.test(href) ? 'facebook' : '';
    if (el.dataset.track === 'menu') medir('menu_click', datos);
    else if (el.dataset.track === 'idioma') medir('language_switch', { context: el.getAttribute('hreflang') });
    else if (href.indexOf('wa.me/') !== -1) medir('whatsapp_click', datos);
    else if (/google\.com\/maps|maps\.app\.goo\.gl/.test(href)) medir('directions_click', datos);
    else if (red) medir('social_click', { context: datos.context, network: red });
    else if (href.indexOf('tel:') === 0) medir('phone_click', datos);
    else if (el.hasAttribute('data-cargar-mapa')) medir('map_view', datos);
    else if (el.hasAttribute('data-ver-video')) medir('visit_video', datos);
  }, true);

  /* Cotizador y catálogo: se reutilizan los eventos que ya existen. */
  var MAPA = {
    product_opened: 'view_item', quote_started: 'quote_start', quote_completed: 'quote_complete',
    whatsapp_clicked: 'quote_whatsapp', custom_whatsapp_clicked: 'quote_whatsapp',
    custom_quote_created: 'quote_request_created'
  };
  var original = window.AB_track;
  if (typeof original === 'function') {
    window.AB_track = function (evento, payload, opts) {
      try {
        if (MAPA[evento]) {
          var p = payload || {}, datos = {};
          if (p.product_code) datos.item_id = p.product_code;
          if (p.product_name) datos.item_name = p.product_name;   /* nombre del catálogo */
          var unico = (evento === 'quote_started' || evento === 'quote_completed') ? p.quote_id : null;
          medir(MAPA[evento], datos, unico);
        }
      } catch (err) { /* la medición nunca interrumpe la página */ }
      return original(evento, payload, opts);
    };
  }

  window.AB_medir = medir;
  window.AB_consentimiento = { decidir: decidir, leer: leer };

  var previa = leer();
  if (previa === 'si') activar();
  else if (!previa && !document.body.hasAttribute('data-sin-aviso')) mostrarAviso();
})();
