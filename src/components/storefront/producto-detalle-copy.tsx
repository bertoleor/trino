import { en } from './producto-detalle-copy-en';
import { esAR } from './producto-detalle-copy-es';
import { fr } from './producto-detalle-copy-fr';
import { ptBR } from './producto-detalle-copy-pt';

export type DetalleLocale = 'es-AR' | 'en' | 'fr' | 'pt-BR';

export interface ProductoDetalleBreadcrumb {
	label: string;
	home: string;
	shop: string;
	category?: string;
}

// Los cuatro locales combinan dos generaciones del copy del PDP: la rica de es-AR
// (thumbnails/socialProof/accordions) y la simple histórica (emptyTitle/purchase/details).
// Cada sección se tipa como unión opcional de ambas formas reales.
export interface ProductoDetalleGalleryCopy {
	altPrefix?: string;
	thumbnails?: { pack: string; swatch: string; texture: string; seal: string };
	zoomLabel?: string;
	socialProof?: { delivered: string; hashtag: string };
	emptyTitle?: string;
	emptyBody?: string;
	badge?: string;
	detailBadge?: string;
}

export interface ProductoDetallePurchaseCopy {
	priceLabel?: string;
	shadeTitle?: string;
	shadeMissing?: string;
	addToBag?: string;
	save?: string;
	note?: string;
	savings?: string;
}

export interface ProductoDetallePriceCopy {
	currency: string;
	discountBadge: string;
	installments: { label: string; amount: string };
	transferDiscount: { label: string; total: string };
}

export interface ProductoDetalleShadesCopy {
	label: string;
	selectedPrefix: string;
	stockImmediate: string;
	stockLow: string;
	descriptions: { chill: string; pistachio: string; sesame: string; coconut: string };
}

export interface ProductoDetalleAccordionSection {
	title: string;
	body1: string;
	body2: string;
}

export interface ProductoDetalleCopy {
	breadcrumb?: ProductoDetalleBreadcrumb;
	banner?: { label: string; body: string };
	metadata?: { restockBadge: string; skuPrefix: string };
	gallery?: ProductoDetalleGalleryCopy;
	purchase?: ProductoDetallePurchaseCopy;
	pills?: { brandCurated: string; hotDrop: string; verified: string };
	title?: { ratingAria: string; reviewsCount: string };
	price?: ProductoDetallePriceCopy;
	shades?: ProductoDetalleShadesCopy;
	quantity?: { decrease: string; increase: string };
	cta?: {
		addToBag: string;
		wishlist: string;
		chat: string;
		addDuo: string;
		addCompatible: string;
		writeReview: string;
	};
	biosecurity?: { title: string; body: string };
	accordions?: {
		whatIs: ProductoDetalleAccordionSection;
		usage: {
			title: string;
			tip1Title: string;
			tip1Body: string;
			tip2Title: string;
			tip2Body: string;
		};
		ingredients: ProductoDetalleAccordionSection;
		shipping: { title: string; item1: string; item2: string; item3: string };
	};
	bundle?: {
		eyebrow?: string;
		title?: string;
		body?: string;
		savings?: string;
		step1?: string;
		step2?: string;
		price?: string;
		originalPrice?: string;
		installments?: string;
		cta?: string;
		steps?: string[];
	};
	compatible?: {
		eyebrow?: string;
		title?: string;
		cta?: string;
		emptyTitle?: string;
		emptyBody?: string;
		tags?:
			| { bestSeller: string; dewyFinish: string; viralSos: string; lowStock: string }
			| unknown[];
	};
	reviews?: {
		eyebrow?: string;
		hashtag?: string;
		title?: string;
		body?: string;
		verified?: string;
		lightCondition?: string;
		showroomCondition?: string;
		unboxingCondition?: string;
		writeReview?: string;
		items?: unknown[];
	};
	details?: { title?: string; items?: { title: string; body: string }[] };
	community?: { [key: string]: string };
}

const COPY: Record<DetalleLocale, ProductoDetalleCopy> = {
	'es-AR': esAR,
	en,
	fr,
	'pt-BR': ptBR,
};

export function productoDetalleCopy(locale: string): ProductoDetalleCopy {
	return COPY[locale as DetalleLocale] ?? esAR;
}
