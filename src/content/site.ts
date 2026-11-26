export const site = {
	name: 'KING URBAN',
	phrase: 'Más que sneakers, somos una cultura.',
	brand: {
		heroLogo: '/brand/MONOCROMATICO_BLANCO.svg',
		heroLogoMotion: '/brand/logo-reveal-transparent.webp',
		isotype: '/brand/ISOTIPO.svg',
		phraseMark: '/brand/FRASE.svg',
		footerLogo: '/brand/LOGOTIPO.svg',
	},
	media: {
		storefront: {
			src: '/images/local-fachada.webp',
			alt: 'Entrada del local KING URBAN en Madrid, Cundinamarca',
		},
		interior: {
			src: '/images/local-interior.webp',
			alt: 'Interior del local KING URBAN',
		},
		sneakers: {
			src: '/images/sneaker-detalle.webp',
			alt: 'Sneakers exhibidos en el local KING URBAN',
		},
	},
	editorial: {
		label: 'Galería visual de KING URBAN',
		title: 'Sneakers, ropa y cultura',
		photos: [
			{ label: 'Sneakers', src: '/images/sneaker-detalle.webp', alt: 'Sneakers exhibidos en el local KING URBAN', width: 1200, height: 1600 },
			{ label: 'El local', src: '/images/local-interior.webp', alt: 'Interior del local KING URBAN', width: 1600, height: 900 },
			{ label: 'KING URBAN', src: '/images/local-fachada.webp', alt: 'Entrada del local KING URBAN en Madrid, Cundinamarca', width: 1600, height: 918 },
		],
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
		},
		about: {
			index: '01',
			title: 'Conócenos',
			copy: 'Somos una marca que ofrece ropa de alta calidad y sneakers para dama y caballero. Buscamos ampliar nuestra presencia en redes sociales.',
		},
		services: {
			index: '02',
			title: 'Qué hacemos',
			copy: 'Vendemos sneakers de distintas referencias y prendas para dama y caballero: conjuntos, camisetas, buzos y hoodies, chaquetas y gorras.',
		},
	},
	contact: {
		index: '03',
		title: 'Contacto',
		whatsapp: {
			label: 'WhatsApp',
			value: 'Escríbenos',
			href: 'https://wa.link/k63x5g' as string | null,
			fallbackHref: '#contacto',
		},
		socials: {
			label: 'Redes sociales',
			links: [
				{ label: 'TikTok', href: 'https://www.tiktok.com/@king.vrban?_r=1&_t=ZS-9BjVTueQgvi', network: 'tiktok' },
				{ label: 'Instagram', href: 'https://www.instagram.com/king_vrban?fqnt=NXVoMnU2NXUxNXl4', network: 'instagram' },
			],
		},
		location: {
			value: 'Cra. 21 #5-05, Madrid, Cundinamarca, Colombia',
			label: 'Ubicación',
			visitLabel: 'Vis\u00edtanos',
			directionsLabel: 'Cómo llegar',
			directionsHref: 'https://www.google.com/maps/search/?api=1&query=Cra.%2021%20%235-05%2C%20Madrid%2C%20Cundinamarca%2C%20Colombia',
		},
	},
} as const;
