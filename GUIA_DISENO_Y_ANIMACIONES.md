# Guía de diseño y comportamiento — Puzzle Marketing

Documento de referencia del sitio, basado en el código existente. Describe tanto las reglas compartidas como las variantes y excepciones que ya existen. Ante una diferencia, los componentes y estilos del proyecto son la fuente de verdad; actualizar este documento cuando cambien.

## 1. Proyecto y arquitectura

- **Framework:** Astro 7, componentes `.astro` y TypeScript en scripts de cliente.
- **Estilos:** Tailwind CSS 4 mediante `@tailwindcss/vite`, CSS global y estilos locales de componentes. No todas las secciones usan utilidades Tailwind: gran parte del diseño actual está hecho con CSS.
- **Idioma:** español, establecido en `src/layouts/Layout.astro` con `<html lang="es">`.
- **Diseño:** responsive, con disposiciones de escritorio, tablet y móvil. El comportamiento compartido móvil se activa a `700px` o menos; algunos componentes tienen otros puntos de corte.
- **Dominio de referencia:** `https://puzzle-v3-web.vercel.app/`, configurado en `astro.config.mjs` mediante `site`.
- **Comandos:** `npm run dev`, `npm run build` y `npm run preview`. Para el servidor Astro en segundo plano, seguir las instrucciones de `AGENTS.md`.

### Carpetas

| Ruta | Función |
| --- | --- |
| `src/pages/` | Rutas y composición de páginas. |
| `src/layouts/Layout.astro` | Estructura HTML común, SEO, navegación, contenido, footer y comportamiento compartido. |
| `src/components/shared/` | SEO, navegación de escritorio y móvil, footer, cursor, flechas, escritura de títulos y adaptaciones móviles. |
| `src/components/home/` | Secciones de inicio; varias también se reutilizan en otras páginas. |
| `src/components/la-agencia/` | Secciones o envoltorios de La agencia, numerados. |
| `src/components/casos-de-exito/` | Secciones o envoltorios de Casos de éxito, numerados. |
| `src/components/contacto/` | Secciones o envoltorios de Contacto, numerados. |
| `src/components/paid-media/` | Secciones o envoltorios de Paid media, numerados. |
| `src/components/google-ads/` | Secciones o envoltorios de Google Ads, numerados. |
| `src/components/publicidad-en-redes/` | Secciones o envoltorios de Publicidad en redes sociales, numerados. |
| `src/components/medicion-y-tracking/` | Secciones o envoltorios de Medición y tracking, numerados. |
| `src/styles/global.css` | Tailwind, fuentes, variables de color y reglas compartidas. |
| `src/styles/paid-media.css` | Estilos específicos de las secciones nuevas de Paid media. |
| `src/assets/images/` | Imágenes y vídeo importados por los componentes. |
| `public/fonts/manrope/` | Archivos de Manrope servidos como recursos públicos. |

Las páginas nuevas usan nombres descriptivos seguidos de `_número`, por ejemplo `Hero_1.astro` o `Proceso_8.astro`. La home conserva nombres anteriores como `Hero.astro`, `Introduction.astro` y `Ventas6.astro`. Los envoltorios de otras páginas pueden importar secciones de la home: una modificación en un componente compartido puede afectar a varias rutas.

### Páginas y orden de secciones

- **Inicio `/`:** Hero → Introduction → Expo2 → Casos3 → Llamado4 → Diagnostico5 → Ventas6 → Ai7 → Inversion8 → Compromiso9 → Equipo10 → Contacto11 → Faq12.
- **La agencia `/la-agencia`:** Hero_1 → Equipo_2 → Distintos_3 → Sedes_4 → Casos_5 → Llamado_6 → Compromiso_7 → Contacto_8 → Preguntas_9.
- **Casos de éxito `/casos-de-exito`:** Hero_1 → Casos_2 → Llamado_3 → Exclusividad_4 → Proyectos_5 → Contacto_6.
- **Contacto `/contacto`:** Hero_1 → Formulario_2 → Reserva_3 → Sedes_4 → Preguntas_5.
- **Paid media `/paid-media`:** Hero_1 → PorQue_2 → Plataformas_3 → Casos_4 → Llamado_5 → Panel_6 → Compromisos_7 → Proceso_8 → Presupuesto_9 → Piezas_10 → Preguntas_11.
- **Google Ads `/google-ads`:** Hero_1 → Busqueda_2 → PorQue_3 → Servicios_4 → Casos_5 → Llamado_6 → Panel_7 → Compromisos_8 → Proceso_9 → Presupuesto_10 → Piezas_11 → Preguntas_12.
- **Publicidad en redes sociales `/publicidad-en-redes-sociales`:** Hero_1 → PorQue_2 → Plataformas_3 → Casos_4 → Llamado_5 → Panel_6 → Compromisos_7 → Proceso_8 → Presupuesto_9 → Piezas_10 → Preguntas_11.
- **Medición y tracking `/medicion-y-tracking`:** Hero_1 → PorQue_2 → Servicios_3 → Casos_4 → Llamado_5 → Panel_6 → Compromisos_7 → Proceso_8 → Presupuesto_9 → Piezas_10 → Preguntas_11.

## 2. Identidad visual

### Colores globales

Definidos como variables CSS en `src/styles/global.css`:

| Variable | Valor | Uso habitual |
| --- | --- | --- |
| `--color-orange` | `#FF6A00` | Acento principal, CTA, badges y estados activos. |
| `--color-orange-dark` | `#E85D00` | Naranja oscuro para textos, gradientes y algunos hover. |
| `--color-white` | `#FFFFFF` | Fondos claros y texto sobre fondos oscuros. |
| `--color-black` | `#000000` | Negro puro y fondos de algunos elementos. |
| `--color-ink` | `#0B0B0C` | Texto principal y superficies oscuras. |
| `--color-gray` | `#6B6B6B` | Texto secundario. |
| `--color-cream` | `#F5F3EF` | Fondos de secciones, tarjetas y campos. |

Hay colores de apoyo definidos localmente, entre ellos grises como `#a8aeb9`, `#aaa` y `#dedede`. El efecto localizado del puntero sobre algunos títulos y plataformas usa `#FF6B00`, muy próximo al naranja principal. El cursor normal usa `#dedede`. No se trata de variables globales adicionales.

### Gradientes e iluminación

- **Texto destacado:** gradientes lineales de naranja intenso a naranja claro, normalmente desde `#E85D00` o `#FF6A00` hasta `#FFB77E` o `#FFBD8B`, aplicados con `background-clip: text`.
- **Fondos oscuros:** negro o casi negro con resplandor radial naranja/marrón, o imágenes de fondo existentes en `INICIO`.
- **Luz que sigue al cursor:** gradiente radial naranja translúcido, desenfocado, posicionado mediante `--glow-x` y `--glow-y`. Se activa en superficies concretas; no es un efecto global automático.
- **Marquesina de marcas:** fondo oscuro translúcido con `backdrop-filter: blur(18px)` en el hero.

### Tipografía

- **Manrope:** títulos H1–H6 y botones. Los pesos 400, 500, 600, 700 y 800 están declarados con `@font-face` en `global.css`, con `font-display: swap`. Existen además los archivos Light y ExtraLight, pero no están declarados globalmente.
- **Instrument Sans:** textos generales y navegación. Se carga desde Google Fonts en `SEO.astro`, con pesos 400, 500, 600 y 700. Si la fuente remota no carga se usa una fuente sans-serif de respaldo.
- Los títulos utilizan tamaños fluidos con `clamp()`, interlineado compacto y espaciado negativo. Los saltos de línea de escritorio se adaptan en móvil.
- Mantener una jerarquía semántica: un H1 por página, H2 para secciones y H3 para tarjetas o subsecciones. En el footer los títulos de columnas son H3.

### Recursos de marca

- Logo: `src/assets/images/shared/LOGO_PUZZLE.webp`.
- Favicon usado por el sitio: `src/assets/images/shared/favicon.webp`, importado en `SEO.astro`. Su tamaño actual es 61 × 59 px.
- Flecha compartida: `src/assets/images/shared/right-arrow.webp`.
- Iconos de navegación móvil: archivos `home (1).png`, `soluciones.png`, `whatsapp.png` y `more.png` en `src/assets/images/shared/`.
- El vídeo del hero de inicio es `src/assets/images/INICIO/video-banner.mp4`.

## 3. Estructura y componentes compartidos

### Layout y SEO

`Layout.astro` reúne `SEO`, navegación, cursor, contenido principal, footer, navegación móvil, escritura de títulos y adaptaciones móviles. Incluye un enlace para saltar al contenido.

`SEO.astro` recibe el título y la descripción de cada página. El home activa `homeSocial`, que añade canonical y etiquetas de texto Open Graph y X usando `Astro.site`. Las etiquetas de imagen social se generan únicamente si se proporciona `socialImage`: el home usa `public/images/puzzle-social-home.png` (1200 × 630), generado a partir de `src/assets/images/shared/favicon-color.svg`. No duplicar `<title>`, descripción, favicon o etiquetas sociales desde secciones individuales.

### Navegación de escritorio y tablet

`Navigation.astro` coloca un encabezado transparente sobre el hero. En escritorio usa tres columnas de 20 %, 60 % y 20 %: logo, menú blanco redondeado y CTA. A `1100px` o menos usa una disposición compacta. A `700px` o menos se oculta el encabezado y se utiliza la barra móvil.

### Footer

`Footer.astro` incluye logo, descripción, CTA, columnas de servicios/agencia/contacto, enlaces legales y la frase «Cada pieza, en su sitio.». El footer es compartido por todas las páginas. Su fondo oscuro tiene un resplandor naranja que sigue al cursor en dispositivos con puntero fino.

### Botones y flechas

- `ButtonIcon.astro` usa la flecha `right-arrow.webp` y el favicon para el estado animado. La flecha se muestra girada hacia arriba a la derecha; al hacer hover o enfocar, sale en diagonal y entra el favicon. La transición dura aproximadamente `0.3s`, con `0.1s` de retraso para el icono entrante.
- `ArrowIcon.astro` reutiliza la misma flecha en tarjetas, enlaces y controles, con variantes `up-right`, `right` y `left`. El tamaño global es 14 × 14 px, con variantes menores en enlaces.
- Muchos CTA cambian a blanco al hacer hover y ajustan el contraste de texto e icono. Hay excepciones específicas: en `Llamado4.astro`, el botón principal pasa a negro y el secundario cambia borde y texto a naranja.
- Los botones que cambian al pasar el ratón incluyen, en varios componentes, un estado equivalente `:focus-visible`. Mantener un foco visible cuando se amplíe el sistema.
- La animación de botón conserva el crédito de Uiverse.io y la licencia MIT en el código.

## 4. Animaciones globales

### Escritura de H1 y H2

`HeadingTypewriter.astro` observa los H1 y H2 dentro de `main` mediante `IntersectionObserver` con umbral `0.15`. Al entrar en pantalla revela caracteres aproximadamente cada **55 ms**. Los espacios conservan su función de maquetación. El componente detecta gradientes, aplica el efecto por carácter y restaura el texto y el fondo originales al terminar.

- El contenido permanece en el HTML y el efecto solo se inicializa cuando existe `IntersectionObserver` y no se solicita movimiento reducido.
- Algunas secciones añaden además un fade de entrada local; ambos efectos pueden coincidir.
- No añadir otra animación de escritura sobre el mismo H1/H2 sin comprobar cómo interactúa con este componente.
- Los títulos que cambian dinámicamente, como las especialidades de `Introduction.astro`, requieren especial cuidado porque su contenido se reemplaza mediante JavaScript.

### Entradas al hacer scroll

Varias secciones usan `IntersectionObserver` y una clase `is-visible`. Los patrones más frecuentes son:

- **Fade in up:** opacidad de 0 a 1 y desplazamiento vertical desde unos 35 px, normalmente durante `1s`.
- **Fade in lateral:** en el diagnóstico, la tarjeta izquierda entra desde la izquierda y la derecha desde la derecha, con duración aproximada de `1s`.
- **Fade del bloque:** `Compromiso9.astro` revela el bloque completo con una transición de opacidad de `1.3s`.
- **Contacto:** el H2 aparece gradualmente y el formulario entra desde la derecha durante `1.2s`.

La animación se ejecuta una vez cuando el observador detecta la sección. Los umbrales y retrasos dependen del componente.

### Conversación y entrada con rebote

En `src/components/inteligencia-artificial/Conversacion_2.astro`, la conversación ilustrativa comienza cuando el chat entra en pantalla. Cada burbuja aparece en orden con un **bounce in** de `0.55s`: entra desde abajo con escala reducida, rebota ligeramente por encima de su tamaño y se estabiliza. Después de cada entrada, un indicador de escritura con cinco puntos animados se muestra durante `1s` en la posición del siguiente mensaje; luego desaparece y entra la siguiente burbuja. El resumen final sigue la misma secuencia.

El chat reserva desde el inicio el espacio de todos los mensajes para que la sección no cambie de altura durante la animación. Los mensajes permanecen visibles al terminar. Si el navegador no dispone de `IntersectionObserver` o el usuario prefiere movimiento reducido, la conversación completa se muestra sin animación. El indicador de escritura es decorativo y se oculta a las tecnologías de asistencia.

### Otras animaciones continuas o de entrada

| Componente | Animación |
| --- | --- |
| `Hero.astro` y `casos-de-exito/Hero_1.astro` | Carrusel de logos continuo: `30s linear infinite`; dos grupos repetidos. |
| `Introduction.astro` | La especialidad del H2 rota cada `2s` entre Google Ads, Meta Ads, Web y CRO, CRM, IA y ChatGPT Ads, y SEO y GEO. |
| `Introduction.astro` | El símbolo central tiene un efecto de sonar de `2s`, que se expande y desvanece. |
| `Expo2.astro` | Las barras se llenan al entrar en pantalla con duración de `1.5s`, pequeños retrasos escalonados y un rebote final. En móvil crecen en horizontal. |
| `google-ads/Busqueda_2.astro` | Escribe la búsqueda con cursor naranja; después muestra el anuncio con rebote, los bloques de resultados y las métricas con contadores progresivos. Es una simulación con datos ficticios. |
| `Llamado4.astro` | El retrato se balancea suavemente durante `4s` en bucle. |
| `Contacto11.astro` | El párrafo se escribe al entrar en pantalla, aproximadamente cada `24ms`; el H2 utiliza el sistema global. |
| `Footer.astro` | «Cada pieza, en su sitio.» aparece carácter a carácter, aproximadamente cada `70ms`. |
| `Casos3.astro` | El panel de un caso seleccionado entra con una transición corta de opacidad y posición. |

## 5. Puntero, hovers y estados interactivos

### Cursor personalizado

`CustomCursor.astro` se activa para dispositivos con `(hover: hover) and (pointer: fine)`:

- Punto gris de 8 × 8 px que sigue directamente al puntero.
- Círculo transparente con borde gris, de 54 × 54 px, que sigue con retardo mediante `requestAnimationFrame` e interpolación `0.18`.
- Sobre algunos títulos, el círculo pasa a 72 × 72 px y una máscara revela naranja `#FF6B00` solo cerca del puntero. Este efecto está implementado en los heroes de inicio/agencia/paid media y casos/contacto y en los nombres de plataformas del hero; no se aplica automáticamente a todos los textos ni al título de FAQ.
- Sobre el logo del navbar, el círculo crece, se rellena de blanco y usa `mix-blend-mode: difference`, de forma que la parte del logo cubierta se invierte.
- El cursor se oculta al salir de la ventana o al perder el foco. En dispositivos táctiles se mantiene el comportamiento habitual.

### Tarjetas y enlaces

- **Inicio, introducción:** cada frase y su icono crecen a `1.06` al pasar el cursor. El enlace «Así trabajamos» cambia a naranja. La tarjeta «Lo que no vendemos» tiene luz naranja difuminada que sigue al cursor.
- **Expo2:** cada tarjeta de problemas cambia individualmente de claro a oscuro al hacer hover.
- **Ventas6 y Equipo10:** tarjeta con inclinación ligera `rotateX(3deg) rotateY(3deg)`, sombra y resplandor naranja alrededor del puntero. En servicios, el fondo de la flecha se vuelve oscuro y los badges pasan a naranja al hacer hover sobre ellos.
- **Ai7:** los H3 de los cuatro puntos crecen a `1.04` al pasar el cursor.
- **Compromiso9:** los H3 crecen a `1.08`, un zoom más pronunciado.
- **La agencia / Distintos:** las tarjetas oscuras pasan a fondo claro al hacer hover.
- **Casos de éxito / Más proyectos:** las tarjetas claras pasan a oscuro al hacer hover.
- **Paid media / Por qué:** las tarjetas oscuras pasan a claro y crecen a `1.025`.
- **Paid media / Plataformas:** resplandor naranja sobre la tarjeta; al pasar por ella, sus badges cambian a fondo negro con texto blanco y, en las tarjetas con enlace, el fondo de la flecha cambia a negro.
- **Paid media / Proceso:** cada tarjeta crece ligeramente y tiene resplandor naranja; el número sobre la imagen cambia a naranja al pasar por la tarjeta.
- **Paid media / Piezas:** tarjetas claras pasan a oscuro y la flecha gira de diagonal a horizontal.
- **Piezas relacionadas de las páginas de servicios:** en escritorio, las primeras tres tarjetas ocupan un tercio de fila y las tarjetas 04 y 05 ocupan cada una media fila. En móvil se utiliza el carrusel compartido.
- **Footer y bloque de casos:** incluyen un resplandor naranja difuminado que sigue al puntero.

Los hovers de color, escala y luz están definidos localmente; evitar aplicar una regla global que modifique todas las tarjetas y borre estas diferencias.

### Pestañas y contenido cambiante

- **Casos reales:** `Casos3.astro` permite seleccionar los casos por clic y mediante flechas, Inicio y Fin del teclado. Cambia el panel y mantiene `aria-selected`, `aria-controls` y `tabpanel`.
- **Página Casos de éxito:** `Casos_2.astro` añade una pestaña exterior por categoría y dentro de «Todos» reutiliza las pestañas de casos. Por ahora las otras categorías muestran mensajes provisionales; no hay datos de clasificación completos.
- **Diagnóstico:** al hacer hover con ratón o clic/tap en una opción, se actualiza la recomendación naranja. La opción activa usa `aria-pressed`; el enlace incluye la elección en la URL como parámetro, pero el formulario aún no la procesa.
- **FAQ:** al hacer hover con ratón o clic/tap en una pregunta se actualizan pregunta y respuesta. La opción activa se marca con `aria-pressed`, crece ligeramente y cambia a naranja. Las respuestas se anuncian mediante `aria-live`.
- **Dashboard:** al hacer hover o clic/tap en una métrica, esta cambia a naranja y se actualiza la línea ilustrativa. Las cifras son ficticias. Las filas de la tabla tienen fondo naranja translúcido al hacer hover; las tarjetas inferiores pasan a claro con H3 naranja.

### Formulario

`Contacto11.astro` se reutiliza en varias páginas; acepta la variante `paid` para cambiar título y párrafo.

- Al hacer hover o enfocar un campo, aparece borde naranja y crece la etiqueta.
- Los presupuestos son botones visuales respaldados por radios; cambian a naranja al hacer hover o seleccionar y tienen foco visible.
- Nombre, empresa y correo son obligatorios; teléfono, presupuesto y mensaje son opcionales.
- **El envío no está conectado**: actualmente se intercepta el submit y se muestra un aviso. No presentar el formulario como operativo hasta integrar un servicio real.
- El calendario de Contacto es una maqueta: sus fechas y horas no son disponibilidad real y la reserva está deshabilitada.

## 6. Responsive y móvil

### Puntos de corte observados

- `1100px`: navegación de escritorio pasa a modo compacto.
- `1001px` en adelante: ajustes de líneas y anchos específicos de La agencia.
- `900px`, `800px`, `600px`, `500px` y `420px`: ajustes propios de diferentes secciones.
- **`700px` o menos:** navegación inferior móvil y sistema compartido de carruseles. Revisar también los estilos locales antes de cambiar este umbral.

### Barra inferior

`MobileNavigation.astro` muestra una barra fija blanca y redondeada con **Home, Soluciones, WhatsApp y Más**. Los iconos vienen de `src/assets/images/shared/`; la barra respeta `safe-area-inset-bottom`. Los menús de Soluciones y Más se abren hacia arriba y ocupan el ancho de la barra. El JavaScript cierra el otro menú al abrir uno y cierra ambos al pulsar fuera.

### Carruseles de tarjetas

`MobileResponsive.astro` convierte determinados grupos con al menos tres elementos en carruseles a `700px` o menos. Son controles manuales con arrastre táctil, botones anterior/siguiente, contador y bucle mediante clones; **no avanzan automáticamente**. Los elementos fuera de vista reciben `inert` y `aria-hidden`, y los clones se ocultan a tecnologías de asistencia.

Grupos actualmente registrados: tarjetas de problemas, servicios, equipo, diferenciadores, proyectos, las cuatro cuadrículas de Paid media, métricas y características del dashboard, puntos de IA y compromisos. Al crear una nueva cuadrícula no se convierte por sí sola: hay que añadir su selector y verificar que la clonación y las interacciones funcionen correctamente.

### Adaptación de información y desbordamiento

- Las respuestas de FAQ y diagnóstico se mueven debajo de la opción seleccionada en móvil; al volver a escritorio regresan a su contenedor de dos columnas.
- La tabla del dashboard se presenta en bloques con etiquetas por celda, evitando depender de una tabla ancha.
- El CSS compartido limita el desbordamiento horizontal de la página; comprobar también cada componente, especialmente al añadir texto largo, imágenes, sliders o tablas.
- Los grupos de logos del hero siguen su propia marquesina, independiente de los sliders de tarjetas.
- Se reserva espacio inferior en `body` para que la barra fija no tape el contenido.

## 7. Accesibilidad y movimiento reducido

- Mantener etiquetas asociadas a los campos, nombres accesibles en enlaces de icono y estados `aria-*` coherentes con la interacción.
- Los iconos puramente decorativos tienen `alt=""` o `aria-hidden="true"`; las fotos del equipo incluyen texto alternativo.
- Se usa `prefers-reduced-motion: reduce` para omitir o reducir varias animaciones: escritura de títulos, entradas observadas, marquesinas, sonar, movimiento del retrato, transiciones y determinadas escalas. La cobertura se define por componente: verificar cualquier efecto nuevo y no asumir que todos los elementos animados están cubiertos automáticamente.
- En enlaces y controles interactivos, conservar funcionamiento por teclado y `:focus-visible`, además del hover.
- En carruseles, comprobar que los controles sean accesibles y que no se pueda enfocar contenido duplicado o fuera de vista.

## 8. Estado actual y mantenimiento

- La página `/web-ux-cro` organiza sus secciones numeradas en `src/components/web-ux-cro/` y reutiliza los componentes y estilos de servicios. Su segunda sección anima la entrada de una maqueta de navegador y revela sus elementos de forma escalonada; el resplandor naranja sigue al puntero y el contenido permanece visible con movimiento reducido o sin JavaScript. La cifra de conversiones de la maqueta es ilustrativa.

- El SEO social del home usa la imagen pública `public/images/puzzle-social-home.png` (1200 × 630), basada en el SVG original `src/assets/images/shared/favicon-color.svg`. La URL absoluta se obtiene de `site` en `astro.config.mjs`.
- Los casos distintos de Ridere tienen contenido pendiente en el bloque de casos; los datos del panel de inversión son ilustrativos.
- El formulario y la reserva no están conectados a servicios reales.
- Algunos enlaces de servicios y páginas legales apuntan a rutas aún no creadas.
- El sitio está organizado para reutilizar secciones: antes de cambiar una regla global o un componente de `home`, revisar sus usos en otras páginas.
- Antes de dar por terminado un cambio visual, ejecutar `npm run build` y revisar los tamaños de escritorio y móvil, incluido el uso de teclado, movimiento reducido y ausencia de desbordamiento.
