/* ═══════════════════════════════════════════════════════════════════════════
   ARMONY BAKERY — setup.js
   Única fuente de configuración de endpoints compartida por index.html
   y catalogo.html.  Cargado de forma síncrona (sin defer/async) antes de
   analytics.js y cotizador.js para que ambos encuentren window.AB_CONFIG.

   No contiene ningún secreto: solo URLs públicas de Edge Functions.
   ═══════════════════════════════════════════════════════════════════════════ */
window.AB_CONFIG = {
  /* Analítica del catálogo (Fase 1) */
  ANALYTICS_ENDPOINT:             'https://ekonqxlbmugbppzyajbz.supabase.co/functions/v1/track-catalog-event',
  /* Cotización personalizada con fotografía (Sprint 39 — Fase 2) */
  CREATE_CUSTOM_QUOTE_ENDPOINT:   'https://ekonqxlbmugbppzyajbz.supabase.co/functions/v1/create-custom-quote',
  FINALIZE_CUSTOM_QUOTE_ENDPOINT: 'https://ekonqxlbmugbppzyajbz.supabase.co/functions/v1/finalize-custom-quote',
  SUPABASE_PUBLIC_URL:            'https://ekonqxlbmugbppzyajbz.supabase.co',
  ENV: 'production',
};

/* ═══════════════════════════════════════════════════════════════════════════
   AISLAMIENTO DE ENTORNOS (preview / desarrollo)
   Solo armonybakery.com y www.armonybakery.com hablan con Supabase de
   producción. En cualquier otro host (previews de Vercel, localhost, etc.)
   se intercepta fetch() hacia Supabase y se responde con una simulación
   local: no sale ninguna petición real, no se escribe en base de datos ni
   se invocan las Edge Functions de producción.
   Ver: log en consola con prefijo "[AB MOCK]".
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  var PROD_HOSTS = ['armonybakery.com', 'www.armonybakery.com'];
  if (PROD_HOSTS.indexOf(location.hostname) !== -1) return;

  window.AB_CONFIG.ENV = 'preview-mock';
  window.AB_MOCK_LOG = [];

  var realFetch = window.fetch.bind(window);
  var SB_HOST = 'supabase.co';
  var MOCK_UPLOAD = 'https://mock.armony.invalid/upload';

  function json(status, body) {
    return new Response(JSON.stringify(body), {
      status: status, headers: { 'Content-Type': 'application/json' }
    });
  }
  function uid() {
    return 'mock-' + Math.random().toString(16).slice(2, 10);
  }

  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    var isSb   = url.indexOf(SB_HOST) !== -1;
    var isMock = url.indexOf(MOCK_UPLOAD) === 0;
    if (!isSb && !isMock) return realFetch(input, init);

    var body = null;
    try { body = init && typeof init.body === 'string' ? JSON.parse(init.body) : null; } catch (e) {}
    var entry = { t: new Date().toISOString(), method: method, url: url, body: body };
    window.AB_MOCK_LOG.push(entry);
    console.info('[AB MOCK]', method, url, body || '');

    if (isMock) return Promise.resolve(new Response('', { status: 200 }));
    if (url.indexOf('/track-catalog-event') !== -1) {
      return Promise.resolve(json(200, { ok: true, mock: true }));
    }
    if (url.indexOf('/create-custom-quote') !== -1) {
      var n = String(Math.floor(Math.random() * 9000) + 1000);
      return Promise.resolve(json(200, {
        request_id: uid(), request_code: 'MOCK-' + n, client_token: uid(),
        storage_path: 'mock/' + uid() + '.jpg',
        signed_upload_url: body && body.has_photo ? MOCK_UPLOAD : null,
        mock: true
      }));
    }
    if (url.indexOf('/finalize-custom-quote') !== -1) {
      return Promise.resolve(json(200, { ok: true, signed_reference_url: null, mock: true }));
    }
    /* Cualquier otra llamada a Supabase: bloqueada */
    return Promise.resolve(json(200, { ok: true, mock: true, blocked: true }));
  };
})();
