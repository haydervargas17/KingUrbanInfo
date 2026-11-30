# Pendientes

## Fase 1 — Proyecto base y GitHub
- [x] Crear el proyecto Astro con TypeScript y salida estática.
- [x] Preparar la configuración local de Git.
- [x] Configurar `origin` con `https://github.com/haydervargas17/KingUrbanInfo.git`.
- [x] Publicar la rama `main` en GitHub y vincularla con `origin/main`.

## Fase 2 — Estructura y contenido
- [x] Crear las secciones Inicio, Conócenos, Qué hacemos y Contacto.
- [x] Centralizar textos, enlaces y contacto en `src/content/site.ts`, usando `[PENDIENTE]` donde falten datos.
- [x] Crear componentes modulares en `src/components`.
- [x] Copiar los SVG de marca recibidos a `public/brand`.
- [x] Añadir la redirección de WhatsApp, enlaces a TikTok e Instagram y la dirección proporcionada.

## Fase 3 — Diseño glass y animaciones
- [x] Aplicar diseño móvil primero, urbano y con glassmorphism; usar fondo `#111112`, claro `#F0EEE9`, sin acentos, y alternar bloques oscuros y claros.
- [x] Añadir Montserrat local (400, 600 y 800), títulos en mayúsculas espaciadas y la frase “Más que sneakers, somos una cultura.”
- [x] Ubicar el logo blanco en portada, el isotipo de corona en favicon y contacto, y el logotipo horizontal en el pie de página.
- [x] Priorizar CSS `animation-timeline` y View Transitions de Astro con contenido visible como fallback; reservar GSAP + ScrollTrigger (npm, sin CDN) solo para la portada.
- [x] Implementar revelado del logo, menú de vidrio, texto gigante en movimiento, tarjetas apiladas y botón de WhatsApp; animar sobre todo `transform` y `opacity`.
- [x] Preparar el marco con máscara y llenarlo con una fotografía local del establecimiento.
- [x] Usar `backdrop-filter` y `-webkit-backdrop-filter`; excluir refracción SVG, 3D y scroll suavizado.
- [x] Probar en celular, respetar `prefers-reduced-motion` y mantener contraste suficiente.
- [x] Optimizar y añadir las tres fotografías proporcionadas a portada, Conócenos y Qué hacemos, sin metadatos de ubicación.
- [x] Ajustar la cuadrícula de Contacto en escritorio, ampliar el isotipo y animar la corona respetando movimiento reducido.
- [x] Reforzar las transiciones al desplazarse, mejorar el movimiento del banner y añadir fallback para navegadores sin scroll timelines.
- [x] Integrar el revelado como WebP animado transparente, sin depender de mezcla CSS, con SVG de respaldo y movimiento reducido.
- [x] Crear mosaico editorial deslizable con las tres fotos locales y tarjeta de ubicación con enlace de indicaciones.

## Fase 4 — Seguridad, accesibilidad y rendimiento
- [x] Configurar cabeceras en `public/_headers`, incluida CSP estricta y `frame-ancestors 'none'`.
- [x] Comprobar que las animaciones y dependencias cumplen la CSP; avisar al usuario si alguna requiere cambiarla.
- [x] Revisar enlaces externos, scripts, manejo de contenido, imágenes locales y ausencia de secretos.
- [x] Revisar accesibilidad y rendimiento.

## Fase 5 — Despliegue
- [x] Configurar Wrangler para publicar `dist/` como static assets en Cloudflare Workers.
- [x] Desplegar `king-urban-info` en `workers.dev` y verificar HTTPS, imágenes y cabeceras de seguridad.
- [x] Documentar el comando de despliegue y la URL pública.

## Optimización solicitada — 30 de noviembre de 2026
- [x] Identificar el elemento LCP móvil antes de realizar cambios.
- [x] Procesar fotografías con `astro:assets`, formatos AVIF/WebP, `srcset`, `sizes` y carga diferida fuera de portada.
- [x] Mantener la imagen LCP sin `lazy`, con prioridad alta y visible desde la primera pintura.
- [x] Revisar los SVG de marca por mapas de bits incrustados y tamaño.
- [x] Quitar bloqueo de renderizado innecesario y conservar `font-display: swap` en fuentes locales.
- [x] Reducir JavaScript transferido sin perder funciones visibles.
- [x] Asegurar áreas táctiles mínimas de 44 px y mejorar la legibilidad del menú.
- [x] Reducir ligeramente el titular y el logo de portada para mostrar más fotografía.
- [x] Añadir descripción, canonical, Open Graph con imagen absoluta 1200×630 y `twitter:card`.
- [x] Cambiar la franja a «Sneakers · Ropa · Dama y caballero».
- [x] Añadir el texto «Síguenos y conoce nuestra cultura» en redes.
- [x] Evitar repetir la foto de sneakers.
- [x] Verificar HSTS, CSP y COOP en producción y en `public/_headers`.
