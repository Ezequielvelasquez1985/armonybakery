# Arquitectura de medición — Armony Bakery Website

Documento de preparación. No hay dashboard construido ni servicios contratados.

## Fuentes de datos
| Fuente | Qué aporta | Estado |
|---|---|---|
| Google Analytics 4 (G-0B90VW8QE4) | Visitas, origen, UTM, dispositivo, idioma, clics e intención | Implementado; recepción pendiente de publicar |
| Supabase (cotizador y catálogo) | Cotizaciones, solicitudes de diseño, producto consultado | Ya existía |
| Google Search Console | Búsquedas, clics e impresiones en Google | Etiqueta lista; verificación pendiente de publicar |
| Perfil de Empresa de Google | Llamadas, indicaciones, vistas en Maps | Fuera de este cambio |
| App de operaciones (pedidos) | Ventas reales | No conectada con la web |

## Eventos de GA4
Todos llevan `site_language`. El tipo de dispositivo lo registra GA4 solo.
`context` indica la zona de la página donde se hizo clic.

| Evento | Cuándo | Parámetros |
|---|---|---|
| page_view | Carga de página (incluye UTM en la URL) | automático |
| view_item | Se abre un producto | item_id, item_name |
| menu_click | Clic al menú digital | context |
| quote_start | Se abre el cotizador | item_id, item_name |
| quote_complete | Se completa la cotización | item_id, item_name |
| quote_request_created | Solicitud de diseño guardada | item_id, item_name |
| quote_whatsapp | Envío de la cotización a WhatsApp | item_id, item_name |
| whatsapp_click | Otro enlace a WhatsApp | context |
| directions_click | Clic a Google Maps | context |
| map_view | Se carga el mapa | context |
| social_click | Instagram o Facebook | network, context |
| phone_click | Clic al teléfono | context |
| language_switch | Cambio ES/EN | context |
| visit_video | Se reproduce el video de la visita | context |

Para ver los parámetros en informes hay que registrarlos en GA4 como dimensiones personalizadas
(`site_language`, `context`, `network`, `item_id`, `item_name`).
Conversiones sugeridas: quote_whatsapp, whatsapp_click, directions_click, menu_click.

## Indicadores
- Visitas y origen (canal, campaña).
- Embudo: view_item → quote_start → quote_complete → quote_whatsapp.
- Intención de visita: directions_click + map_view + menu_click.
- Productos más consultados frente a más cotizados.
- Comparación por idioma y dispositivo.

Límite: solo se cuenta a quien acepta las cookies, así que las cifras serán menores que las visitas reales.
Para cruzar con ventas habría que anotar en el pedido el código de la cotización (fase futura).

## Google Ads y Meta Ads (futuro, no activado)
1. Vincular GA4 con Google Ads e importar las conversiones.
2. Para Meta, instalar el píxel o la API de conversiones.
3. Antes de activar cualquiera: actualizar el aviso para pedir consentimiento de publicidad
   (hoy `ad_storage`, `ad_user_data` y `ad_personalization` están en "denied") y la página de privacidad.
4. No enviar nombres, teléfonos ni correos.
