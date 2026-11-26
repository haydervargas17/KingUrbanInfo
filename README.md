# KING URBAN

Sitio informativo estático de KING URBAN para Colombia, construido con Astro y TypeScript.

## Requisitos

- Node.js 22.23.4 o superior
- npm 10 o superior

## Desarrollo

```sh
npm install
npm run dev
```

## Build estático

```sh
npm run build
```

Los archivos generados quedan en `dist/`.

## Despliegue en Cloudflare Workers

El proyecto usa Wrangler para publicar `dist/` como static assets. Configura la cuenta una vez con `npx wrangler login` y publica con `npm run deploy`. El nombre del Worker es `king-urban-info`.

Sitio publicado: <https://king-urban-info.king-urban-web.workers.dev>.

La versión mínima de Node.js es 22.23.4, indicada también en `.node-version` y `package.json`.
