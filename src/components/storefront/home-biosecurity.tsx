'use client';

import { FileText, Verified } from 'lucide-react';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';

const BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);
const FEEDBACK_DURATION = 0.16;

function getFeedbackTransition(reduceMotion: boolean) {
	return reduceMotion ? { duration: 0.01 } : { duration: FEEDBACK_DURATION, ease: BRAND_EASE };
}

export function HomeBiosecurity({ locale }: { locale: string }) {
	const t = useTranslations('home.biosecurity');
	const reduceMotion = useReducedMotion() ?? false;
	const feedbackTransition = getFeedbackTransition(reduceMotion);

	return (
		<section className="w-full px-4 py-10 bg-aqua border-b-ink border-[3px]">
			<div className="max-w-7xl mx-auto">
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.4, ease: BRAND_EASE }}
					className="bg-cream border-ink border-[3px] rounded-[20px] p-6 lg:p-8 shadow-pop-xl flex flex-col md:flex-row items-center gap-8"
				>
					<motion.div
						initial={reduceMotion ? undefined : { scale: 0 }}
						animate={reduceMotion ? undefined : { scale: 1 }}
						transition={{ duration: 0.5, ease: BRAND_EASE }}
						className="w-16 h-16 rounded-full bg-aqua border-ink border-[3px] shadow-pop flex-shrink-0 flex items-center justify-center"
					>
						<Verified aria-hidden="true" className="h-8 w-8 text-ink" />
					</motion.div>

					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.1 }}
						className="flex-1"
					>
						<span className="font-label text-xs font-bold uppercase px-2.5 py-0.5 bg-orange text-cream border-ink border-[1.5px]">
							{t('eyebrow')}
						</span>
						<motion.h3
							initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.2 }}
							className="font-title text-lg font-extrabold uppercase text-ink mt-1"
						>
							{t('title')}
						</motion.h3>
						<motion.p
							initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.3 }}
							className="font-body text-base text-ink/90 mt-1"
						>
							{t('body')}
						</motion.p>
					</motion.div>

					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.4 }}
						className="flex flex-col sm:flex-row gap-2 flex-shrink-0"
					>
						<motion.a
							href={`/${locale}/protocolo`}
							whileHover={reduceMotion ? undefined : { x: 2, y: 2 }}
							whileTap={reduceMotion ? undefined : { scale: 0.98 }}
							transition={feedbackTransition}
							className="px-4 py-2.5 bg-ink text-cream font-label text-sm font-bold uppercase rounded-full border-ink border-[2px] shadow-pop hover:bg-lemon hover:text-ink transition-colors text-center"
						>
							{t('cta')}
							<FileText aria-hidden="true" className="h-4 w-4 ml-2" />
						</motion.a>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
}
