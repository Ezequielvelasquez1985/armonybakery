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
