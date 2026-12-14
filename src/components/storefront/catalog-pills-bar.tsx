/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';

import { Settings, X } from 'lucide-react';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';

const BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);
const FEEDBACK_DURATION = 0.16;

function getFeedbackTransition(reduceMotion: boolean) {
	return reduceMotion ? { duration: 0.01 } : { duration: FEEDBACK_DURATION, ease: BRAND_EASE };
}

interface BrandButton {
	id: string;
	label: string;
	count: number;
	selected?: boolean;
	onClick: () => void;
	onDeselect?: () => void;
}

export function CatalogPillsBar({
	locale,
	selectedBrands,
	onBrandChange,
	allProductsCount,
}: {
	locale: string;
	selectedBrands: string[];
	onBrandChange: (brands: string[]) => void;
	allProductsCount: number;
}) {
	const t = useTranslations('catalog.pillsBar');
	const reduceMotion = useReducedMotion() ?? false;
	const feedbackTransition = getFeedbackTransition(reduceMotion);

	const brandButtons: BrandButton[] = [
		{
			id: 'tower28',
			label: t('brandButtons.tower28', { count: 14 }),
			count: 14,
			selected: selectedBrands.includes('tower28'),
			onClick: () => onBrandChange(['tower28']),
		},
		{
			id: 'rarebeauty',
			label: t('brandButtons.rareBeauty', { count: 22 }),
			count: 22,
			onClick: () => onBrandChange(['rarebeauty']),
		},
		{
			id: 'glossier',
			label: t('brandButtons.glossier', { count: 18 }),
			count: 18,
			onClick: () => onBrandChange(['glossier']),
		},
		{
			id: 'fentybeauty',
			label: t('brandButtons.fentyBeauty', { count: 24 }),
			count: 24,
			onClick: () => onBrandChange(['fentybeauty']),
		},
		{
			id: 'limiteddrops',
			label: t('brandButtons.limitedDrops', { count: 12 }),
			count: 12,
			onClick: () => onBrandChange(['limiteddrops']),
		},
		{
			id: 'lipsgloss',
			label: t('brandButtons.lipsGloss', { count: 18 }),
			count: 18,
			onClick: () => onBrandChange(['lipsgloss']),
		},
		{
			id: 'faceblush',
			label: t('brandButtons.faceBlush', { count: 14 }),
			count: 14,
			onClick: () => onBrandChange(['faceblush']),
		},
	];

	const handleBrandClick = (id: string) => {
		const btn = brandButtons.find((b) => b.id === id);
		if (btn?.selected && btn.onDeselect) {
			btn.onDeselect();
			onBrandChange([]);
		} else if (btn?.onClick) {
			btn.onClick();
		}
	};

	return (
		<section className="w-full bg-cream border-b-ink border-[2px] py-4 px-4 lg:px-12 sticky top-20 z-40">
			<div className="max-w-7xl mx-auto flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
				<div className="flex items-center gap-2.5 min-w-max">
					<motion.button
						type="button"
						onClick={() => onBrandChange([])}
						whileHover={reduceMotion ? undefined : { scale: 1.02 }}
						whileTap={reduceMotion ? undefined : { scale: 0.98 }}
						transition={feedbackTransition}
						className="px-5 py-2 rounded-full bg-white text-ink font-label text-sm font-bold uppercase border-ink border-[2px] shadow-pop-sm hover:bg-lemon transition-all"
					>
						{t('allProducts', { count: allProductsCount })}
					</motion.button>

					{brandButtons.map((btn) =>
						btn.selected ? (
							<motion.div
								key={btn.id}
								initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.3, ease: BRAND_EASE }}
								className="inline-flex items-center rounded-full bg-pink border-ink border-[2px] shadow-pop-sm p-0.5"
							>
								<motion.button
									type="button"
									onClick={() => handleBrandClick(btn.id)}
									whileHover={reduceMotion ? undefined : { scale: 1.02 }}
									whileTap={reduceMotion ? undefined : { scale: 0.98 }}
									transition={feedbackTransition}
									className="px-4 py-1.5 font-label text-sm font-bold uppercase text-ink flex items-center gap-1.5"
								>
									{btn.label}
								</motion.button>
								<motion.button
									type="button"
									onClick={() => handleBrandClick(btn.id)}
									whileHover={reduceMotion ? undefined : { scale: 1.1, rotate: 90 }}
									whileTap={reduceMotion ? undefined : { scale: 0.9 }}
									transition={feedbackTransition}
									className="px-2.5 py-1 ml-0.5 rounded-full bg-ink text-white hover:bg-orange font-label text-xs font-bold uppercase flex items-center gap-1"
									title={t('deselect')}
								>
									<X aria-hidden="true" className="h-4 w-4" />
									<span>{t('deselect')}</span>
								</motion.button>
							</motion.div>
						) : (
							<motion.button
								key={btn.id}
								type="button"
								onClick={() => handleBrandClick(btn.id)}
								initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ ...feedbackTransition, delay: brandButtons.indexOf(btn) * 0.03 }}
								whileHover={reduceMotion ? undefined : { scale: 1.02 }}
								whileTap={reduceMotion ? undefined : { scale: 0.98 }}
								className="px-5 py-2 rounded-full bg-white text-ink font-label text-sm font-bold uppercase border-ink border-[2px] shadow-pop-sm hover:bg-lemon transition-all whitespace-nowrap"
							>
								{btn.label}
							</motion.button>
						)
					)}

					<motion.a
						href={`/${locale}/marcas`}
						initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ ...feedbackTransition, delay: 0.3 }}
						whileHover={reduceMotion ? undefined : { x: 2, y: 2 }}
						whileTap={reduceMotion ? undefined : { scale: 0.98 }}
						className="px-5 py-2 rounded-full bg-lemon text-ink font-label text-sm font-bold uppercase border-ink border-[2px] shadow-pop-sm hover:translate-x-0.5 hover:translate-y-0.5 transition-all flex items-center gap-1 font-bold whitespace-nowrap"
					>
						{t('viewAllBrands')}
					</motion.a>
				</div>

				{/* Quick Search In-Bar */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.4 }}
					className="relative min-w-[240px] hidden xl:block"
				>
					<input
						type="text"
						placeholder={t('searchPlaceholder')}
						className="w-full h-10 pl-9 pr-4 rounded-full bg-white border-ink border-[2px] font-body text-sm text-ink placeholder-zinc-500 shadow-pop-sm focus:outline-none"
					/>
					<Settings
						aria-hidden="true"
						className="absolute left-2.5 top-1/2 -translate-y-1/2 text-ink text-[18px]"
					/>
				</motion.div>
			</div>
		</section>
	);
}
