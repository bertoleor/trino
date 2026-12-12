/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';
import { ArrowRight, Plus } from 'lucide-react';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';

import Image from 'next/image';
import Link from 'next/link';
import { formatPriceARS } from '@/lib/money/format-price-ars';

import { useTranslations } from 'next-intl';

const BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);

interface CompatibleProduct {
	id: string;
	name: string;
	brand: string;
	imageUrl: string;
	priceCents: number;
	description: string;
	tag: string;
	tagBg: string;
	tagTextColor: string;
	bgColor: string;
}

const COMPATIBLE_PRODUCTS: CompatibleProduct[] = [
	{
		id: 'summer-fridays-lip-butter',
		name: 'Lip Butter Balm (Vanilla)',
		brand: 'Summer Fridays',
		imageUrl: '/images/compatible/summer-fridays-lip-butter.webp',
		priceCents: 2_890_00,
		description: 'Bálsamo ultra hidratante nutritivo',
		tag: 'BEST SELLER',
		tagBg: 'bg-pink',
		tagTextColor: 'text-ink',
		bgColor: 'bg-orange/10',
	},
	{
		id: 'saie-dew-blush',
		name: 'Dew Blush Liquid Cheek',
		brand: 'Saie Beauty',
		imageUrl: '/images/compatible/saie-dew-blush.webp',
		priceCents: 2_950_00,
		description: 'Efecto glow natural y fresco',
		tag: 'DEWY FINISH',
		tagBg: 'bg-aqua',
		tagTextColor: 'text-ink',
		bgColor: 'bg-cobalt/10',
	},
	{
		id: 'tower28-sos-spray',
		name: 'SOS Daily Facial Spray (120ml)',
		brand: 'Tower 28 Beauty',
		imageUrl: '/images/compatible/tower28-sos-spray.webp',
		priceCents: 3_400_00,
		description: 'Calmante para rojeces pre-makeup',
		tag: 'VIRAL SOS',
		tagBg: 'bg-lemon',
		tagTextColor: 'text-ink',
		bgColor: 'bg-orange/10',
	},
	{
		id: 'rhode-peptide-lip',
		name: 'Peptide Lip Treatment',
		brand: 'Rhode Skin',
		imageUrl: '/images/compatible/rhode-peptide-lip.webp',
		priceCents: 3_150_00,
		description: 'Péptidos reparadores brillo espejo',
		tag: 'ÚLTIMAS UNIDADES',
		tagBg: 'bg-lilac',
		tagTextColor: 'text-cream',
		bgColor: 'bg-lilac/10',
	},
];

export function ProductoDetalleCompatible({ locale }: { locale: string }) {
	const t = useTranslations('productDetail');

	const reduceMotion = useReducedMotion() ?? false;

	return (
		<section data-purpose="product-compatible" className="bg-cream px-4 py-16 sm:px-6">
			<div className="mx-auto max-w-7xl space-y-8">
				<div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
					<div>
						<span className="font-label text-xs font-bold uppercase px-2.5 py-1 bg-aqua border-ink border-[1.5px]">
							{t('compatible.eyebrow')}
						</span>
						<h3 className="font-display mt-2 text-3xl md:text-4xl leading-tight font-bold text-ink">
							{t('compatible.title')}
						</h3>
					</div>
					<Link
						href={`/${locale}/tienda`}
						className="font-label text-lg font-bold uppercase text-ink hover:underline flex items-center gap-1 shrink-0"
					>
						{t('compatible.cta')}
						<ArrowRight aria-hidden="true" className="h-5 w-5" />
					</Link>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
					{COMPATIBLE_PRODUCTS.map((product, index) => (
						<motion.article
							key={product.id}
							initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{
								...(reduceMotion ? { duration: 0.01 } : { duration: 0.16, ease: BRAND_EASE }),
								delay: index * 0.06,
							}}
							whileHover={reduceMotion ? undefined : { y: -4, boxShadow: '6px 6px 0px var(--ink)' }}
							className={`${product.bgColor} border-ink border-[3px] shadow-pop hover:shadow-pop-lg transition-all flex flex-col justify-between`}
						>
							<div>
								<div className="relative aspect-square border-b-ink border-[3px] {product.bgColor} p-4 flex items-center justify-center overflow-hidden">
									<span className="absolute top-2 left-2 font-label text-[10px] font-bold uppercase px-2 py-0.5 border-ink border-[1.5px] {product.tagBg} {product.tagTextColor}">
										{t(`compatible.tags.${product.tag.toLowerCase().replace(/\s+/g, '')}`) ||
											product.tag}
									</span>
									<Image
										src={product.imageUrl}
										alt={product.name}
										fill
										sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 25vw"
										className="w-full h-full object-contain"
									/>
								</div>
								<div className="p-4 space-y-1">
									<span className="font-label text-sm font-bold uppercase text-cobalt">
										{product.brand}
									</span>
									<h4 className="font-label text-lg font-bold text-ink leading-tight">
										{product.name}
									</h4>
									<p className="font-body text-sm text-ink/70">{product.description}</p>
								</div>
							</div>
							<div className="p-4 pt-0 flex items-center justify-between border-t-ink border-[2px] border-opacity-20 mt-2">
								<span className="font-display text-lg font-bold text-ink">
									{formatPriceARS(product.priceCents / 100, locale)} ARS
								</span>
								<motion.button
									type="button"
									aria-label={`${t('cta.addCompatible')}: ${product.name}`}
									whileHover={reduceMotion ? undefined : { scale: 1.1 }}
									whileTap={reduceMotion ? undefined : { scale: 0.95 }}
									transition={{ duration: 0.16, ease: BRAND_EASE }}
									className="w-10 h-10 bg-lemon border-ink border-[2px] shadow-pop-sm flex items-center justify-center hover:bg-ink hover:text-cream transition-colors"
								>
									<Plus aria-hidden="true" className="h-5 w-5 text-ink" />
								</motion.button>
							</div>
						</motion.article>
					))}
				</div>
			</div>
		</section>
	);
}
