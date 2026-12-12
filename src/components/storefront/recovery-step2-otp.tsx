/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';
import { ArrowLeft, KeyRound, Mail, Shield } from 'lucide-react';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';
import { getFeedbackTransition, getSceneTransition } from '@/lib/motion-constants';

import { useTranslations } from 'next-intl';

const _BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);

// eslint-disable-next-line complexity -- design-driven conditional copy/styling; extracting helpers would scatter the section. ticket: lint/design-branching
export function RecoveryStep2OTP({ locale: _locale }: { locale: string }) {
	const t = useTranslations('authScreens.otp');
	const reduceMotion = useReducedMotion() ?? false;
	const feedbackTransition = getFeedbackTransition(reduceMotion);

	return (
		<motion.section
			initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={getSceneTransition(reduceMotion)}
			className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between bg-cream"
		>
			{/* Step Badge */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
				animate={{ opacity: 1, y: 0 }}
				transition={getSceneTransition(reduceMotion)}
				className="flex items-center gap-2 mb-5"
			>
				<motion.div
					initial={reduceMotion ? undefined : { scale: 0 }}
					animate={{ scale: 1 }}
					transition={getFeedbackTransition(reduceMotion)}
					className="bg-aqua text-ink text-xs font-black px-3.5 py-1.5 border-ink border-[2.5px] shadow-pop-sm flex items-center gap-2"
				>
					<KeyRound aria-hidden="true" className="h-4 w-4" />
					<span className="font-label text-xs font-bold uppercase tracking-wider">
						{t('badge')}
					</span>
				</motion.div>
				<motion.div
					initial={reduceMotion ? undefined : { scale: 0 }}
					animate={{ scale: 1 }}
					transition={getFeedbackTransition(reduceMotion)}
					className="flex h-2.5 w-2.5 rounded-full bg-tangerine animate-pulse border-ink border-[1.5px]"
				/>
			</motion.div>

			{/* Title & Description */}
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
					className="font-display text-3xl md:text-4xl font-black text-ink leading-none mb-3"
				>
					{t('title')}
				</motion.h1>
				<motion.p
					initial={reduceMotion ? undefined : { opacity: 0, y: 4 }}
					animate={{ opacity: 1, y: 0 }}
					transition={getSceneTransition(reduceMotion)}
					className="font-body text-sm md:text-base text-ink/80 font-medium leading-relaxed mb-3"
				>
					Te mandamos un código temporal de seguridad a{' '}
					<span className="font-bold text-ink underline decoration-tangerine decoration-2">
						sofi.martinez@gmail.com
					</span>{' '}
					y por SMS al celular terminado en <span className="font-bold text-ink">8821</span>.
				</motion.p>
				{/* Change contact button */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, y: 4 }}
					animate={{ opacity: 1, y: 0 }}
					transition={getSceneTransition(reduceMotion)}
					className="mb-8"
				>
					<motion.button
						type="button"
						whileHover={reduceMotion ? undefined : { x: 2 }}
						whileTap={reduceMotion ? undefined : { scale: 0.98 }}
						transition={feedbackTransition}
						className="inline-flex items-center gap-1.5 text-xs md:text-sm font-bold text-pink hover:text-ink transition-colors underline decoration-2 underline-offset-4"
					>
						<Mail aria-hidden="true" className="h-4 w-4" />
						<span>¿No es tu dato? Cambiar correo o celular</span>
					</motion.button>
				</motion.div>
			</motion.div>

			{/* OTP Grid */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
				animate={{ opacity: 1, y: 0 }}
				transition={getSceneTransition(reduceMotion)}
				className="mb-6"
			>
				<motion.label
					initial={reduceMotion ? undefined : { opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={getSceneTransition(reduceMotion)}
					className="block font-label text-xs font-black uppercase tracking-wider text-ink mb-3"
				>
					{t('codeLabel')}
				</motion.label>
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={getSceneTransition(reduceMotion)}
					className="flex items-center justify-between max-w-md gap-2 sm:gap-3"
				>
					{[1, 2, 3, 4, 5, 6].map((i) => (
						<motion.div
							key={i}
							initial={reduceMotion ? undefined : { scale: 0 }}
							animate={{ scale: 1 }}
							transition={{ ...getSceneTransition(reduceMotion), delay: i * 0.05 }}
							className="w-14 h-16 sm:w-16 sm:h-20 bg-cream border-ink border-[3px] shadow-pop flex items-center justify-center font-black text-2xl sm:text-3xl text-ink"
						>
							{['4', '8', '2', '', '', ''][i - 1]}
							{i === 4 && (
								<motion.div
									initial={reduceMotion ? undefined : { scale: 0 }}
									animate={{ scale: 1 }}
									transition={getFeedbackTransition(reduceMotion)}
									className="w-1 h-8 sm:h-10 bg-ink animate-pulse"
								/>
							)}
						</motion.div>
					))}
				</motion.div>
				<motion.p
					initial={reduceMotion ? undefined : { opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={getSceneTransition(reduceMotion)}
					className="font-body text-xs text-ink/70 mt-3 font-semibold"
				>
					Podés pegar directamente los 6 dígitos desde tu portapapeles.
				</motion.p>
			</motion.div>

			{/* Timer Card */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
				animate={{ opacity: 1, y: 0 }}
				transition={getSceneTransition(reduceMotion)}
				className="bg-cream border-ink border-[2.5px] p-4 shadow-pop mb-8"
			>
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={getSceneTransition(reduceMotion)}
					className="flex items-center justify-between mb-2"
				>
					<motion.span
						initial={reduceMotion ? undefined : { opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={getSceneTransition(reduceMotion)}
						className="font-label text-xs font-black uppercase tracking-wider text-ink flex items-center gap-1.5"
					>
						<Shield aria-hidden="true" className="h-4 w-4 text-tangerine" />
						<span>Validez restante del código:</span>
					</motion.span>
					<motion.span
						initial={reduceMotion ? undefined : { scale: 0 }}
						animate={{ scale: 1 }}
						transition={getFeedbackTransition(reduceMotion)}
						className="font-label text-sm font-black text-tangerine bg-cream px-2 py-0.5 border-ink border-[1.5px]"
						id="timer-text"
					>
						00:45s
					</motion.span>
				</motion.div>
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={getSceneTransition(reduceMotion)}
					className="w-full h-3 bg-cream border-ink border-[2px] overflow-hidden"
				>
					<motion.div
						initial={reduceMotion ? undefined : { width: 0 }}
						animate={{ width: '75%' }}
						transition={{ duration: 45, ease: 'linear' }}
						className="h-full bg-tangerine"
						id="timer-bar"
					/>
				</motion.div>
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={getSceneTransition(reduceMotion)}
					className="mt-3 flex items-center justify-between"
				>
					<motion.span
						initial={reduceMotion ? undefined : { opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={getSceneTransition(reduceMotion)}
						className="font-body text-[11px] text-ink/70 font-bold"
					>
						¿No te llegó nada?
					</motion.span>
					<motion.button
						type="button"
						initial={reduceMotion ? undefined : { opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={getSceneTransition(reduceMotion)}
						whileHover={reduceMotion ? undefined : { x: 2 }}
						className="font-label text-xs font-black uppercase text-ink underline decoration-2 hover:text-pink"
						id="resend-btn"
					>
						{t('resendDisabled').replace('(no disponible)', '')}
					</motion.button>
				</motion.div>
			</motion.div>

			{/* Numeric Keypad */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={getSceneTransition(reduceMotion)}
				className="mb-8"
			>
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={getSceneTransition(reduceMotion)}
					className="flex items-center justify-between mb-2"
				>
					<motion.span
						initial={reduceMotion ? undefined : { opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={getSceneTransition(reduceMotion)}
						className="font-label text-[11px] font-black uppercase tracking-wider text-ink/80"
					>
						SELECTOR RÁPIDO NUMÉRICO
					</motion.span>
					<motion.button
						type="button"
						whileHover={reduceMotion ? undefined : { x: 2 }}
						transition={feedbackTransition}
						className="font-body text-[11px] font-bold text-pink hover:underline"
					>
						Borrar todo
					</motion.button>
				</motion.div>
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={getSceneTransition(reduceMotion)}
					className="grid grid-cols-5 gap-2 max-w-sm"
				>
					{[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
						<motion.button
							key={num}
							type="button"
							initial={reduceMotion ? undefined : { scale: 0 }}
							animate={{ scale: 1 }}
							transition={{ ...getSceneTransition(reduceMotion), delay: num * 0.02 }}
							whileHover={reduceMotion ? undefined : { scale: 1.05, y: -1 }}
							whileTap={reduceMotion ? undefined : { scale: 0.95 }}
							className="h-10 bg-cream hover:bg-lemon active:translate-y-0.5 font-label text-sm font-black border-ink border-[2px] shadow-pop-sm transition-transform"
						>
							{num}
						</motion.button>
					))}
				</motion.div>
			</motion.div>

			{/* Action Buttons */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={getSceneTransition(reduceMotion)}
				className="space-y-4 pt-4 border-t-ink border-[2px]"
			>
				<motion.button
					type="button"
					whileHover={reduceMotion ? undefined : { x: -2, y: -2 }}
					whileTap={reduceMotion ? undefined : { scale: 0.98 }}
					transition={feedbackTransition}
					className="w-full py-4 px-6 bg-tangerine text-cream border-ink border-[3px] font-label text-base sm:text-lg tracking-wide uppercase shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-pop-lg active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-3 font-black"
				>
					<span>VALIDAR CÓDIGO Y CONTINUAR</span>
					<motion.span
						initial={reduceMotion ? undefined : { scale: 0 }}
						animate={{ scale: 1 }}
						transition={getFeedbackTransition(reduceMotion)}
						className="text-xl"
					>
						→
					</motion.span>
				</motion.button>

				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={getSceneTransition(reduceMotion)}
					className="flex flex-col sm:flex-row items-center justify-between gap-3 font-label text-xs font-bold pt-2"
				>
					<motion.button
						type="button"
						whileHover={reduceMotion ? undefined : { x: -2 }}
						transition={feedbackTransition}
						className="inline-flex items-center gap-1.5 text-ink/80 hover:text-ink hover:underline"
					>
						<ArrowLeft aria-hidden="true" className="h-4 w-4" />
						<span>{t('back')}</span>
					</motion.button>
					<motion.button
						type="button"
						whileHover={reduceMotion ? undefined : { x: 2 }}
						transition={feedbackTransition}
						className="text-ink underline decoration-pink decoration-2 hover:text-pink"
					>
						{t('ctaDisabled').replace('(no disponible)', '')}
					</motion.button>
				</motion.div>
			</motion.div>
		</motion.section>
	);
}
