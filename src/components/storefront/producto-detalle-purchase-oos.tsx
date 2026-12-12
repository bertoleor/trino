/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';
import { Blocks, Bolt, CreditCard, Package2, Zap } from 'lucide-react';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';

import { formatPriceARS } from '@/lib/money/format-price-ars';

import { useRouter } from 'next/navigation';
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
	desc: string;
	status: string;
	selected: boolean;
	link?: boolean;
	color: string;
}

const SHADE_OPTIONS: [ShadeOption, ...ShadeOption[]] = [
	{
		id: '01',
		name: '01 Peach Glaze (Actual)',
		desc: 'Durazno traslúcido con destellos dorados',
		status: 'AGOTADO',
		selected: true,
		color: 'var(--orange)',
	},
	{
		id: '02',
		name: '02 Pop Pink',
		desc: 'Rosa chicle vibrante efecto plump',
		status: 'ÚLTIMAS 2 UNIDADES',
		selected: false,
		link: true,
		color: 'var(--pink)',
	},
	{
		id: '03',
		name: '03 Cherry Dew',
		desc: 'Cereza intenso jugoso',
		status: 'AGOTADO',
		selected: false,
		color: 'var(--ink)',
	},
];

// eslint-disable-next-line complexity -- design-driven conditional copy/styling; extracting helpers would scatter the section. ticket: lint/design-branching
export function ProductoDetallePurchaseOOS({
	locale,
	product,
	priceCents,
}: {
	locale: string;
	product: { name: string; brand?: string | null; sku?: string; description?: string | null };
	priceCents: number;
}) {
	const t = useTranslations('productOOS.purchase');
	const reduceMotion = useReducedMotion() ?? false;
	const router = useRouter();
	const [selectedShade, setSelectedShade] = useState(SHADE_OPTIONS[0]);
	const [wishlistActive, setWishlistActive] = useState(false);
	const [wishlistCount, setWishlistCount] = useState(1420);
	const [restockSubmitted, setRestockSubmitted] = useState(false);
	const feedbackTransition = getFeedbackTransition(reduceMotion);

	const installmentCount = 3;
	const installmentAmount = Math.round(priceCents / installmentCount / 100);

	const handleShadeClick = (shade: ShadeOption) => {
		if (shade.link) {
			// Navigate to catalog with filter
			router.push(`/${locale}/tienda?brand=${product.brand?.toLowerCase().replace(/\s+/g, '')}`);
		} else {
			setSelectedShade(shade);
		}
	};

	const handleWishlistToggle = () => {
		setWishlistActive(!wishlistActive);
		setWishlistCount((prev) => (wishlistActive ? prev - 1 : prev + 1));
	};

	const handleRestockSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		setRestockSubmitted(true);
	};

	return (
		<div data-purpose="product-purchase-oos" className="flex flex-col gap-6">
			{/* Header Metadata */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: -16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: BRAND_EASE }}
				className="border-ink bg-white p-6 shadow-pop-lg relative"
			>
				<div className="flex items-center justify-between mb-2">
					<span className="bg-lilac text-ink px-3 py-0.5 border-ink border-[2px] text-xs font-display font-black uppercase tracking-wider">
						{product.brand ?? t('brand')}
					</span>
					<span className="text-[11px] font-bold uppercase tracking-widest text-zinc-600">
						{t('sku', { sku: product.sku ?? 'T28-GLZ-01' })}
					</span>
				</div>
				<motion.h1
					initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.1 }}
					className="font-display text-2xl md:text-3xl text-ink font-black uppercase leading-tight mt-1"
				>
					{product.name} <span className="text-orange">•</span> {selectedShade.name.split(' (')[0]}
				</motion.h1>
				<p className="text-xs font-bold text-zinc-600 uppercase mt-1 tracking-wider">
					{t('subtitle')}
				</p>

				{/* Price & Installments */}
				<div className="mt-4 pt-4 border-t-ink border-[2px] flex items-baseline justify-between">
					<div>
						<span className="font-display text-3xl font-black text-ink tracking-tight">
							{formatPriceARS(priceCents / 100, locale)}{' '}
							<span className="text-base text-zinc-600">ARS</span>
						</span>
						<p className="text-xs font-bold text-aqua bg-ink px-2 py-0.5 inline-block mt-1">
							{t('installments', {
								count: installmentCount,
								amount: formatPriceARS(installmentAmount, locale),
							})}
						</p>
					</div>
					<div className="text-right">
						<span className="inline-block bg-orange text-cream px-2.5 py-1 text-[11px] font-black uppercase border-ink border-[1.5px]">
							{t('outOfStock')}
						</span>
					</div>
				</div>
			</motion.div>

			{/* Shade Selector */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.1 }}
				className="border-ink bg-cream p-5 shadow-pop"
			>
				<div className="flex items-center justify-between mb-3">
					<span className="font-display text-xs font-black uppercase text-ink">
						{t('shades.label')}
					</span>
					<span className="text-[11px] font-bold text-orange">{t('shades.available')}</span>
				</div>
				<div className="space-y-2">
					{SHADE_OPTIONS.map((shade) => (
						<motion.button
							key={shade.id}
							type="button"
							onClick={() => handleShadeClick(shade)}
							whileHover={reduceMotion ? undefined : { scale: 1.01 }}
							whileTap={reduceMotion ? undefined : { scale: 0.98 }}
							transition={feedbackTransition}
							className={`flex items-center justify-between p-2.5 border-ink border-[2px] shadow-pop-sm transition-colors ${
								shade.selected
									? 'bg-white'
									: shade.link
										? 'bg-cream hover:bg-lemon group'
										: 'bg-white opacity-70'
							}`}
						>
							<div className="flex items-center gap-3">
								<div
									className="w-6 h-6 rounded-full border-ink border-[2px] flex-shrink-0"
									style={{ backgroundColor: shade.color }}
								/>
								<div>
									<p
										className={`font-bold text-xs text-ink leading-none ${shade.link ? 'group-hover:underline' : ''}`}
									>
										{shade.name}
									</p>
									<p className="text-[10px] text-zinc-600 mt-0.5">{shade.desc}</p>
								</div>
							</div>
							<span
								className={`text-[10px] font-black uppercase px-2 py-0.5 border border-ink ${
									shade.status === 'AGOTADO'
										? 'bg-ink text-cream'
										: shade.status === 'ÚLTIMAS 2 UNIDADES'
											? 'bg-aqua text-ink shadow-pop-sm'
											: 'bg-zinc-600 text-cream'
								}`}
							>
								{t(`shades.options.${shade.id}.status`) || shade.status}
							</span>
						</motion.button>
					))}
				</div>
			</motion.div>

			{/* Main CTA Disabled */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.2 }}
			>
				<button
					type="button"
					disabled
					className="w-full py-3.5 bg-zinc-300 text-zinc-500 border-ink border-[3px] font-display font-black text-sm uppercase tracking-wider cursor-not-allowed flex items-center justify-center gap-2 select-none shadow-pop-sm"
				>
					<Blocks aria-hidden="true" className="h-5 w-5" />
					{t('mainCta.label')}
				</button>
			</motion.div>

			{/* Restock Alert Card */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.3 }}
				className="border-ink bg-lemon p-6 shadow-pop-xl relative"
			>
				{/* Badge */}
				<div className="inline-block bg-ink text-lemon font-display text-[11px] font-black uppercase px-2.5 py-0.5 border-ink border-[2px] shadow-pop-sm mb-2">
					{t('restockAlert.badge')}
				</div>
				<motion.h2
					initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.3, ease: BRAND_EASE }}
					className="font-display text-xl text-ink font-black uppercase leading-tight"
				>
					{t('restockAlert.title')}
				</motion.h2>
				<motion.p
					initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.1 }}
					className="text-xs text-ink font-semibold mt-2 leading-relaxed"
				>
					{t('restockAlert.body')}
				</motion.p>

				{!restockSubmitted ? (
					<motion.form
						initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.2 }}
						onSubmit={handleRestockSubmit}
						className="mt-4 space-y-3"
						id="restock-form"
					>
						<div>
							<label className="block text-[11px] font-bold uppercase text-ink mb-1">
								{t('restockAlert.emailLabel')}
							</label>
							<input
								type="email"
								required
								className="w-full bg-white border-ink border-[2.5px] px-3.5 py-2 text-xs font-bold text-ink focus:outline-none focus:shadow-pop placeholder:text-zinc-400"
								placeholder={t('restockAlert.emailPlaceholder')}
							/>
						</div>
						<div>
							<label className="block text-[11px] font-bold uppercase text-ink mb-1">
								{t('restockAlert.whatsappLabel')}
							</label>
							<div className="flex items-center">
								<span className="bg-ink text-cream px-3 py-2 border-ink border-[2.5px] border-r-0 text-xs font-bold font-mono">
									{t('restockAlert.whatsappPrefix')}
								</span>
								<input
									type="tel"
									className="flex-1 bg-white border-ink border-[2.5px] px-3 py-2 text-xs font-bold text-ink focus:outline-none focus:shadow-pop placeholder:text-zinc-400"
									placeholder={t('restockAlert.whatsappPlaceholder')}
								/>
							</div>
						</div>
						<motion.button
							type="submit"
							whileHover={reduceMotion ? undefined : { x: -1, y: -1 }}
							whileTap={reduceMotion ? undefined : { scale: 0.98 }}
							transition={feedbackTransition}
							className="w-full bg-pink hover:bg-aqua text-ink border-ink border-[3px] py-3 px-4 font-display font-black text-xs uppercase tracking-wider shadow-pop hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all cursor-pointer flex items-center justify-center gap-2 mt-2"
						>
							<span>{t('restockAlert.submit')}</span>
							<Bolt aria-hidden="true" className="h-5 w-5" />
						</motion.button>
					</motion.form>
				) : (
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, scale: 0.9 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.3, ease: BRAND_EASE }}
						className="mt-3 p-3 bg-white border-ink border-[2px] text-xs font-bold text-ink shadow-pop-sm"
					>
						{t('restockAlert.success')}
					</motion.div>
				)}

				{/* Waitlist Info */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.4 }}
					className="mt-4 pt-3 border-t-ink border-[2px] flex items-center justify-between text-[11px] font-bold text-ink"
				>
					<span className="flex items-center gap-1">
						<span className="text-orange">⚡</span> {t('restockAlert.waitlist')}
					</span>
					<span className="bg-white px-2 py-0.5 border border-ink">{t('restockAlert.eta')}</span>
				</motion.div>
			</motion.div>

			{/* Wishlist Button */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.5 }}
				className="flex items-center gap-3"
			>
				<motion.button
					type="button"
					onClick={handleWishlistToggle}
					whileHover={reduceMotion ? undefined : { x: -1, y: -1 }}
					whileTap={reduceMotion ? undefined : { scale: 0.98 }}
					transition={feedbackTransition}
					className="flex-1 bg-white hover:bg-cream text-ink border-ink border-[3px] py-3 px-4 font-display font-black text-xs uppercase tracking-wider shadow-pop hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all flex items-center justify-center gap-2"
				>
					<span
						className={` text-[18px] ${wishlistActive ? 'text-orange' : 'text-orange'}`}
						style={{ fontVariationSettings: wishlistActive ? "'FILL' 1" : "'FILL' 0" }}
					>
						{wishlistActive ? 'favorite' : 'favorite_border'}
					</span>
					<span>{t('wishlist.label')}</span>
					<span className="bg-ink text-cream px-2 py-0.5 text-[10px] ml-1">
						{t('wishlist.count', { count: wishlistCount.toLocaleString('es-AR') })}
					</span>
				</motion.button>
			</motion.div>

			{/* Trust Block */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.6 }}
				className="border-ink bg-white p-4 shadow-pop space-y-3"
			>
				<p className="font-display text-xs uppercase font-black text-ink border-b-ink border-[2px] pb-1">
					{t('trust.title')}
				</p>
				<div className="space-y-2 text-xs font-bold text-ink">
					{(t('trust.items') as unknown as string[]).map((item, index) => (
						<motion.div
							key={index}
							initial={reduceMotion ? undefined : { opacity: 0, x: -8 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.7 + index * 0.06 }}
							className="flex items-start gap-2"
						>
							{index === 0 && (
								<Package2 aria-hidden="true" className="h-5 w-5 text-aqua flex-shrink-0" />
							)}
							{index === 1 && (
								<Zap aria-hidden="true" className="h-5 w-5 text-pink flex-shrink-0" />
							)}
							{index === 2 && (
								<CreditCard aria-hidden="true" className="h-5 w-5 text-lemon flex-shrink-0" />
							)}
							<span>{item}</span>
						</motion.div>
					))}
				</div>
			</motion.div>
		</div>
	);
}
