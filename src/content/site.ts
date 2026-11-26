export const site = {
	name: 'KING URBAN',
	phrase: 'Más que sneakers, somos una cultura.',
	accessibility: {
		navigationLabel: 'Navegación principal',
		skipLink: 'Saltar al contenido',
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
		},
		about: {
			title: 'Conócenos',
			copy: '[PENDIENTE]',
		},
		services: {
			title: 'Qué hacemos',
			copy: '[PENDIENTE]',
		},
	},
	contact: {
		title: 'Contacto',
		whatsapp: {
			label: 'WhatsApp',
			value: '[PENDIENTE]',
			href: null as string | null,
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
