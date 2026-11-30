import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const html = await readFile('dist/index.html', 'utf8');
const styles = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map((match) => match[1]);

if (styles.length === 0) {
	throw new Error('No se encontraron estilos en línea para autorizar en la CSP.');
}

const hashes = [...new Set(styles)].map((style) =>
	`'sha256-${createHash('sha256').update(style).digest('base64')}'`,
);
const cspStyleSources = `style-src 'self' ${hashes.join(' ')};`;

for (const file of ['public/_headers', 'dist/_headers']) {
	const contents = await readFile(file, 'utf8');
	const updated = contents.replace(/style-src 'self'(?: 'sha256-[A-Za-z0-9+/=]+')*;/, cspStyleSources);
	if (updated === contents && !contents.includes(cspStyleSources)) {
		throw new Error(`No se encontró style-src compatible en ${file}.`);
	}
	await writeFile(file, updated);
}
