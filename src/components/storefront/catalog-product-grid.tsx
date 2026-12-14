'use client';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';

import { CatalogEditorialBanner } from './catalog-editorial-banner';
import { CatalogProductCard } from './catalog-product-card';
import { useTranslations } from 'next-intl';

interface Product {
	id: string;
	name: string;
	brand: string;
	imageUrl: string;
	priceCents: number;
	rating: number;
	reviewCount: number;
	shades: string[];
	tag: string;
	stockStatus: string;
}

interface CatalogProductGridProps {
	locale: string;
	products: Product[];
	gridCols: number;
}

const EDITORIAL_BANNERS = [
	{ id: 'ar-tryon', type: 'arTryon', afterIndex: 2 },
	{ id: 'brand-bundle', type: 'brandBundle', afterIndex: 5 },
];

export function CatalogProductGrid({ locale, products, gridCols }: CatalogProductGridProps) {
	const _t = useTranslations('catalog');
	const reduceMotion = useReducedMotion() ?? false;

	return (
		<div
			id="catalog-grid"
			className={`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 ${gridCols === 4 ? 'xl:grid-cols-4' : ''}`}
		>
			{products.map((product, index) => {
				const banner = EDITORIAL_BANNERS.find((b) => b.afterIndex === index);
				return (
					<motion.div
						key={product.id}
						initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{
							duration: 0.4,
							ease: cubicBezier(0.2, 0.8, 0.2, 1),
							delay: index * 0.06,
						}}
					>
						<CatalogProductCard
							locale={locale}
							product={{
								price: product.priceCents / 100,
								price_cents: product.priceCents,
								sale_price_cents: null,
								id: product.id,
								name: product.name,
								slug: product.id,
								description: null,
								image_url: product.imageUrl,
								brand: product.brand,
								category: '',
								subcategory: '',
							}}
							badge=""
							viewLabel="Ver producto"
						/>
						{banner && (
							<CatalogEditorialBanner
								key={banner.id}
								locale={locale}
								type={banner.type as 'arTryon' | 'brandBundle'}
								gridCols={gridCols}
							/>
						)}
					</motion.div>
				);
			})}
		</div>
	);
}
