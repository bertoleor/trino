/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';

import { BookOpen, Truck, Video } from 'lucide-react';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';

const BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);
const FEEDBACK_DURATION = 0.16;

function getFeedbackTransition(reduceMotion: boolean) {
	return reduceMotion ? { duration: 0.01 } : { duration: FEEDBACK_DURATION, ease: BRAND_EASE };
}

type BannerType = 'arTryon' | 'brandBundle';

interface Props {
	locale: string;
	type: BannerType;
	gridCols: number;
}

// eslint-disable-next-line complexity -- design-driven conditional copy/styling; extracting helpers would scatter the section. ticket: lint/design-branching
export function CatalogEditorialBanner({ locale: _locale, type, gridCols }: Props) {
	const t = useTranslations('catalog.editorialBanners');
	const reduceMotion = useReducedMotion() ?? false;
	const feedbackTransition = getFeedbackTransition(reduceMotion);

	const tAny = t as unknown as {
		arTryon: Record<string, string>;
		brandBundle: Record<string, string>;
	};

	const colSpan = gridCols === 4 ? 'xl:col-span-4' : 'xl:col-span-3';
	const mdColSpan = gridCols === 4 ? 'md:col-span-2' : 'md:col-span-2';

	if (type === 'arTryon') {
		return (
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: BRAND_EASE }}
				className={`${colSpan} ${mdColSpan} col-span-1 bg-lemon rounded-[2rem] border-ink border-[3px] p-6 lg:p-8 shadow-pop-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden`}
			>
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.1 }}
					className="absolute -right-8 -bottom-8 w-40 h-40 bg-orange rounded-full border-ink border-[3px] opacity-60"
					aria-hidden="true"
				/>
				<div className="relative z-10 max-w-xl">
					<motion.span
						initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.2 }}
						className="px-3 py-1 rounded-full bg-white border-ink border font-label text-xs font-bold uppercase inline-block mb-3 shadow-pop-sm"
					>
						{tAny.arTryon.badge}
					</motion.span>
					<motion.h2
						initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.3 }}
						className="font-display text-2xl md:text-3xl font-bold text-ink leading-tight"
					>
						{tAny.arTryon.title}
					</motion.h2>
					<motion.p
						initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.4 }}
						className="font-body text-base text-zinc-600 mt-2"
					>
						{tAny.arTryon.body}
					</motion.p>
				</div>
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.5 }}
					className="relative z-10 flex flex-col sm:flex-row gap-3 w-full md:w-auto"
				>
					<motion.button
						type="button"
						whileHover={reduceMotion ? undefined : { x: 2, y: 2 }}
						whileTap={reduceMotion ? undefined : { scale: 0.98 }}
						transition={feedbackTransition}
						className="px-6 py-3.5 rounded-full bg-ink text-cream font-label text-sm font-bold uppercase border-ink border-[2px] shadow-pop hover:translate-x-1 hover:translate-y-1 transition-all flex items-center justify-center gap-2"
					>
						<Video aria-hidden="true" className="h-5 w-5" />
						{tAny.arTryon.ctaPrimary}
					</motion.button>
					<motion.button
						type="button"
						whileHover={reduceMotion ? undefined : { scale: 1.02 }}
						whileTap={reduceMotion ? undefined : { scale: 0.98 }}
						transition={feedbackTransition}
						className="px-6 py-3.5 rounded-full bg-white text-ink font-label text-sm font-bold uppercase border-ink border-[2px] shadow-pop-sm hover:bg-cream transition-all flex items-center justify-center"
					>
						<BookOpen aria-hidden="true" className="h-5 w-5 mr-2" />
						{tAny.arTryon.ctaSecondary}
					</motion.button>
				</motion.div>
			</motion.div>
		);
	}

	return (
		<motion.div
			initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.4, ease: BRAND_EASE }}
			className={`${colSpan} ${mdColSpan} col-span-1 bg-pink rounded-[2rem] border-ink border-[3px] p-6 lg:p-8 shadow-pop-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden`}
		>
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
				animate={{ opacity: 1, x: 0 }}
				transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.1 }}
				className="flex items-center gap-6 relative z-10"
			>
				<motion.div
					whileHover={reduceMotion ? undefined : { scale: 1.05 }}
					transition={feedbackTransition}
					className="w-16 h-16 rounded-[2rem] bg-white border-ink border-[2px] flex items-center justify-center shadow-pop-sm shrink-0"
				>
					<Truck aria-hidden="true" className="h-10 w-10 text-orange" />
				</motion.div>
				<div>
					<motion.span
						initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.2 }}
						className="px-3 py-0.5 rounded-full bg-cream border-ink border font-label text-xs font-bold uppercase inline-block mb-1"
					>
						{tAny.brandBundle.badge}
					</motion.span>
					<motion.h3
						initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.3 }}
						className="font-title text-lg font-bold text-ink"
					>
						{tAny.brandBundle.title}
					</motion.h3>
					<motion.p
						initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.4 }}
						className="font-body text-base text-zinc-600 mt-1"
					>
						{tAny.brandBundle.body}
					</motion.p>
				</div>
			</motion.div>

			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
				animate={{ opacity: 1, x: 0 }}
				transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.5 }}
				className="relative z-10 shrink-0"
			>
				<motion.button
					type="button"
					whileHover={reduceMotion ? undefined : { x: 2, y: 2 }}
					whileTap={reduceMotion ? undefined : { scale: 0.98 }}
					transition={feedbackTransition}
					className="px-8 py-4 rounded-full bg-ink text-cream font-label text-sm font-bold uppercase border-ink border-[2px] shadow-pop hover:translate-x-1 hover:translate-y-1 transition-all"
				>
					{tAny.brandBundle.cta}
				</motion.button>
			</motion.div>
		</motion.div>
	);
}
