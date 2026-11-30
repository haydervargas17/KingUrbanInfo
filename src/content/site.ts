import storefrontImage from '../assets/images/local-fachada.webp';
import interiorImage from '../assets/images/local-interior.webp';
import sneakerImage from '../assets/images/sneaker-detalle.webp';

export const site = {
	name: 'KING URBAN',
	seo: {
		siteUrl: 'https://king-urban-info.king-urban-web.workers.dev',
		description: 'KING URBAN en Madrid, Cundinamarca: sneakers y ropa para dama y caballero. M\u00e1s que sneakers, somos una cultura.',
		ogImage: '/images/og-kingurban.jpg',
		ogImageAlt: 'Logo KING URBAN y fotograf\u00eda del local en Madrid, Cundinamarca',
	},
	marquee: 'Sneakers \u00b7 Ropa \u00b7 Dama y caballero',
	phrase: 'Más que sneakers, somos una cultura.',
	brand: {
		heroLogo: '/brand/MONOCROMATICO_BLANCO.svg',
		isotype: '/brand/ISOTIPO.svg',
		phraseMark: '/brand/FRASE.svg',
		footerLogo: '/brand/LOGOTIPO.svg',
	},
	media: {
		storefront: {
			src: storefrontImage,
			alt: 'Entrada del local KING URBAN en Madrid, Cundinamarca',
		},
		interior: {
			src: interiorImage,
			alt: 'Interior del local KING URBAN',
		},
		sneakers: {
			src: sneakerImage,
			alt: 'Sneakers exhibidos en el local KING URBAN',
		},
	},
	editorial: {
		label: 'Galería visual de KING URBAN',
		title: 'Sneakers, ropa y cultura',
		photos: [
			{ label: 'Sneakers', src: sneakerImage, alt: 'Sneakers exhibidos en el local KING URBAN', widths: [320, 480, 640, 960, 1200] },
			{ label: 'El local', src: interiorImage, alt: 'Interior del local KING URBAN', widths: [320, 480, 640, 960, 1280, 1600] },
			{ label: 'KING URBAN', src: storefrontImage, alt: 'Entrada del local KING URBAN en Madrid, Cundinamarca', widths: [320, 480, 640, 960, 1280, 1600] },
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
			invitation: 'S\u00edguenos y conoce nuestra cultura',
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
