'use client';
import { ChevronDown, Grid, Layout } from 'lucide-react';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

const BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);
const FEEDBACK_DURATION = 0.16;

function getFeedbackTransition(reduceMotion: boolean) {
	return reduceMotion ? { duration: 0.01 } : { duration: FEEDBACK_DURATION, ease: BRAND_EASE };
}

// eslint-disable-next-line complexity -- design-driven conditional copy/styling; extracting helpers would scatter the section. ticket: lint/design-branching
export function CatalogControls({
	locale: _locale,
	gridCols,
	onGridChange,
	resultCount,
	totalCount,
	activeBrand,
}: {
	locale: string;
	gridCols: number;
	onGridChange: (_cols: number) => void;
	resultCount: number;
	totalCount: number;
	activeBrand: string;
}) {
	const t = useTranslations('catalog.controls');
	const reduceMotion = useReducedMotion() ?? false;
	const [sortOpen, setSortOpen] = useState(false);
	const feedbackTransition = getFeedbackTransition(reduceMotion);

	return (
		<section className="w-full bg-cream border-b-ink border-[2px] py-3.5 px-4 lg:px-12">
			<div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
				{/* Active Results Counter */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.3, ease: BRAND_EASE }}
					className="flex items-center gap-3"
				>
					<span className="font-display text-lg font-bold text-ink">{resultCount}</span>
					<span className="font-body text-base text-zinc-600">
						{t('results', { count: resultCount, brand: activeBrand, total: totalCount })}
					</span>
					<span
						className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-ink"
						aria-hidden="true"
					/>
					<span className="hidden sm:inline-flex items-center gap-1 font-label text-sm text-orange font-bold">
						<span className=" text-sm" aria-hidden="true">
							bolt
						</span>
						{t('fastShipping')}
					</span>
				</motion.div>

				{/* Controls: Sorting and Grid View Toggle */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.1 }}
					className="flex items-center gap-3"
				>
					{/* Sort Dropdown */}
					<motion.div
						whileHover={reduceMotion ? undefined : { scale: 1.01 }}
						transition={feedbackTransition}
						className="relative"
					>
						<select
							className="appearance-none h-10 pl-4 pr-10 rounded-full bg-white border-ink border-[2px] font-label text-sm font-bold uppercase tracking-wider text-ink shadow-pop-sm cursor-pointer focus:outline-none hover:bg-cream transition-all"
							onClick={() => setSortOpen(!sortOpen)}
						>
							{(t('sortOptions') as unknown as string[]).map((opt, i) => (
								<option key={i}>{opt}</option>
							))}
						</select>
						<ChevronDown
							aria-hidden="true"
							className={`absolute right-3 top-1/2 -translate-y-1/2 text-ink pointer-events-none text-[20px] ${sortOpen ? 'rotate-180' : ''}`}
							style={{ fontVariationSettings: "'FILL' 1" }}
						/>
					</motion.div>

					{/* Grid Layout Toggle Buttons */}
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.2 }}
						className="flex items-center bg-white rounded-full border-ink border-[2px] p-0.5 shadow-pop-sm"
					>
						<motion.button
							type="button"
							onClick={() => onGridChange(3)}
							whileHover={reduceMotion ? undefined : { scale: 1.05 }}
							whileTap={reduceMotion ? undefined : { scale: 0.95 }}
							transition={feedbackTransition}
							className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
								gridCols === 3 ? 'bg-lemon text-ink border-ink border' : 'text-ink hover:bg-cream'
							}`}
							title={t('grid3')}
						>
							<Grid aria-hidden="true" className="h-5 w-5" />
						</motion.button>
						<motion.button
							type="button"
							onClick={() => onGridChange(4)}
							whileHover={reduceMotion ? undefined : { scale: 1.05 }}
							whileTap={reduceMotion ? undefined : { scale: 0.95 }}
							transition={feedbackTransition}
							className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
								gridCols === 4 ? 'bg-lemon text-ink border-ink border' : 'text-ink hover:bg-cream'
							}`}
							title={t('grid4')}
						>
							<Layout aria-hidden="true" className="h-5 w-5" />
						</motion.button>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
}
