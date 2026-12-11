import { en } from './producto-detalle-copy-en';
import { esAR } from './producto-detalle-copy-es';
import { fr } from './producto-detalle-copy-fr';
import { ptBR } from './producto-detalle-copy-pt';

export type DetalleLocale = 'es-AR' | 'en' | 'fr' | 'pt-BR';

export interface ProductoDetalleCopy {
	[key: string]: any;
	breadcrumb?: { label: string; home: string; shop: string; category?: string };
	banner?: { label: string; body: string };
	gallery?: { [key: string]: any };
	purchase?: { [key: string]: any };
	bundle?: { [key: string]: any };
	compatible?: { [key: string]: any };
	details?: { [key: string]: any };
	community?: { [key: string]: any };
	reviews?: { [key: string]: any };
	metadata?: any;
	pills?: any;
	title?: any;
	price?: any;
	shades?: any;
	quantity?: any;
	cta?: any;
	biosecurity?: any;
	accordions?: any;
}

const COPY: Record<DetalleLocale, ProductoDetalleCopy> = {
	'es-AR': esAR,
	en,
	fr,
	'pt-BR': ptBR,
};

export function productoDetalleCopy(locale: string): ProductoDetalleCopy {
	return (COPY[locale as DetalleLocale] ?? esAR) as ProductoDetalleCopy;
}
