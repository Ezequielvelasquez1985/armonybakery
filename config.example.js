/**
 * ARMONY BAKERY — Ejemplo de configuración de analítica
 * ──────────────────────────────────────────────────────────────────────────────
 * NOTA: Este archivo es solo documentación de referencia.
 *       La configuración real NO está en un archivo separado.
 *
 * La configuración se define como un inline <script> directamente en
 * storysite/catalogo.html (línea ~299), por dos razones:
 *
 *   1. Los ad-blockers bloquean archivos llamados "config.js" por nombre.
 *      Un inline script no puede ser bloqueado por patrón de URL.
 *
 *   2. ANALYTICS_ENDPOINT no es un secreto (es una URL pública),
 *      por lo que puede vivir en el HTML versionado sin riesgo.
 *
 * ── Cómo actualizar la configuración ──────────────────────────────────────────
 *
 * Abre storysite/catalogo.html y busca el bloque:
 *
 *   window.AB_CONFIG = {
 *     ANALYTICS_ENDPOINT: '',
 *     ENV: 'development',
 *   };
 *
 * Para producción, reemplázalo con:
 *
 *   window.AB_CONFIG = {
 *     ANALYTICS_ENDPOINT: 'https://ekonqxlbmugbppzyajbz.supabase.co/functions/v1/track-catalog-event',
 *     ENV: 'production',
 *   };
 *
 * ── Campos ────────────────────────────────────────────────────────────────────
 *
 *   ANALYTICS_ENDPOINT  URL completa de la Edge Function de Supabase.
 *                       Si está vacía (''), los eventos se loguean en consola
 *                       (solo en ENV: 'development') y no se envían al servidor.
 *
 *   ENV                 'development' → logs en consola + modo verbose en analytics.js
 *                       'production'  → silencioso; solo envía al endpoint.
 *
 * ── Secretos que NUNCA van aquí ni en ningún archivo frontend ─────────────────
 *
 *   SUPABASE_SERVICE_ROLE_KEY  → Solo en variables de entorno de la Edge Function.
 *   SUPABASE_ANON_KEY          → No se usa en el storysite (no hay cliente Supabase JS aquí).
 *
 * ─────────────────────────────────────────────────────────────────────────────
 */
