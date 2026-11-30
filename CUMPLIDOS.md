# Cumplidos

- Fase 0: creados `AGENTS.md`, `PENDIENTES.md` y `CUMPLIDOS.md` con alcance, reglas de trabajo y fases del proyecto.
- Requisitos de animación y CSP detallados en `AGENTS.md` y `PENDIENTES.md` para sus fases de implementación.
- Fase 1: creado el proyecto base Astro con TypeScript y salida estática.
- Fase 1: añadidos scripts de desarrollo y build, dependencias bloqueadas y guía inicial en `README.md`.
- Fase 1: configurado el remoto Git `origin` hacia `haydervargas17/KingUrbanInfo`.
- Fase 1: publicada la rama `main` en GitHub y configurado el seguimiento de `origin/main`.
- Guía de marca añadida: paleta, Montserrat local, frase y usos previstos para los tres logos.
- Recursos de marca recibidos y copiados en `public/brand`: `FRASE.svg`, `ISOTIPO.svg`, `LOGOTIPO.svg` y `MONOCROMATICO_BLANCO.svg`; `COLAB.svg` quedó fuera a petición del usuario.
- Fase 2: creadas las secciones informativas y componentes modulares con contenido centralizado y marcadores `[PENDIENTE]` para datos ausentes.
- Fase 3: aplicado el sistema visual oscuro y claro, glassmorphism, Montserrat local y uso de logos por sección.
- Fase 3: añadidas animaciones CSS, View Transitions de Astro y GSAP/ScrollTrigger local solo en portada, con respeto a movimiento reducido.
- Fase 3: verificados en emulación móvil la navegación completa, fuentes, logos, desbordamiento horizontal y movimiento reducido.
- Fase 4: configuradas en `public/_headers` CSP estricta, HSTS, protección MIME, política de referrer, permisos y bloqueo de marcos.
- Fase 4: comprobadas CSP y dependencias locales sin violaciones, scripts inline, `innerHTML` ni secretos; los enlaces externos autorizados usan `rel="noopener noreferrer"`.
- Fase 4: revisados contraste, foco, navegación, texto alternativo, metadatos de SVG y tamaño de salida estática.
- Fase 2: incorporados los textos de Conócenos y Qué hacemos, WhatsApp, TikTok, Instagram, iconos enlazados y dirección.
- Fase 3: optimizadas las tres fotografías a WebP sin EXIF/GPS y colocadas en portada, Conócenos y Qué hacemos.
- Fase 5: configurado Wrangler y publicado el sitio estático en Cloudflare Workers; verificados HTTPS, imágenes y cabeceras de seguridad.
- Fase 3: corregido el solapamiento de Contacto en escritorio, ampliado el logo de portada y añadido movimiento sutil a la corona.
- Fase 3: reforzadas las transiciones de secciones e imágenes con scroll timelines y fallback local de IntersectionObserver; acelerado el banner y afinado el foco de enlaces.
- Fase 3: integrado el revelado del logo como WebP animado transparente local de 726 KiB, sin fondo negro ni dependencia de mezcla CSS.
- Fase 3: añadido mosaico editorial de tres fotos con desplazamiento táctil y tarjeta «Visítanos» con enlace a Google Maps.


## Optimización, SEO y seguridad ? 30 de noviembre de 2026
- Rendimiento 1: LCP móvil identificado como `IMG.hero-wordmark` (logo SVG); 856 ms antes de cambios y 1,4 s en Lighthouse final.
- Rendimiento 2: fotografías locales procesadas con `astro:assets` en AVIF/WebP, `srcset`, `sizes` y carga diferida fuera de portada.
- Rendimiento 3: logo LCP sin `lazy`, con `fetchpriority="high"` y animación de transformación que nunca lo oculta.
- Rendimiento 4: SVG de marca sin mapas de bits incrustados; tamaños entre 4.649 y 14.823 bytes.
- Rendimiento 5: CSS inline con hash SHA-256 sincronizado en build para la CSP estricta; Montserrat local mantiene `font-display: swap`.
- Rendimiento 6: retirados GSAP y el script WebP del logo sin uso; Lighthouse no reporta JavaScript sin usar y se conserva Astro View Transitions.
- Diseño 7: enlaces del menú con alto mínimo de 44 px y texto de 0,8 rem.
- Diseño 8: frase y logo de portada reducidos ligeramente para dar más espacio visual a la fotografía.
- SEO 9: description, canonical, Open Graph absoluto con imagen 1200×630 y `twitter:card` configurados.
- Contenido 10: franja actualizada a «Sneakers · Ropa · Dama y caballero».
- Contenido 11: redes muestran «Síguenos y conoce nuestra cultura».
- Contenido 12: foto de sneakers aparece una sola vez en la galería; se retiró del bloque de servicios.
- Seguridad 13: HSTS, CSP estricta con hash, COOP `same-origin` y demás cabeceras verificados en producción.
