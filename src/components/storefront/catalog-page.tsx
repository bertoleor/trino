/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';
import { CatalogControls } from './catalog-controls';
import { CatalogHero } from './catalog-hero';
import { CatalogLoadMore } from './catalog-load-more';
import { CatalogMarquee } from './catalog-marquee';
import { CatalogPillsBar } from './catalog-pills-bar';
import { CatalogProductGrid } from './catalog-product-grid';
import { CatalogSidebar } from './catalog-sidebar';
import { CatalogTrustPillars } from './catalog-trust-pillars';
import { productoDetalleCopy } from './producto-detalle-copy';
import { useState } from 'react';
import { useTranslations } from 'next-intl';

interface BrandFilter {
	id: string;
	name: string;
	count: number;
	selected: boolean;
}

interface CategoryFilter {
	id: string;
	name: string;
	count: number;
	selected: boolean;
}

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
	stockStatus:
		| 'immediate'
		| 'available'
		| 'limited'
		| 'trending'
		| 'iconic'
		| 'fresh'
		| 'mostChosen'
		| 'dewy'
		| 'gloss';
}

const MOCK_BRANDS: BrandFilter[] = [
	{ id: 'tower28', name: 'Tower 28', count: 14, selected: true },
	{ id: 'rarebeauty', name: 'Rare Beauty', count: 22, selected: false },
	{ id: 'glossier', name: 'Glossier', count: 18, selected: false },
	{ id: 'fentybeauty', name: 'Fenty Beauty', count: 24, selected: false },
	{ id: 'rhode', name: 'Rhode', count: 6, selected: false },
	{ id: 'kosas', name: 'Kosas', count: 13, selected: false },
	{ id: 'saie', name: 'Saie', count: 12, selected: false },
	{ id: 'romand', name: 'Rom&nd', count: 19, selected: false },
	{ id: 'benefit', name: 'Benefit Cosmetics', count: 16, selected: false },
	{ id: 'summerfridays', name: 'Summer Fridays', count: 8, selected: false },
];

const MOCK_CATEGORIES: CategoryFilter[] = [
	{ id: 'gloss', name: 'Gloss y Aceite Labial', count: 18, selected: true },
	{ id: 'tints', name: 'Tintas y Rubores Líquidos', count: 14, selected: true },
	{ id: 'bronzer', name: 'Cream Bronzer y Glow', count: 8, selected: false },
	{ id: 'multistick', name: 'Sombras en Barra y Multi-Stick', count: 7, selected: false },
	{ id: 'liners', name: 'Delineadores y Fijación', count: 7, selected: false },
	{ id: 'skincare', name: 'Skincare y Prep', count: 10, selected: false },
];

const MOCK_PRODUCTS: Product[] = [
	{
		id: 'tower28-lip-oil',
		name: 'ShineOn Jelly Lip Oil',
		brand: 'TOWER 28',
		imageUrl: '/images/catalog/tower28-lip-oil.webp',
		priceCents: 1_850_00,
		rating: 4.9,
		reviewCount: 840,
		shades: ['#FFF8E8', '#FF75AE', '#FF5A36'],
		tag: 'tiktokFav',
		stockStatus: 'immediate',
	},
	{
		id: 'tower28-blush',
		name: 'BeachPlease Cream Blush',
		brand: 'TOWER 28',
		imageUrl: '/images/catalog/tower28-blush.webp',
		priceCents: 2_300_00,
		rating: 5.0,
		reviewCount: 610,
		shades: ['#FF5A36', '#FF75AE', 'var(--lemon)'],
		tag: 'bestSeller',
		stockStatus: 'available',
	},
	{
		id: 'rarebeauty-blush',
		name: 'Soft Pinch Liquid Blush',
		brand: 'RARE BEAUTY',
		imageUrl: '/images/catalog/rarebeauty-blush.webp',
		priceCents: 2_650_00,
		rating: 4.9,
		reviewCount: 1200,
		shades: ['#FF5A36', '#FF75AE', 'var(--pink)'],
		tag: 'viralTiktok',
		stockStatus: 'trending',
	},
	{
		id: 'glossier-cloudpaint',
		name: 'Cloud Paint Seamless Cheek',
		brand: 'GLOSSIER',
		imageUrl: '/images/catalog/glossier-cloudpaint.webp',
		priceCents: 2_500_00,
		rating: 4.8,
		reviewCount: 490,
		shades: ['#FFD84A', '#FF75AE', '#FF5A36'],
		tag: 'newArrival',
		stockStatus: 'iconic',
	},
	{
		id: 'rhode-peptide',
		name: 'Peptide Lip Tint',
		brand: 'RHODE',
		imageUrl: '/images/catalog/rhode-peptide.webp',
		priceCents: 2_100_00,
		rating: 4.9,
		reviewCount: 920,
		shades: ['#FF75AE', 'var(--pink)', 'var(--lemon)'],
		tag: 'exclusiveDrop',
		stockStatus: 'limited',
	},
	{
		id: 'fenty-glossbomb',
		name: 'Gloss Bomb Lip Luminizer',
		brand: 'FENTY BEAUTY',
		imageUrl: '/images/catalog/fenty-glossbomb.webp',
		priceCents: 2_450_00,
		rating: 4.9,
		reviewCount: 1800,
		shades: ['var(--lemon)', '#FF75AE', '#FFF8E8'],
		tag: 'popular',
		stockStatus: 'mostChosen',
	},
	{
		id: 'saie-dewblush',
		name: 'Dew Blush Liquid Cheek',
		brand: 'SAIE',
		imageUrl: '/images/catalog/saie-dewblush.webp',
		priceCents: 2_900_00,
		rating: 4.8,
		reviewCount: 380,
		shades: ['#FF75AE', '#FF5A36', 'var(--lemon)'],
		tag: 'immediateStock',
		stockStatus: 'dewy',
	},
	{
		id: 'kosas-concealer',
		name: 'Revealer Creamy Concealer',
		brand: 'KOSAS',
		imageUrl: '/images/catalog/kosas-concealer.webp',
		priceCents: 3_500_00,
		rating: 4.7,
		reviewCount: 710,
		shades: ['#FFF8E8', 'var(--lemon)', 'var(--pink)'],
		tag: 'skincareActive',
		stockStatus: 'fresh',
	},
	{
		id: 'romand-tint',
		name: 'Glasting Water Tint',
		brand: 'ROM&ND',
		imageUrl: '/images/catalog/romand-tint.webp',
		priceCents: 1_650_00,
		rating: 4.9,
		reviewCount: 530,
		shades: ['var(--pink)', '#FF5A36', 'var(--lemon)'],
		tag: 'kbeautyTrend',
		stockStatus: 'gloss',
	},
];

export function CatalogPage({ locale }: { locale: string }) {
	const _t = useTranslations('catalog');
	const _copy = productoDetalleCopy(locale);
	const [gridCols, setGridCols] = useState(3);
	const [selectedBrands, setSelectedBrands] = useState<string[]>(['tower28']);
	const [selectedCategories, setSelectedCategories] = useState<string[]>(['gloss', 'tints']);

	const filteredProducts = MOCK_PRODUCTS.filter((p) => {
		if (
			selectedBrands.length &&
			!selectedBrands.includes(p.brand.toLowerCase().replace(/\s+/g, ''))
		) {
			return false;
		}
		return true;
	});

	return (
		<div className="min-h-screen bg-cream">
			{/* Top Marquee */}
			<CatalogMarquee locale={locale} totalProducts={64} />

			{/* Hero Catalog Header */}
			<CatalogHero locale={locale} sp={{}} shown={filteredProducts.length} total={64} />

			{/* Sticky Pills Bar */}
			<CatalogPillsBar
				locale={locale}
				selectedBrands={selectedBrands}
				onBrandChange={setSelectedBrands}
				allProductsCount={64}
			/>

			{/* Controls Strip */}
			<CatalogControls
				locale={locale}
				gridCols={gridCols}
				onGridChange={setGridCols}
				resultCount={filteredProducts.length}
				totalCount={64}
				activeBrand="Tower 28"
			/>

			{/* Main Content: Sidebar + Grid */}
			<section className="w-full px-4 lg:px-12 py-10">
				<div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
					{/* Sidebar */}
					<aside className="lg:col-span-3 w-full">
						<CatalogSidebar
							locale={locale}
							brands={MOCK_BRANDS}
							categories={MOCK_CATEGORIES}
							selectedBrands={selectedBrands}
							onBrandToggle={(id) =>
								setSelectedBrands((prev) =>
									prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
								)
							}
							selectedCategories={selectedCategories}
							onCategoryToggle={(id) =>
								setSelectedCategories((prev) =>
									prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
								)
							}
						/>
					</aside>

					{/* Product Grid */}
					<div className="lg:col-span-9 w-full space-y-8">
						<CatalogProductGrid locale={locale} products={filteredProducts} gridCols={gridCols} />

						{/* Load More + Pagination */}
						<CatalogLoadMore locale={locale} shown={filteredProducts.length} total={64} />
					</div>
				</div>
			</section>

			{/* Trust Pillars */}
			<CatalogTrustPillars locale={locale} />
		</div>
	);
}
