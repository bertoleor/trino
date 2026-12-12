'use client';

import { ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';

const BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);
const FEEDBACK_DURATION = 0.16;

function getFeedbackTransition(reduceMotion: boolean) {
	return reduceMotion ? { duration: 0.01 } : { duration: FEEDBACK_DURATION, ease: BRAND_EASE };
}

// eslint-disable-next-line complexity -- design-driven conditional copy/styling; extracting helpers would scatter the section. ticket: lint/design-branching
export function CatalogLoadMore({
	locale: _locale,
	shown,
	total,
}: {
	locale: string;
	shown: number;
	total: number;
}) {
	const t = useTranslations('catalog.loadMore');
	const reduceMotion = useReducedMotion() ?? false;
	const feedbackTransition = getFeedbackTransition(reduceMotion);

	return (
		<motion.div
			initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.4, ease: BRAND_EASE }}
			className="pt-8 pb-4 border-t-ink border-[2px] flex flex-col md:flex-row items-center justify-between gap-6"
		>
			{/* Big Load More CTA Button */}
			<motion.button
				type="button"
				whileHover={reduceMotion ? undefined : { x: 2, y: 2 }}
				whileTap={reduceMotion ? undefined : { scale: 0.98 }}
				transition={feedbackTransition}
				className="w-full md:w-auto px-8 py-3.5 rounded-full bg-lemon text-ink font-label text-base font-bold uppercase border-ink border-[2px] shadow-pop hover:translate-x-1 hover:translate-y-1 hover:shadow-pop-sm transition-all flex items-center justify-center gap-2"
			>
				<RefreshCw aria-hidden="true" className="h-5 w-5" />
				{t('cta', { shown, total })}
			</motion.button>

			{/* Pop Numeric Pagination */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.1 }}
				className="flex items-center gap-2"
			>
				<motion.button
					type="button"
					whileHover={reduceMotion ? undefined : { scale: 1.05 }}
					whileTap={reduceMotion ? undefined : { scale: 0.95 }}
					transition={feedbackTransition}
					className="w-10 h-10 rounded-xl bg-white border-ink border-[2px] flex items-center justify-center text-ink shadow-pop-sm hover:bg-lemon transition-all"
					title={t('prev')}
				>
					<ChevronLeft aria-hidden="true" className="h-5 w-5" />
				</motion.button>

				<motion.button
					type="button"
					whileHover={reduceMotion ? undefined : { scale: 1.05 }}
					whileTap={reduceMotion ? undefined : { scale: 0.95 }}
					transition={feedbackTransition}
					className="w-10 h-10 rounded-xl bg-ink text-cream border-ink border-[2px] flex items-center justify-center font-bold text-sm shadow-pop"
				>
					1
				</motion.button>

				<motion.button
					type="button"
					whileHover={reduceMotion ? undefined : { scale: 1.05 }}
					whileTap={reduceMotion ? undefined : { scale: 0.95 }}
					transition={feedbackTransition}
					className="w-10 h-10 rounded-xl bg-white border-ink border-[2px] flex items-center justify-center text-ink font-bold text-sm shadow-pop-sm hover:bg-lemon transition-all"
				>
					2
				</motion.button>

				<motion.button
					type="button"
					whileHover={reduceMotion ? undefined : { scale: 1.05 }}
					whileTap={reduceMotion ? undefined : { scale: 0.95 }}
					transition={feedbackTransition}
					className="w-10 h-10 rounded-xl bg-white border-ink border-[2px] flex items-center justify-center text-ink font-bold text-sm shadow-pop-sm hover:bg-lemon transition-all"
				>
					3
				</motion.button>

				<span className="px-1 text-zinc-500 font-bold">…</span>

				<motion.button
					type="button"
					whileHover={reduceMotion ? undefined : { scale: 1.05 }}
					whileTap={reduceMotion ? undefined : { scale: 0.95 }}
					transition={feedbackTransition}
					className="w-10 h-10 rounded-xl bg-white border-ink border-[2px] flex items-center justify-center text-ink font-bold text-sm shadow-pop-sm hover:bg-lemon transition-all"
				>
					6
				</motion.button>

				<motion.button
					type="button"
					whileHover={reduceMotion ? undefined : { x: 2, y: 2 }}
					whileTap={reduceMotion ? undefined : { scale: 0.95 }}
					transition={feedbackTransition}
					className="w-10 h-10 rounded-xl bg-orange text-white border-ink border-[2px] flex items-center justify-center shadow-pop-sm hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
					title={t('next')}
				>
					<ChevronRight aria-hidden="true" className="h-5 w-5" />
				</motion.button>
			</motion.div>
		</motion.div>
	);
}
