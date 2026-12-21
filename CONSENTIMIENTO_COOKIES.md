# Consentimiento de cookies y Google Tag Manager

Este es un mecanismo propio de preferencias, sin CMP externa ni base de datos. Se muestra a todos los visitantes; no hace geolocalización. No se instala GA4, Google Ads ni Meta Pixel desde el código de la web.

## Configuración de la web

En `public/scripts/consent.js`, sustituir `GTM-XXXXXXX` en `GTM_ID` por el ID real (p. ej. `GTM-ABC1234`). El ejemplo está bloqueado expresamente: no descarga GTM. `VALID_DAYS` controla la duración (180 días); `VERSION` invalida las elecciones anteriores cuando cambie el aviso. No se utiliza el fragmento `noscript`: sin JavaScript no hay medición mediante GTM.

Se guarda únicamente la clave localStorage `puzzle_cookie_consent`, con `analytics` (booleano), `date` (ISO) y `version`. Si el almacenamiento falla, no se guarda ni se activa la elección. Si falta, caduca, es inválida o la versión cambia, las categorías opcionales se tratan como denegadas y reaparece el aviso. La elección en el navegador no equivale a una prueba independiente de consentimiento para la empresa.

## Contrato con GTM

Antes de cargar GTM se publica en `dataLayer` un evento `puzzle_consent_ready`, con `puzzle_analytics` como `granted` o `denied`. Al guardar una elección se publica `puzzle_consent_update` con los mismos campos. Al navegar o recargar se valida el almacenamiento y se vuelve a publicar el estado inicial. GTM solo se descarga si el ID es válido y la analítica está aceptada. Una retirada se comunica y recarga la página para detener el código ya cargado; después GTM solo vuelve a cargarse si la analítica está aceptada.

La persona responsable del contenedor debe:

1. Crear una plantilla de consentimiento de GTM que se active en **Consent Initialization – All Pages**, establezca inicialmente `analytics_storage`, `ad_storage`, `ad_user_data` y `ad_personalization` en `denied` con `setDefaultConsentState`, y lea la elección válida para aplicar `updateConsentState`: `puzzle_analytics` controla `analytics_storage`; `ad_storage`, `ad_user_data` y `ad_personalization` deben permanecer en `denied`. No hay una categoría que autorice etiquetas publicitarias. Los valores iniciales se publican antes del evento `gtm.js`; verificar su lectura durante la inicialización del contenedor.
2. Aplicar los cambios de `puzzle_consent_update` mediante una plantilla y `updateConsentState`. Google indica usar las API de consentimiento de GTM para evitar problemas de orden; no sustituirlas por etiquetas HTML que encolen `gtag('consent', ...)`.
3. Configurar condiciones de activación y comprobaciones adicionales por categoría para cada etiqueta: GA4 solo con analítica autorizada. No instalar ni activar etiquetas publicitarias, como Google Ads o Meta Pixel, con esta configuración. Ninguna etiqueta opcional, incluidas las de terceros que no entienden Consent Mode, debe ejecutarse antes de contar con su autorización. No confiar únicamente en estados denegados de Consent Mode avanzado: podría enviar pings sin cookies.
4. Preparar la retirada: detener etiquetas, borrar cookies identificadas cuando sea técnicamente posible y documentar las que requieran acciones adicionales. La recarga no elimina por sí sola cookies ni datos ya enviados. Revisar las herramientas de terceros y sus instrucciones.
5. Comprobar en Tag Assistant y en la pestaña Red, con el contenedor real, primera visita, aceptación y rechazo de analítica, navegación, caducidad, retirada y recarga. Verificar peticiones y cookies reales para Google y terceros antes de publicar.

## Políticas pendientes

Las páginas `/cookies` y `/privacidad` son borradores. Completar responsable, finalidades, bases jurídicas, proveedores, nombres y duración de tecnologías, transferencias, derechos y mecanismo de retirada conforme a los servicios reales. Revisar en particular los recursos de terceros ya presentes, como Google Fonts. Revisar el diseño y cumplimiento con asesoramiento competente antes de producción.

Referencias: https://developers.google.com/tag-platform/tag-manager/templates/consent-apis y https://www.aepd.es/guias/guia-cookies.pdf
