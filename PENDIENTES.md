# Pendientes

## Fase 1 — Proyecto base y GitHub
- [x] Crear el proyecto Astro con TypeScript y salida estática.
- [x] Preparar la configuración local de Git.
- [ ] Conectar y publicar en GitHub (falta la URL del repositorio y autenticación disponible en el entorno).

## Fase 2 — Estructura y contenido
- [ ] Crear las secciones Inicio, Conócenos, Qué hacemos y Contacto.
- [ ] Centralizar textos, enlaces y contacto en `src/content/site.ts`, usando `[PENDIENTE]` donde falten datos.
- [ ] Crear componentes modulares en `src/components` y preparar `public/brand` para el logo principal, el isotipo de corona, el logotipo horizontal y Montserrat local (400, 600 y 800).
- [ ] Añadir contacto por `wa.me`, redes y ubicación, manteniendo como `[PENDIENTE]` los datos no proporcionados.

## Fase 3 — Diseño glass y animaciones
- [ ] Aplicar diseño móvil primero, urbano y con glassmorphism; usar fondo `#111112`, claro `#F0EEE9`, sin acentos, y alternar bloques oscuros y claros.
- [ ] Usar Montserrat local (400, 600 y 800), títulos en mayúsculas espaciadas y la frase “Más que sneakers, somos una cultura.”
- [ ] Ubicar el logo principal en portada, el isotipo de corona en favicon y contacto, y el logotipo horizontal en el pie de página.
- [ ] Priorizar CSS `animation-timeline` y View Transitions de Astro con contenido visible como fallback; reservar GSAP + ScrollTrigger (npm, sin CDN) solo para la portada.
- [ ] Implementar revelado del logo, menú de vidrio, texto gigante en movimiento, fotos con máscara, tarjetas apiladas y botón de WhatsApp; animar sobre todo `transform` y `opacity`.
- [ ] Usar `backdrop-filter` y `-webkit-backdrop-filter`; excluir refracción SVG, 3D y scroll suavizado.
- [ ] Probar en celular, respetar `prefers-reduced-motion` y mantener contraste suficiente.

## Fase 4 — Seguridad, accesibilidad y rendimiento
- [ ] Configurar cabeceras en `public/_headers`, incluida CSP estricta y `frame-ancestors 'none'`.
- [ ] Comprobar que las animaciones y dependencias cumplen la CSP; avisar al usuario si alguna requiere cambiarla.
- [ ] Revisar enlaces externos, scripts, manejo de contenido, imágenes locales y ausencia de secretos.
- [ ] Revisar accesibilidad y rendimiento.

## Fase 5 — Despliegue
- [ ] Configurar y desplegar los static assets en Cloudflare Workers.
- [ ] Documentar el resultado y verificar el sitio publicado.
