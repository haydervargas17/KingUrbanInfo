# Instrucciones del proyecto KING URBAN

## Alcance
- Sitio informativo estático para KING URBAN (Colombia), con Inicio, Conócenos, Qué hacemos y Contacto.
- No agregar catálogo, precios, carrito, base de datos, inicio de sesión ni formularios.
- No incluir marcas ajenas, réplicas ni imágenes de productos de terceros.
- No inventar información: los datos aún no proporcionados se muestran como `[PENDIENTE]`.

## Stack y estructura
- Usar Astro, TypeScript y CSS, con salida estática y JavaScript mínimo.
- Mantener textos, enlaces y datos de contacto en `src/content/site.ts`.
- Organizar componentes reutilizables en `src/components`.
- Mantener los logos aportados por el usuario en `public/brand` y derivar de ellos la paleta visual.
- Desplegar como static assets en Cloudflare Workers; preparar la configuración en la fase correspondiente.

## Diseño y accesibilidad
- Diseñar primero para celular, con estética urbana oscura y glassmorphism.
- Respetar `prefers-reduced-motion`, contraste legible, navegación por teclado y HTML semántico.
- Usar animaciones de scroll, transiciones de imágenes y microinteracciones con moderación y sin dependencias externas.

## Seguridad y rendimiento
- Configurar cabeceras mediante `public/_headers`: CSP estricta, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` y `frame-ancestors 'none'`.
- No usar scripts de terceros, `innerHTML` ni guardar secretos en el repositorio.
- Los enlaces externos deben incluir `rel="noopener noreferrer"`.
- Usar imágenes locales optimizadas y sin metadatos de ubicación.

## Forma de trabajo
- Seguir el orden de fases de `PENDIENTES.md` y completar solo una fase por sesión.
- Al comenzar una sesión, leer primero `AGENTS.md` y `PENDIENTES.md`; abrir solo los archivos necesarios para la fase activa.
- No sobrescribir archivos completos cuando baste con cambios puntuales.
- Al cerrar una fase, ejecutar el build si el proyecto ya dispone de uno, trasladar las tareas terminadas a `CUMPLIDOS.md` (una línea por tarea) y crear un commit.
- No empezar la siguiente fase en la misma sesión.
