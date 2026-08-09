/* ═══════════════════════════════════════════════════════════════
   ARMONY BAKERY — analytics.js  (Fase 1)
   Registro silencioso de eventos de catálogo B2C.
   No bloquea navegación ni cotizador. Falla en silencio.
   ─────────────────────────────────────────────────────────────
   Eventos autorizados:
     product_opened    · variant_selected  · quote_started
     quote_completed   · whatsapp_clicked
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Eventos autorizados ───────────────────────────────────── */
  var EVENTS = {
    PRODUCT_OPENED:   'product_opened',
    VARIANT_SELECTED: 'variant_selected',
    QUOTE_STARTED:    'quote_started',
    QUOTE_COMPLETED:  'quote_completed',
    WHATSAPP_CLICKED: 'whatsapp_clicked',
  };

  var ALLOWED_EVENTS = Object.values(EVENTS);

  /* ── Identificador anónimo de sesión ───────────────────────── */
  function getSessionId() {
    var KEY = 'ab_sid';
    var id = sessionStorage.getItem(KEY);
    if (!id) {
      id = (typeof crypto !== 'undefined' && crypto.randomUUID)
        ? crypto.randomUUID()
        : 'sid-' + Date.now() + '-' + Math.random().toString(36).slice(2);
      sessionStorage.setItem(KEY, id);
    }
    return id;
  }

  /* ── Deduplicación ─────────────────────────────────────────── */

  // product_opened: solo un registro por producto cada 2 segundos.
  // Aperturas legítimas posteriores sí se registran.
  var _recentOpens = {}; // productCode → timestamp

  // quote_completed: una sola vez por quoteId (aunque el usuario
  // avance y retroceda hasta el resumen varias veces).
  var _completedQuotes = {}; // quoteId → true

  /* ── Función principal de seguimiento ─────────────────────── */
  function trackCatalogEvent(eventName, payload, opts) {
    try {
      opts = opts || {};

      if (ALLOWED_EVENTS.indexOf(eventName) === -1) {
        _dev('Evento no autorizado, ignorado:', eventName);
        return;
      }

      /* Dedup — product_opened */
      if (eventName === EVENTS.PRODUCT_OPENED && payload && payload.product_code) {
        var now = Date.now();
        var last = _recentOpens[payload.product_code] || 0;
        if (now - last < 2000) {
          _dev('product_opened deduplicado para', payload.product_code);
          return;
        }
        _recentOpens[payload.product_code] = now;
      }

      /* Dedup — quote_completed */
      if (eventName === EVENTS.QUOTE_COMPLETED && payload && payload.quote_id) {
        if (_completedQuotes[payload.quote_id]) {
          _dev('quote_completed ya registrado para quoteId', payload.quote_id);
          return;
        }
        _completedQuotes[payload.quote_id] = true;
      }

      /* Construir cuerpo del evento */
      var body = {
        event_name:  eventName,
        session_id:  getSessionId(),
        page_path:   window.location.pathname || '/',
      };

      /* Copiar campos permitidos del payload (whitelist explícita) */
      var allowed = [
        'product_code', 'product_name', 'collection_name',
        'variant_key', 'quote_id', 'metadata',
      ];
      if (payload) {
        allowed.forEach(function (k) {
          if (payload[k] !== undefined && payload[k] !== null) {
            body[k] = payload[k];
          }
        });
      }

      var endpoint = window.AB_CONFIG && window.AB_CONFIG.ANALYTICS_ENDPOINT;

      if (!endpoint) {
        _dev(eventName, body);
        return;
      }

      fetch(endpoint, {
        method:    'POST',
        headers:   { 'Content-Type': 'application/json' },
        body:      JSON.stringify(body),
        keepalive: !!opts.keepalive,
      }).catch(function (err) {
        _dev('Error de red al enviar evento:', err && err.message);
      });

    } catch (err) {
      /* Nunca lanzar excepción al resto de la página */
      _dev('Error interno en analytics.js:', err && err.message);
    }
  }

  /* ── Logger de desarrollo (solo cuando ENV=development) ────── */
  function _dev() {
    if (window.AB_CONFIG && window.AB_CONFIG.ENV === 'development') {
      var args = Array.prototype.slice.call(arguments);
      args.unshift('[AB Analytics]');
      console.debug.apply(console, args);
    }
  }

  /* ── Exportar al scope global ──────────────────────────────── */
  window.AB_track  = trackCatalogEvent;
  window.AB_EVENTS = EVENTS;

  /* Exponer getSessionId para que cotizador.js pueda incluirlo
     en el quoteState sin reimplementarlo. */
  window.AB_getSessionId = getSessionId;

  _dev('analytics.js cargado. Sesión:', getSessionId());

}());
