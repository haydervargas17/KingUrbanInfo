export const site = {
	name: 'KING URBAN',
	phrase: 'Más que sneakers, somos una cultura.',
	brand: {
		heroLogo: '/brand/MONOCROMATICO_BLANCO.svg',
		isotype: '/brand/ISOTIPO.svg',
		phraseMark: '/brand/FRASE.svg',
		footerLogo: '/brand/LOGOTIPO.svg',
	},
	accessibility: {
		navigationLabel: 'Navegación principal',
		skipLink: 'Saltar al contenido',
		skipHref: '#contenido',
	},
	navigation: [
		{ label: 'Inicio', href: '#inicio' },
		{ label: 'Conócenos', href: '#conocenos' },
		{ label: 'Qué hacemos', href: '#que-hacemos' },
		{ label: 'Contacto', href: '#contacto' },
	],
	sections: {
		home: {
			contactCta: 'Contacto',
			contactCtaHref: '#contacto',
			photoPlaceholder: '[PENDIENTE: fotografía local]',
			photoAlt: '[PENDIENTE: descripción de la fotografía]',
		},
		about: {
			index: '01',
			title: 'Conócenos',
			copy: '[PENDIENTE]',
		},
		services: {
			index: '02',
			title: 'Qué hacemos',
			copy: '[PENDIENTE]',
		},
	},
	contact: {
		index: '03',
		title: 'Contacto',
		whatsapp: {
			label: 'WhatsApp',
			value: '[PENDIENTE]',
			href: null as string | null,
			fallbackHref: '#contacto',
		},
		socials: {
			label: 'Redes sociales',
			value: '[PENDIENTE]',
		},
		location: {
			label: 'Ubicación',
			value: '[PENDIENTE]',
		},
	},
} as const;
