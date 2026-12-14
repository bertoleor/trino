/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';

import Image from 'next/image';
import { ShoppingBag } from 'lucide-react';
import { formatPriceARS } from '@/lib/money/format-price-ars';
import { useTranslations } from 'next-intl';

const BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);
const FEEDBACK_DURATION = 0.16;

function getFeedbackTransition(reduceMotion: boolean) {
	return reduceMotion ? { duration: 0.01 } : { duration: FEEDBACK_DURATION, ease: BRAND_EASE };
}

interface BundleProduct {
	id: string;
	name: string;
	brand: string;
	imageUrl: string;
	priceCents: number;
	originalPriceCents?: number;
	tag: string;
	tagBg: string;
	tagTextColor: string;
	step: number;
	description?: string;
}

const BUNDLE_PRODUCTS: [BundleProduct, BundleProduct] = [
	{
		id: 'tower28-lip-jelly-oil',
		name: 'Tower 28 Lip Jelly Oil',
		brand: 'Tower 28 Beauty',
		imageUrl: '/images/bundle/tower28-lip-jelly-oil.webp',
		priceCents: 2_250_00,
		originalPriceCents: 2_600_00,
		tag: 'PASO 1',
		tagBg: 'bg-lemon',
		tagTextColor: 'text-ink',
		step: 1,
	},
	{
		id: 'rare-beauty-soft-pinch',
		name: 'Rare Beauty Soft Pinch Blush',
		brand: 'Rare Beauty',
		imageUrl: '/images/bundle/rare-beauty-soft-pinch.webp',
		priceCents: 3_000_00,
		tag: 'PASO 2',
		tagBg: 'bg-pink',
		tagTextColor: 'text-ink',
		step: 2,
		description: 'Tono Happy o Hope (7.5ml)',
	},
];

export function ProductoDetalleBundle({ locale }: { locale: string }) {
	const t = useTranslations('productDetail');

	const reduceMotion = useReducedMotion() ?? false;

	const bundlePriceCents = BUNDLE_PRODUCTS.reduce((sum, p) => sum + p.priceCents, 0);
	const bundleOriginalCents = BUNDLE_PRODUCTS.reduce(
		(sum, p) => sum + (p.originalPriceCents ?? p.priceCents),
		0
	);
	const savingsCents = bundleOriginalCents - bundlePriceCents;
	const installmentCount = 3;
	const installmentAmount = Math.round(bundlePriceCents / installmentCount / 100);

	const feedbackTransition = getFeedbackTransition(reduceMotion);

	return (
		<section
			data-purpose="product-bundle"
			className="bg-lemon border-y-ink border-[3px] px-4 py-12 sm:px-6"
		>
			<div className="mx-auto max-w-7xl">
				<div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-8">
					<div>
						<span className="inline-block px-2.5 py-0.5 bg-ink text-cream font-label text-[10px] font-bold uppercase border-ink border-[1.5px]">
							{t('bundle.eyebrow')}
						</span>
						<h2 className="font-display mt-2 text-3xl md:text-4xl leading-tight font-bold text-ink">
							{t('bundle.title', { comboName: 'The Dewy Lip & Cheek Look' })}
						</h2>
						<p className="font-body mt-2 max-w-2xl text-ink/90">{t('bundle.body')}</p>
					</div>
					<div className="bg-cream border-ink border-[2px] px-4 py-2 shadow-pop-sm shrink-0">
						<span className="font-label text-xs font-black uppercase text-orange">
							{t('bundle.savings', { amount: formatPriceARS(savingsCents / 100, locale) })}
						</span>
					</div>
				</div>

				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.4, ease: BRAND_EASE }}
					className="bg-cream border-ink border-[3px] shadow-pop-xl p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
				>
					{/* Item 1 */}
					<div className="lg:col-span-3 flex items-center gap-4">
						<div className="w-24 h-28 bg-cream border-ink border-[2px] p-1 shrink-0 overflow-hidden shadow-pop-sm">
							<Image
								src={BUNDLE_PRODUCTS[0].imageUrl}
								alt={BUNDLE_PRODUCTS[0].name}
								fill
								sizes="96px"
								className="object-contain"
							/>
						</div>
						<div>
							<span className="font-label text-[10px] font-bold uppercase px-1.5 py-0.5 border-ink border {BUNDLE_PRODUCTS[0].tagBg} {BUNDLE_PRODUCTS[0].tagTextColor}">
								{t('bundle.step1')}
							</span>
							<h4 className="font-label text-lg font-bold text-ink mt-1 leading-tight">
								{BUNDLE_PRODUCTS[0].name}
							</h4>
							<p className="font-body text-sm text-ink/70">
								{formatPriceARS(BUNDLE_PRODUCTS[0].priceCents / 100, locale)} ARS
							</p>
						</div>
					</div>

					{/* Plus Divider */}
					<div className="lg:col-span-1 flex items-center justify-center">
						<span className="w-10 h-10 rounded-full bg-pink border-ink border-[2px] font-display text-lg font-bold text-ink flex items-center justify-center shadow-pop-sm">
							+
						</span>
					</div>

					{/* Item 2 */}
					<div className="lg:col-span-4 flex items-center gap-4">
						<div className="w-24 h-28 bg-orange/10 border-ink border-[2px] p-1 shrink-0 overflow-hidden shadow-pop-sm">
							<Image
								src={BUNDLE_PRODUCTS[1].imageUrl}
								alt={BUNDLE_PRODUCTS[1].name}
								fill
								sizes="96px"
								className="object-contain"
							/>
						</div>
						<div>
							<span className="font-label text-[10px] font-bold uppercase px-1.5 py-0.5 border-ink border {BUNDLE_PRODUCTS[1].tagBg} {BUNDLE_PRODUCTS[1].tagTextColor}">
								{t('bundle.step2')}
							</span>
							<h4 className="font-label text-lg font-bold text-ink mt-1 leading-tight">
								{BUNDLE_PRODUCTS[1].name}
							</h4>
							<p className="font-body text-sm text-ink/70">
								{BUNDLE_PRODUCTS[1].description ?? ''}
							</p>
							<p className="font-label text-sm font-bold text-ink mt-0.5">
								{formatPriceARS(BUNDLE_PRODUCTS[1].priceCents / 100, locale)} ARS regular
							</p>
						</div>
					</div>

					{/* Bundle Pricing & CTA */}
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.1 }}
						className="lg:col-span-4 bg-cream lg:border-l-ink lg:border-[2px] lg:pl-8 flex flex-col justify-center gap-2"
					>
						<div className="flex items-baseline gap-2">
							<span className="font-display text-3xl leading-none text-ink">
								{formatPriceARS(bundlePriceCents / 100, locale)} ARS
							</span>
							<span className="font-body text-base text-ink/50 line-through">
								{formatPriceARS(bundleOriginalCents / 100, locale)} ARS
							</span>
						</div>
						<p className="font-body text-sm text-ink font-semibold">
							{t('bundle.installments', {
								count: installmentCount,
								amount: formatPriceARS(installmentAmount, locale),
							})}
						</p>
						<motion.button
							type="button"
							whileHover={reduceMotion ? undefined : { scale: 1.01, x: 1, y: 1 }}
							whileTap={reduceMotion ? undefined : { scale: 0.99 }}
							transition={feedbackTransition}
							className="w-full h-12 bg-cobalt text-cream border-ink border-[2.5px] shadow-pop hover:bg-ink hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 transition-all flex items-center justify-center gap-2 mt-1 font-label text-lg font-bold uppercase"
						>
							<ShoppingBag aria-hidden="true" className="h-5 w-5" />
							{t('bundle.cta')}
						</motion.button>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
}
