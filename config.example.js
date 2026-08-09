/**
 * ARMONY BAKERY — Ejemplo de configuración del storysite
 * ──────────────────────────────────────────────────────────────────────────────
 * NOTA: Este archivo es solo documentación de referencia.
 *       La configuración real NO está en un archivo separado.
 *
 * La configuración se define como un inline <script> directamente en
 * storysite/catalogo.html, por dos razones:
 *
 *   1. Los ad-blockers bloquean archivos llamados "config.js" por nombre.
 *      Un inline script no puede ser bloqueado por patrón de URL.
 *
 *   2. Estas URLs son públicas (no son secretos), por lo que pueden vivir
 *      en el HTML versionado sin riesgo.
 *
 * ── Cómo actualizar la configuración ──────────────────────────────────────────
 *
 * Abre storysite/catalogo.html y busca el bloque:
 *
 *   window.AB_CONFIG = { ... };
 *
 * Para producción (proyecto ekonqxlbmugbppzyajbz):
 *
 *   window.AB_CONFIG = {
 *     ANALYTICS_ENDPOINT: 'https://ekonqxlbmugbppzyajbz.supabase.co/functions/v1/track-catalog-event',
 *     CREATE_CUSTOM_QUOTE_ENDPOINT:   'https://ekonqxlbmugbppzyajbz.supabase.co/functions/v1/create-custom-quote',
 *     FINALIZE_CUSTOM_QUOTE_ENDPOINT: 'https://ekonqxlbmugbppzyajbz.supabase.co/functions/v1/finalize-custom-quote',
 *     SUPABASE_PUBLIC_URL: 'https://ekonqxlbmugbppzyajbz.supabase.co',
 *     ENV: 'production',
 *   };
 *
 * ── Campos ────────────────────────────────────────────────────────────────────
 *
 *   ANALYTICS_ENDPOINT            URL de track-catalog-event.
 *                                 Si está vacía, los eventos se loguean en consola
 *                                 (solo en ENV: 'development').
 *
 *   CREATE_CUSTOM_QUOTE_ENDPOINT  URL de create-custom-quote (Etapa A).
 *                                 Crea la solicitud draft y devuelve URL firmada
 *                                 de carga directa al bucket privado.
 *
 *   FINALIZE_CUSTOM_QUOTE_ENDPOINT URL de finalize-custom-quote (Etapa C).
 *                                 Verifica el token, confirma el archivo en Storage
 *                                 y devuelve URL firmada de lectura (30 días).
 *
 *   SUPABASE_PUBLIC_URL           URL base del proyecto Supabase. No contiene
 *                                 ninguna clave — es la URL pública del dashboard.
 *
 *   ENV                           'development' → logs en consola
 *                                 'production'  → silencioso
 *
 * ── Secretos que NUNCA van aquí ni en ningún archivo frontend ─────────────────
 *
 *   SUPABASE_SERVICE_ROLE_KEY  → Solo en variables de entorno de la Edge Function.
 *   SUPABASE_ANON_KEY          → No se usa en el storysite.
 *   client_token               → Solo en memoria (quoteState), nunca en localStorage.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 */
