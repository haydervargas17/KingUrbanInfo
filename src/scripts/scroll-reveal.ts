let revealObserver: IntersectionObserver | undefined;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function initializeScrollRevealFallback() {
	const supportsScrollAnimations =
		typeof CSS !== 'undefined' &&
		CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

	if (reducedMotion.matches || supportsScrollAnimations || !('IntersectionObserver' in window)) {
		revealObserver?.disconnect();
		document.documentElement.classList.remove('scroll-reveal-fallback');
		return;
	}

	document.documentElement.classList.add('scroll-reveal-fallback');
	revealObserver?.disconnect();
	revealObserver = new IntersectionObserver((entries, observer) => {
		for (const entry of entries) {
			if (entry.isIntersecting) {
				entry.target.classList.add('is-visible');
				observer.unobserve(entry.target);
			}
		}
	}, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

	document.querySelectorAll<HTMLElement>('.reveal-on-scroll:not(.is-visible)')
		.forEach((section) => revealObserver?.observe(section));
}

initializeScrollRevealFallback();
document.addEventListener('astro:page-load', initializeScrollRevealFallback);

if (typeof reducedMotion.addEventListener === 'function') {
	reducedMotion.addEventListener('change', initializeScrollRevealFallback);
} else {
	reducedMotion.addListener(initializeScrollRevealFallback);
}
