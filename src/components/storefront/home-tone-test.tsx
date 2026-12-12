/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';

import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';

const BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);
const FEEDBACK_DURATION = 0.16;

function getFeedbackTransition(reduceMotion: boolean) {
	return reduceMotion ? { duration: 0.01 } : { duration: FEEDBACK_DURATION, ease: BRAND_EASE };
}

// eslint-disable-next-line complexity -- design-driven conditional copy/styling; extracting helpers would scatter the section. ticket: lint/design-branching
export function HomeToneTest({ locale }: { locale: string }) {
	const t = useTranslations('home.toneTest');
	const reduceMotion = useReducedMotion() ?? false;
	const feedbackTransition = getFeedbackTransition(reduceMotion);

	return (
		<section
			id="test-de-tono"
			className="w-full px-4 py-16 bg-cobalt border-b-ink border-[3px] text-cream"
		>
			<div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
				{/* Left Column */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.4, ease: BRAND_EASE }}
					className="lg:col-span-7 flex flex-col items-start gap-5"
				>
					<motion.span
						initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.3, ease: BRAND_EASE }}
						className="font-label text-xs font-bold uppercase px-3 py-1 bg-lemon text-ink border-ink border-[2px] shadow-pop-sm"
					>
						{t('eyebrow')}
					</motion.span>

					<motion.h2
						initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.1 }}
						className="font-display text-4xl md:text-5xl lg:text-6xl leading-[0.95] font-bold uppercase tracking-tight text-cream"
					>
						{t('titleLead')}
						<br />
						<span className="text-lemon">{t('titleAccent')}</span>
					</motion.h2>

					<motion.p
						initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.2 }}
						className="font-body text-lg text-cream/90 max-w-xl font-medium"
					>
						{t('body')}
					</motion.p>

					{/* Steps */}
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.3 }}
						className="grid grid-cols-3 gap-3 w-full max-w-xl pt-2"
					>
						{(t('steps') as unknown as { color: string; number: string; label: string }[]).map(
							(step, index) => (
								<motion.div
									key={index}
									initial={reduceMotion ? undefined : { opacity: 0, scale: 0.9 }}
									animate={{ opacity: 1, scale: 1 }}
									transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.4 + index * 0.06 }}
									className="bg-cream text-ink p-3 rounded-[12px] border-ink border-[2px] shadow-pop"
								>
									<span className={`font-black text-lg block ${step.color}`}>{step.number}</span>
									<span className="text-xs font-bold leading-tight block">{step.label}</span>
								</motion.div>
							)
						)}
					</motion.div>

					{/* CTA */}
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.5 }}
						className="pt-5"
					>
						<motion.a
							href={`/${locale}/test-de-tono`}
							whileHover={reduceMotion ? undefined : { x: 2, y: 2 }}
							whileTap={reduceMotion ? undefined : { scale: 0.98 }}
							transition={feedbackTransition}
							className="px-8 py-4 bg-lemon text-ink font-label text-lg font-bold uppercase rounded-full border-ink border-[3px] shadow-pop hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-pop-lg active:translate-x-0 active:translate-y-0 transition-all flex items-center gap-2 font-black"
						>
							{t('cta')}
							<ArrowRight aria-hidden="true" className="h-5 w-5" />
						</motion.a>
					</motion.div>
				</motion.div>

				{/* Right Column: Demo Card */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.2 }}
					className="lg:col-span-5"
				>
					<div className="bg-cream text-ink border-ink border-[4px] rounded-[24px] shadow-pop-xl p-6 lg:p-8 flex flex-col gap-5">
						{/* Progress */}
						<div className="flex items-center justify-between pb-2 border-b-ink border-[2px]">
							<div className="flex items-center gap-2">
								<span
									className="w-3 h-3 rounded-full bg-orange border-ink border"
									aria-hidden="true"
								/>
								<span
									className="w-3 h-3 rounded-full bg-lemon border-ink border"
									aria-hidden="true"
								/>
								<span
									className="w-3 h-3 rounded-full bg-aqua border-ink border"
									aria-hidden="true"
								/>
							</div>
							<span className="font-label text-[10px] uppercase font-bold text-ink/60">
								{t('demoCard.progress')}
							</span>
						</div>

						{/* Question */}
						<div>
							<motion.h4
								initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.3, ease: BRAND_EASE }}
								className="font-title text-lg font-extrabold uppercase"
							>
								{t('demoCard.question')}
							</motion.h4>
							<motion.p
								initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.1 }}
								className="font-body text-sm text-ink/70 mt-1"
							>
								{t('demoCard.hint')}
							</motion.p>
						</div>

						{/* Options */}
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.2 }}
							className="flex flex-col gap-2.5"
						>
							{(t('demoCard.options') as unknown as string[]).map((option, index) => (
								<motion.label
									key={index}
									initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ ...feedbackTransition, delay: 0.3 + index * 0.06 }}
									whileHover={reduceMotion ? undefined : { backgroundColor: 'var(--lemon)' }}
									className="flex items-center gap-3 p-3 bg-cream border-ink border-[2px] rounded-[10px] cursor-pointer"
								>
									<input
										type="radio"
										name="sun_reaction"
										className="accent-ink w-4 h-4"
										defaultChecked={index === 0}
									/>
									<span className="font-body text-sm font-bold text-ink">{option}</span>
								</motion.label>
							))}
						</motion.div>

						{/* Footer */}
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.5 }}
							className="pt-2 flex items-center justify-between text-xs font-bold text-ink/60"
						>
							<span>{t('demoCard.footer.time')}</span>
							<span className="text-orange uppercase font-extrabold">
								{t('demoCard.footer.accuracy')}
							</span>
						</motion.div>
					</div>
				</motion.div>
			</div>
		</section>
	);
}
