/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';
import { ChevronDown, CreditCard, Heart, MessageCircle, Shield, Zap } from 'lucide-react';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';

import type { StorefrontProductDetail } from '@/components/storefront/storefront-product';
import { formatPriceARS } from '@/lib/money/format-price-ars';
import { productoDetalleCopy } from './producto-detalle-copy';
import { useState } from 'react';
import { useTranslations } from 'next-intl';

const BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);
const FEEDBACK_DURATION = 0.16;

function getFeedbackTransition(reduceMotion: boolean) {
	return reduceMotion ? { duration: 0.01 } : { duration: FEEDBACK_DURATION, ease: BRAND_EASE };
}

interface ShadeOption {
	id: string;
	name: string;
	description: string;
	color: string;
	stockStatus: 'immediate' | 'low';
	stockCount?: number;
}

const SHADE_OPTIONS: [ShadeOption, ...ShadeOption[]] = [
	{
		id: 'chill',
		name: 'Chill (Translucent Jelly)',
		description: 'Transparente puro glossy con brillo mojado.',
		color: 'from-white/90 via-sky-100 to-cream',
		stockStatus: 'immediate',
	},
	{
		id: 'pistachio',
		name: 'Pistachio (Semi-Sheer Nude)',
		description: 'Nude semitranslúcido con fondo durazno cálido.',
		color: 'var(--lemon)',
		stockStatus: 'immediate',
	},
	{
		id: 'sesame',
		name: 'Sesame (Soft Mauve Jelly)',
		description: 'Malva lechoso translúcido ideal tonos medios.',
		color: 'var(--pink)',
		stockStatus: 'immediate',
	},
	{
		id: 'coconut',
		name: 'Coconut (Semi-Sheer Berry)',
		description: 'Tono mora jugosa translúcida efecto mordido.',
		color: 'var(--pink)',
		stockStatus: 'low',
		stockCount: 3,
	},
];

// eslint-disable-next-line complexity -- design-driven conditional copy/styling; extracting helpers would scatter the section. ticket: lint/design-branching
export function ProductoDetallePurchase({
	locale,
	product,
	priceCents,
}: {
	locale: string;
	product: StorefrontProductDetail;
	priceCents: number;
}) {
	const t = useTranslations('productDetail');
	const _copy = productoDetalleCopy(locale);
	const reduceMotion = useReducedMotion() ?? false;
	const [selectedShade, setSelectedShade] = useState(SHADE_OPTIONS[0]);
	const [quantity, setQuantity] = useState(1);
	const [openAccordions, setOpenAccordions] = useState<string[]>([]);

	const salePriceCents = product.sale_price_cents ?? priceCents;
	const discountPercent =
		priceCents > salePriceCents
			? Math.round(((priceCents - salePriceCents) / priceCents) * 100)
			: 0;
	const installmentCount = 3;
	const installmentAmount = Math.round(salePriceCents / installmentCount / 100);
	const transferDiscountPercent = 10;
	const transferTotal = Math.round((salePriceCents * (100 - transferDiscountPercent)) / 100 / 100);

	const toggleAccordion = (key: string) => {
		setOpenAccordions((prev) =>
			prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
		);
	};

	const feedbackTransition = getFeedbackTransition(reduceMotion);

	return (
		<div data-purpose="product-purchase" className="flex flex-col gap-8">
			{/* Pills */}
			<div className="flex flex-wrap items-center gap-3">
				<span className="inline-flex items-center gap-2 px-3 py-1 bg-lemon border-ink border-[2px] shadow-pop-sm font-label text-sm font-bold uppercase text-ink">
					<Shield aria-hidden="true" className="h-4 w-4 text-ink" />
					{t('pills.brandCurated', { brand: product.brand ?? 'TOWER 28 BEAUTY' })}
				</span>
				<span className="inline-flex items-center px-2.5 py-1 bg-cream border-ink border-[2px] font-label text-sm font-extrabold uppercase text-orange">
					{t('pills.hotDrop', { number: product.hot_drop_number ?? '42' })}
				</span>
			</div>

			{/* Title & Subtitle */}
			<div className="space-y-2">
				<h1 className="font-display text-4xl md:text-5xl leading-[1.05] font-bold tracking-tight text-ink">
					{product.name}
				</h1>
				<p className="font-body text-base text-ink/85 font-medium max-w-xl">
					{product.description ?? t('purchase.shadeMissing')}
				</p>
			</div>

			{/* Rating & Verified Badge */}
			<div className="flex flex-wrap items-center gap-3 py-2 border-y-ink border-[2px]">
				<div className="flex items-center gap-1.5 bg-cream px-3 py-1 border-ink border-[2px]">
					<div className="flex text-orange" aria-label={t('title.ratingAria', { rating: '4.9' })}>
						{[1, 2, 3, 4, 5].map((n) => (
							<span key={n} className=" text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
								star
							</span>
						))}
					</div>
					<span className="font-label text-base text-ink ml-1">4.9</span>
				</div>
				<span className="font-body text-sm text-ink font-semibold underline decoration-[2px] decoration-pink">
					{t('title.reviewsCount', { count: product.reviews_count ?? '342' })}
				</span>
				<span className="font-label text-xs text-aqua font-extrabold ml-auto">
					{t('pills.verified')}
				</span>
			</div>

			{/* Price Block */}
			<div className="w-full bg-cream border-ink border-[3px] shadow-pop-lg p-5 space-y-3">
				<div className="flex items-baseline flex-wrap gap-3">
					<span className="font-display text-4xl leading-none text-ink">
						{formatPriceARS(salePriceCents / 100, locale)}
						<span className="font-body text-xl font-normal text-ink/50 ml-1">ARS</span>
					</span>
					{priceCents > salePriceCents && (
						<span className="font-display text-xl text-ink/50 line-through self-center">
							{formatPriceARS(priceCents / 100, locale)} ARS
						</span>
					)}
					{discountPercent > 0 && (
						<span className="bg-pink text-ink px-3 py-1 border-ink border-[2px] font-label text-sm font-bold uppercase shadow-pop-sm">
							{t('price.discountBadge', { percent: discountPercent })}
						</span>
					)}
				</div>

				{/* Cuotas & Transfer Discount */}
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t-ink border-[2px]">
					<motion.div
						whileHover={reduceMotion ? undefined : { scale: 1.01 }}
						whileTap={reduceMotion ? undefined : { scale: 0.99 }}
						transition={feedbackTransition}
						className="bg-lemon border-ink border-[2px] p-3 flex items-center gap-2"
					>
						<CreditCard aria-hidden="true" className="h-5 w-5 text-ink" />
						<div className="leading-tight">
							<span className="font-label text-sm font-bold uppercase text-ink block">
								{t('price.installments.label', { count: installmentCount })}
							</span>
							<span className="font-body text-xs text-ink font-bold">
								{t('price.installments.amount', {
									amount: formatPriceARS(installmentAmount, locale),
								})}
							</span>
						</div>
					</motion.div>

					<motion.div
						whileHover={reduceMotion ? undefined : { scale: 1.01 }}
						whileTap={reduceMotion ? undefined : { scale: 0.99 }}
						transition={feedbackTransition}
						className="bg-aqua border-ink border-[2px] p-3 flex items-center gap-2"
					>
						<Zap aria-hidden="true" className="h-5 w-5 text-ink" />
						<div className="leading-tight">
							<span className="font-label text-sm font-bold uppercase text-ink block">
								{t('price.transferDiscount.label', { percent: transferDiscountPercent })}
							</span>
							<span className="font-body text-xs text-ink font-bold">
								{t('price.transferDiscount.total', {
									amount: formatPriceARS(transferTotal, locale),
								})}
							</span>
						</div>
					</motion.div>
				</div>
			</div>

			{/* Shade Selector */}
			<div className="bg-cream border-ink border-[3px] shadow-pop p-5 space-y-3">
				<div className="flex items-center justify-between">
					<span className="font-label text-lg font-bold uppercase text-ink">
						{t('shades.label')}{' '}
						<span className="font-extrabold text-cobalt">{selectedShade.name}</span>
					</span>
					<span className="font-label text-xs px-2 py-0.5 bg-aqua border-ink border-[1.5px] text-ink">
						{selectedShade.stockStatus === 'immediate'
							? t('shades.stockImmediate')
							: t('shades.stockLow', { count: selectedShade.stockCount ?? '3' })}
					</span>
				</div>

				<div
					className="grid grid-cols-2 sm:grid-cols-4 gap-2"
					role="radiogroup"
					aria-label={t('shades.label')}
				>
					{SHADE_OPTIONS.map((shade) => (
						<motion.button
							key={shade.id}
							type="button"
							role="radio"
							aria-checked={selectedShade.id === shade.id}
							aria-label={`${shade.name}: ${t(`shades.descriptions.${shade.id}`)}`}
							onClick={() => setSelectedShade(shade)}
							whileHover={reduceMotion ? undefined : { scale: 1.02 }}
							whileTap={reduceMotion ? undefined : { scale: 0.98 }}
							transition={feedbackTransition}
							className={`shade-btn relative bg-cream border-ink border-[3px] shadow-pop-sm p-2 text-left flex flex-col items-center gap-1.5 transition-all ${
								selectedShade.id === shade.id
									? 'ring-2 ring-cobalt opacity-100'
									: 'opacity-85 hover:opacity-100'
							}`}
						>
							<div
								className="w-10 h-10 rounded-full border-ink border-[2.5px] shadow-inner flex items-center justify-center"
								style={{
									background: shade.color.startsWith('#')
										? shade.color
										: `linear-gradient(to bottom right, ${shade.color})`,
								}}
							>
								{shade.id === 'chill' && (
									<span className=" text-cobalt text-[18px]" aria-hidden="true">
										water_drop
									</span>
								)}
							</div>
							<span className="font-label text-sm font-bold uppercase text-ink">
								{shade.name.split(' ')[0]}
							</span>
							<span className="font-body text-[11px] leading-none font-extrabold text-aqua">
								{shade.stockStatus === 'immediate'
									? t('shades.stockImmediate')
									: t('shades.stockLow', { count: shade.stockCount ?? '3' })}
							</span>
						</motion.button>
					))}
				</div>

				<p className="font-body text-sm text-ink/80 italic pt-1">
					&quot;{t(`shades.descriptions.${selectedShade.id}`)}&quot;
				</p>
			</div>

			{/* Quantity & Main CTA */}
			<div className="flex flex-col sm:flex-row items-stretch gap-3">
				{/* Stepper */}
				<div className="h-14 bg-cream border-ink border-[3px] shadow-pop flex items-center justify-between px-2 w-full sm:w-36 shrink-0">
					<motion.button
						type="button"
						aria-label={t('quantity.decrease')}
						onClick={() => setQuantity((q) => Math.max(1, q - 1))}
						whileTap={reduceMotion ? undefined : { scale: 0.9 }}
						transition={feedbackTransition}
						className="w-9 h-9 flex items-center justify-center font-display text-xl text-ink hover:bg-lemon border-ink border-[2px] hover:border-ink rounded-full transition-colors"
					>
						−
					</motion.button>
					<span className="font-label text-lg font-black text-ink w-8 text-center">{quantity}</span>
					<motion.button
						type="button"
						aria-label={t('quantity.increase')}
						onClick={() => setQuantity((q) => q + 1)}
						whileTap={reduceMotion ? undefined : { scale: 0.9 }}
						transition={feedbackTransition}
						className="w-9 h-9 flex items-center justify-center font-display text-xl text-ink hover:bg-lemon border-ink border-[2px] hover:border-ink rounded-full transition-colors"
					>
						+
					</motion.button>
				</div>

				{/* Main CTA */}
				<motion.button
					type="button"
					whileHover={reduceMotion ? undefined : { scale: 1.01, x: 1, y: 1 }}
					whileTap={reduceMotion ? undefined : { scale: 0.99 }}
					transition={feedbackTransition}
					className="flex-1 h-14 bg-ink text-cream border-ink border-[3px] shadow-[5px_5px_0px_var(--pink)] hover:shadow-[7px_7px_0px_var(--pink)] hover:-translate-x-[2px] hover:-translate-y-[2px] active:translate-x-0 active:translate-y-0 active:shadow-[2px_2px_0px_var(--pink)] transition-all flex items-center justify-center gap-3 px-6 font-label text-lg font-bold uppercase"
				>
					<span>{t('cta.addToBag', { price: formatPriceARS(salePriceCents / 100, locale) })}</span>
					<span className=" text-[22px]" aria-hidden="true">
						arrow_forward
					</span>
				</motion.button>
			</div>

			{/* Secondary Buttons */}
			<div className="grid grid-cols-2 gap-3">
				<motion.button
					type="button"
					whileHover={reduceMotion ? undefined : { scale: 1.01 }}
					whileTap={reduceMotion ? undefined : { scale: 0.99 }}
					transition={feedbackTransition}
					className="h-11 bg-cream border-ink border-[2px] shadow-pop-sm font-label text-lg font-bold uppercase text-ink hover:bg-pink transition-all flex items-center justify-center gap-2"
				>
					<Heart aria-hidden="true" className="h-5 w-5" />
					{t('cta.wishlist')}
				</motion.button>

				<motion.button
					type="button"
					whileHover={reduceMotion ? undefined : { scale: 1.01 }}
					whileTap={reduceMotion ? undefined : { scale: 0.99 }}
					transition={feedbackTransition}
					className="h-11 bg-cream border-ink border-[2px] shadow-pop-sm font-label text-lg font-bold uppercase text-ink hover:bg-aqua transition-all flex items-center justify-center gap-2"
				>
					<MessageCircle aria-hidden="true" className="h-5 w-5" />
					{t('cta.whatsapp')}
				</motion.button>
			</div>

			{/* Biosecurity & Logistics Panel */}
			<div className="w-full bg-aqua/10 border-ink border-[3px] shadow-pop p-5 space-y-2">
				<div className="flex items-center gap-2 text-ink">
					<Shield aria-hidden="true" className="h-6 w-6 text-aqua" />
					<h4 className="font-label text-lg font-bold uppercase tracking-tight">
						{t('biosecurity.title')}
					</h4>
				</div>
				<p className="font-body text-sm text-ink/90 leading-relaxed">{t('biosecurity.body')}</p>
			</div>

			{/* Accordions */}
			<div className="space-y-2 border-t-ink border-[3px] pt-5">
				{[
					{
						key: 'whatIs',
						title: t('accordions.whatIs.title'),
						content: (
							<>
								<p>{t('accordions.whatIs.body1', { productName: product.name })}</p>
								<p>{t('accordions.whatIs.body2')}</p>
							</>
						),
					},
					{
						key: 'usage',
						title: t('accordions.usage.title'),
						content: (
							<>
								<p>
									<strong>{t('accordions.usage.tip1Title')}</strong>{' '}
									{t('accordions.usage.tip1Body')}
								</p>
								<p>
									<strong>{t('accordions.usage.tip2Title')}</strong>{' '}
									{t('accordions.usage.tip2Body')}
								</p>
							</>
						),
					},
					{
						key: 'ingredients',
						title: t('accordions.ingredients.title'),
						content: (
							<>
								<p>{t('accordions.ingredients.body1')}</p>
								<p>{t('accordions.ingredients.body2')}</p>
							</>
						),
					},
					{
						key: 'shipping',
						title: t('accordions.shipping.title'),
						content: (
							<>
								<p>{t('accordions.shipping.item1')}</p>
								<p>{t('accordions.shipping.item2')}</p>
								<p>{t('accordions.shipping.item3')}</p>
							</>
						),
					},
				].map((acc) => (
					<motion.div
						key={acc.key}
						initial={reduceMotion ? undefined : { height: 0, opacity: 0 }}
						animate={{
							height: openAccordions.includes(acc.key) ? 'auto' : 0,
							opacity: openAccordions.includes(acc.key) ? 1 : 0,
						}}
						transition={reduceMotion ? { duration: 0.01 } : { duration: 0.28, ease: BRAND_EASE }}
						className="border-ink border-[2px] bg-cream overflow-hidden"
					>
						<button
							type="button"
							onClick={() => toggleAccordion(acc.key)}
							className="w-full p-5 flex items-center justify-between text-left font-label text-lg font-bold uppercase text-ink hover:bg-lemon/30 transition-colors"
						>
							<span>{acc.title}</span>
							<ChevronDown
								aria-hidden="true"
								className={` transition-transform ${openAccordions.includes(acc.key) ? 'rotate-180' : ''}`}
								style={{ fontVariationSettings: "'FILL' 1" }}
							>
								expand_more
							</ChevronDown>
						</button>
						<div className="px-5 pb-5 font-body text-sm text-ink/90 space-y-2 border-t-ink border-[2px] border-opacity-30 pt-2">
							{acc.content}
						</div>
					</motion.div>
				))}
			</div>
		</div>
	);
}
