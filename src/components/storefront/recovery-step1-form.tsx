/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';
import { AlertCircle, ArrowLeft, Check, KeyRound, Mail } from 'lucide-react';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';
import { getFeedbackTransition, getSceneTransition } from '@/lib/motion-constants';

import { useTranslations } from 'next-intl';

const _BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);

// eslint-disable-next-line complexity -- design-driven conditional copy/styling; extracting helpers would scatter the section. ticket: lint/design-branching
export function RecoveryStep1Form({ locale: _locale }: { locale: string }) {
	const t = useTranslations('authScreens.recovery');
	const reduceMotion = useReducedMotion() ?? false;
	const feedbackTransition = getFeedbackTransition(reduceMotion);

	return (
		<motion.section
			initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={getSceneTransition(reduceMotion)}
			className="lg:col-span-7 bg-cream border-ink border-[3px] shadow-pop-xl p-6 sm:p-10 relative"
		>
			{/* Step Indicator */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
				animate={{ opacity: 1, y: 0 }}
				transition={getSceneTransition(reduceMotion)}
				className="flex flex-wrap items-center justify-between gap-3 mb-6"
			>
				<motion.div
					initial={reduceMotion ? undefined : { scale: 0 }}
					animate={{ scale: 1 }}
					transition={getFeedbackTransition(reduceMotion)}
					className="inline-flex items-center gap-2 bg-lemon text-ink border-ink border-[2.5px] px-3.5 py-1 shadow-pop-sm"
				>
					<KeyRound aria-hidden="true" className="h-5 w-5" />
					<span className="font-label text-xs font-bold uppercase tracking-wider">
						{t('badge')}
					</span>
				</motion.div>

				{/* Progress Bar */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
					animate={{ opacity: 1, x: 0 }}
					transition={getSceneTransition(reduceMotion)}
					className="flex items-center gap-1.5"
				>
					<motion.div
						initial={reduceMotion ? undefined : { width: 0 }}
						animate={{ width: '100%' }}
						transition={getSceneTransition(reduceMotion)}
						className="w-9 h-3 bg-tangerine border-ink border-[2px]"
					/>
					<div className="w-9 h-3 bg-cream border-ink border-[2px]" />
					<div className="w-9 h-3 bg-cream border-ink border-[2px]" />
				</motion.div>
			</motion.div>

			{/* Form Header */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
				animate={{ opacity: 1, y: 0 }}
				transition={getSceneTransition(reduceMotion)}
				className="mb-8"
			>
				<motion.h1
					initial={reduceMotion ? undefined : { opacity: 0, y: 4 }}
					animate={{ opacity: 1, y: 0 }}
					transition={getSceneTransition(reduceMotion)}
					className="font-display text-3xl sm:text-4xl font-black text-ink leading-none mb-3"
				>
					{t('title')}{' '}
					<span className="bg-pink text-ink px-2 py-0.5 border-ink border-[2px] -rotate-1">
						{t('titleAccent')}
					</span>
				</motion.h1>
				<motion.p
					initial={reduceMotion ? undefined : { opacity: 0, y: 4 }}
					animate={{ opacity: 1, y: 0 }}
					transition={getSceneTransition(reduceMotion)}
					className="font-body text-sm text-ink/80 max-w-xl leading-relaxed"
				>
					{t('intro')}
				</motion.p>
			</motion.div>

			{/* Form */}
			<motion.form
				initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
				animate={{ opacity: 1, y: 0 }}
				transition={getSceneTransition(reduceMotion)}
				className="flex flex-col gap-6"
				onSubmit={(e) => e.preventDefault()}
			>
				{/* Email Field */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
					animate={{ opacity: 1, x: 0 }}
					transition={getSceneTransition(reduceMotion)}
					className="flex flex-col gap-2"
				>
					<motion.label
						initial={reduceMotion ? undefined : { opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={getSceneTransition(reduceMotion)}
						htmlFor="email-input"
						className="font-label text-sm font-bold uppercase tracking-wider flex items-center gap-1.5 text-ink"
					>
						<Mail aria-hidden="true" className="h-5 w-5 text-tangerine" />
						<span>{t('emailLabel')}</span>
						<span className="text-tangerine">*</span>
					</motion.label>

					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={getSceneTransition(reduceMotion)}
						className="relative flex items-center"
					>
						<Mail
							aria-hidden="true"
							className="absolute left-3.5 h-5 w-5 text-ink/60 pointer-events-none"
						/>
						<motion.input
							id="email-input"
							type="email"
							placeholder={t('emailPlaceholder')}
							required
							className="w-full bg-cream text-ink font-body text-base pl-11 pr-12 py-3.5 border-ink border-[2.5px] shadow-pop-sm focus:outline-none focus:border-tangerine focus:shadow-pop transition-all placeholder:text-ink/40"
							autoComplete="email"
						/>
						<motion.button
							type="button"
							whileHover={reduceMotion ? undefined : { scale: 1.1 }}
							whileTap={reduceMotion ? undefined : { scale: 0.9 }}
							transition={feedbackTransition}
							className="absolute right-3 p-1 text-ink/70 hover:text-ink hover:bg-lemon/50 border hover:border-ink transition-all flex items-center justify-center"
							title="Limpiar campo"
						>
							<Check aria-hidden="true" className="h-4 w-4" />
						</motion.button>
					</motion.div>

					<motion.p
						initial={reduceMotion ? undefined : { opacity: 0, y: 4 }}
						animate={{ opacity: 1, y: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="font-body text-xs text-ink/70 flex items-center gap-1"
					>
						<AlertCircle aria-hidden="true" className="h-4 w-4 text-aqua" />
						<span>{t('emailHint')}</span>
					</motion.p>
				</motion.div>

				{/* SMS Option */}
				<motion.label
					initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
					animate={{ opacity: 1, x: 0 }}
					transition={getSceneTransition(reduceMotion)}
					className="group flex items-start gap-3.5 p-3.5 bg-cream border-ink border-[2px] shadow-pop-sm cursor-pointer hover:bg-lemon/30 transition-colors"
				>
					<input type="checkbox" checked className="peer sr-only" />
					<motion.div
						initial={reduceMotion ? undefined : { scale: 0 }}
						animate={{ scale: 1 }}
						transition={getFeedbackTransition(reduceMotion)}
						className="w-5 h-5 mt-0.5 border-ink border-[2px] bg-cream flex items-center justify-center peer-checked:bg-aqua transition-all"
					>
						<Check aria-hidden="true" className="h-4 w-4 text-ink font-bold peer-checked:block" />
					</motion.div>
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, x: 8 }}
						animate={{ opacity: 1, x: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="flex flex-col"
					>
						<span className="font-label text-sm uppercase text-ink">
							Enviar también código por SMS
						</span>
						<span className="font-body text-xs text-ink/80 font-mono mt-0.5">
							Al celular registrado
						</span>
					</motion.div>
				</motion.label>

				{/* Submit Button */}
				<motion.button
					type="submit"
					initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={getSceneTransition(reduceMotion)}
					whileHover={reduceMotion ? undefined : { x: -2, y: -2 }}
					whileTap={reduceMotion ? undefined : { scale: 0.98 }}
					className="w-full bg-tangerine text-cream border-ink border-[3px] py-4 px-6 font-label text-sm uppercase tracking-wider shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-pop-lg active:translate-x-0 active:translate-y-0 active:shadow-none transition-all flex items-center justify-center gap-3 cursor-pointer font-black"
				>
					<motion.span
						initial={reduceMotion ? undefined : { opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={getSceneTransition(reduceMotion)}
					>
						{t('ctaDisabled').replace('(no disponible)', '')}
					</motion.span>
					<motion.span
						initial={reduceMotion ? undefined : { scale: 0 }}
						animate={{ scale: 1 }}
						transition={getFeedbackTransition(reduceMotion)}
						className="h-6 w-6"
					>
						<Mail aria-hidden="true" className="h-6 w-6" />
					</motion.span>
				</motion.button>

				{/* Success Feedback (Hidden initially) */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
					animate={{ opacity: 0, y: 8 }}
					transition={getSceneTransition(reduceMotion)}
					className="hidden p-4 bg-aqua border-ink border-[2.5px] shadow-pop text-ink"
					id="status-box"
				>
					<motion.div
						initial={reduceMotion ? undefined : { scale: 0 }}
						animate={{ scale: 1 }}
						transition={getFeedbackTransition(reduceMotion)}
						className="flex items-center gap-2"
					>
						<Check aria-hidden="true" className="h-5 w-5 font-bold" />
						<motion.p
							initial={reduceMotion ? undefined : { opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={getSceneTransition(reduceMotion)}
							className="font-label text-sm uppercase"
						>
							¡Código enviado con éxito!
						</motion.p>
					</motion.div>
					<motion.p
						initial={reduceMotion ? undefined : { opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={getSceneTransition(reduceMotion)}
						className="font-body text-xs mt-1"
					>
						Revisá tu casilla principal y spam. Te redireccionamos al Paso 2...
					</motion.p>
				</motion.div>

				{/* Back Link */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
					animate={{ opacity: 1, y: 0 }}
					transition={getSceneTransition(reduceMotion)}
					className="pt-2 border-t-ink border-[2px]/15 flex items-center justify-between"
				>
					<motion.a
						href="#"
						initial={reduceMotion ? undefined : { opacity: 0, x: -8 }}
						animate={{ opacity: 1, x: 0 }}
						transition={getSceneTransition(reduceMotion)}
						whileHover={reduceMotion ? undefined : { x: -2 }}
						className="font-label text-sm uppercase tracking-wide text-ink hover:text-tangerine underline flex items-center gap-1.5"
					>
						<ArrowLeft aria-hidden="true" className="h-4 w-4" />
						<span>{t('backToLogin')}</span>
					</motion.a>
					<motion.span
						initial={reduceMotion ? undefined : { opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={getSceneTransition(reduceMotion)}
						className="font-label text-xs uppercase text-ink/50 hidden sm:inline"
					>
						AYUDA ID
					</motion.span>
				</motion.div>
			</motion.form>
		</motion.section>
	);
}
