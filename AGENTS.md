# Instrucciones del proyecto KING URBAN

## Alcance
- Sitio informativo estático para KING URBAN (Colombia), con Inicio, Conócenos, Qué hacemos y Contacto.
- No agregar catálogo, precios, carrito, base de datos, inicio de sesión ni formularios.
- No incluir marcas ajenas, réplicas ni fotos de esos productos, salvo las tres fotografías del local/producto proporcionadas y autorizadas expresamente por el usuario; esa excepción se limita a esos archivos.
- No inventar información: los datos aún no proporcionados se muestran como `[PENDIENTE]`.

## Stack y estructura
- Usar Astro, TypeScript y CSS, con salida estática y JavaScript mínimo.
- Mantener textos, enlaces y datos de contacto en `src/content/site.ts`.
- Organizar componentes reutilizables en `src/components`.
- Mantener los recursos de marca aportados por el usuario en `public/brand`.
- Desplegar como static assets en Cloudflare Workers; preparar la configuración en la fase correspondiente.

## Diseño y accesibilidad
- Diseñar primero para celular, con estética urbana oscura y glassmorphism.
- Usar únicamente la paleta de marca: fondo `#111112`, claro `#F0EEE9`, sin colores de acento; alternar bloques oscuros y claros.
- Alojar localmente la tipografía Montserrat en pesos 400, 600 y 800; no cargar fuentes desde servicios externos.
- Escribir títulos en mayúsculas con espaciado entre letras.
- Usar la frase exacta: “Más que sneakers, somos una cultura.”
- Colocar en `public/brand` el logo principal para la portada, el isotipo de corona para favicon y contacto, y el logotipo horizontal para el pie de página.
- Priorizar CSS nativo (`animation-timeline`) y View Transitions de Astro; el contenido debe seguir visible si el navegador no los soporta.
- GSAP y ScrollTrigger se permiten como dependencias npm únicamente para la portada; no usar CDN.
- Usar `backdrop-filter` con prefijo `-webkit-`; no usar refracción SVG, efectos 3D ni scroll suavizado.
- Diseñar estos efectos: revelado del logo, menú de vidrio, texto gigante en movimiento, fotos con máscara, tarjetas apiladas y botón de WhatsApp.
- Animar principalmente `transform` y `opacity`.
- Probar en celular y respetar `prefers-reduced-motion`, contraste legible, navegación por teclado y HTML semántico.

## Seguridad y rendimiento
- Configurar cabeceras mediante `public/_headers`: CSP estricta, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` y `frame-ancestors 'none'`.
- Si una técnica o dependencia de animación entra en conflicto con la CSP estricta, avisar al usuario antes de relajar la política.
- No usar scripts de terceros, `innerHTML` ni guardar secretos en el repositorio.
- Los enlaces externos deben incluir `rel="noopener noreferrer"`.
- Usar imágenes locales optimizadas y sin metadatos de ubicación.

## Forma de trabajo
- Seguir el orden de fases de `PENDIENTES.md` y completar solo una fase por sesión.
- Al comenzar una sesión, leer primero `AGENTS.md` y `PENDIENTES.md`; abrir solo los archivos necesarios para la fase activa.
- No sobrescribir archivos completos cuando baste con cambios puntuales.
- Al cerrar una fase, ejecutar el build si el proyecto ya dispone de uno, trasladar las tareas terminadas a `CUMPLIDOS.md` (una línea por tarea) y crear un commit.
- No empezar la siguiente fase en la misma sesión.
