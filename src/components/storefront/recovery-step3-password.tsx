/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';
import { ArrowRight, Check, Eye, Key, Lock } from 'lucide-react';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';
import { getFeedbackTransition, getSceneTransition } from '@/lib/motion-constants';

import { useTranslations } from 'next-intl';

const _BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);

// eslint-disable-next-line complexity -- design-driven conditional copy/styling; extracting helpers would scatter the section. ticket: lint/design-branching
export function RecoveryStep3Password({ locale: _locale }: { locale: string }) {
	const t = useTranslations('authScreens.password');
	const reduceMotion = useReducedMotion() ?? false;
	const feedbackTransition = getFeedbackTransition(reduceMotion);

	return (
		<motion.section
			initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={getSceneTransition(reduceMotion)}
			className="lg:col-span-7 flex flex-col gap-6"
		>
			{/* Main Form Card */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
				animate={{ opacity: 1, x: 0 }}
				transition={getSceneTransition(reduceMotion)}
				className="bg-cream border-ink border-[3px] shadow-pop-xl p-6 sm:p-8 flex flex-col gap-6 relative"
			>
				{/* Step Badge & ID */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
					animate={{ opacity: 1, y: 0 }}
					transition={getSceneTransition(reduceMotion)}
					className="flex flex-wrap items-center justify-between gap-2 pb-1"
				>
					<motion.div
						initial={reduceMotion ? undefined : { scale: 0 }}
						animate={{ scale: 1 }}
						transition={getFeedbackTransition(reduceMotion)}
						className="inline-flex items-center gap-2 px-3 py-1 font-label text-xs uppercase font-black bg-lemon text-ink border-ink border-[2px] shadow-pop-sm"
					>
						<Key aria-hidden="true" className="h-4 w-4" />
						<span>{t('badge')}</span>
					</motion.div>
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, x: 8 }}
						animate={{ opacity: 1, x: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="font-label text-xs uppercase tracking-wider font-extrabold text-ink/80 bg-cream px-2.5 py-1 border-ink border-[2px]"
					>
						ID: #TR-88219-OK
					</motion.div>
				</motion.div>

				{/* Title & Subtitle */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
					animate={{ opacity: 1, y: 0 }}
					transition={getSceneTransition(reduceMotion)}
					className="flex flex-col gap-2"
				>
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
						animate={{ opacity: 1, x: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="flex items-center gap-3 flex-wrap"
					>
						<motion.h1
							initial={reduceMotion ? undefined : { opacity: 0, y: 4 }}
							animate={{ opacity: 1, y: 0 }}
							transition={getSceneTransition(reduceMotion)}
							className="font-display text-3xl sm:text-4xl lg:text-[42px] font-black text-ink leading-tight tracking-tight"
						>
							{t('title')}
						</motion.h1>
						<motion.span
							initial={reduceMotion ? undefined : { rotate: -6, scale: 0 }}
							animate={{ rotate: -6, scale: 1 }}
							transition={getFeedbackTransition(reduceMotion)}
							className="bg-pink text-cream font-label text-xs uppercase font-black px-2.5 py-1 border-ink border-[2px] -rotate-1 shadow-pop-sm"
						>
							{t('titleAccent')}
						</motion.span>
					</motion.div>
					<motion.p
						initial={reduceMotion ? undefined : { opacity: 0, y: 4 }}
						animate={{ opacity: 1, y: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="font-body text-sm sm:text-base text-ink/90 font-medium max-w-xl leading-relaxed"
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
					{/* New Password Field */}
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
						animate={{ opacity: 1, x: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="flex flex-col gap-2"
					>
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={getSceneTransition(reduceMotion)}
							className="flex items-center justify-between flex-wrap gap-1"
						>
							<motion.label
								initial={reduceMotion ? undefined : { opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={getSceneTransition(reduceMotion)}
								htmlFor="new-pass"
								className="font-label text-xs sm:text-sm tracking-wider uppercase font-black text-ink flex items-center gap-1.5"
							>
								<Key aria-hidden="true" className="h-5 w-5 text-tangerine" />
								<span>{t('newLabel')}</span>
							</motion.label>
							<motion.span
								initial={reduceMotion ? undefined : { opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={getSceneTransition(reduceMotion)}
								className="text-xs font-black uppercase tracking-wide text-ink/70 bg-cream px-2 py-0.5 border-ink border-[2px]"
								id="strength-text"
							>
								{t('strengthIdle')}
							</motion.span>
						</motion.div>

						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={getSceneTransition(reduceMotion)}
							className="relative flex items-center"
						>
							<motion.input
								id="new-pass"
								type="password"
								placeholder={t('placeholder')}
								required
								className="w-full bg-cream text-ink font-body text-base sm:text-lg px-4 py-3.5 pr-20 border-ink border-[3px] shadow-pop-sm focus:bg-lemon/30 focus:border-tangerine focus:shadow-pop transition-all font-bold"
								onInput={(e) => evaluatePasswordStrength((e.target as HTMLInputElement).value)}
							/>
							<motion.button
								type="button"
								whileHover={reduceMotion ? undefined : { scale: 1.1 }}
								whileTap={reduceMotion ? undefined : { scale: 0.9 }}
								transition={feedbackTransition}
								className="absolute right-3 px-3 py-1.5 bg-lemon text-ink font-label text-xs uppercase font-black flex items-center gap-1 border-ink border-[2px] hover:bg-lemon/80 transition-transform active:scale-95"
								title="Ver u ocultar clave"
							>
								<Eye aria-hidden="true" className="h-4 w-4" />
							</motion.button>
						</motion.div>

						{/* Strength Meter */}
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
							animate={{ opacity: 1, y: 0 }}
							transition={getSceneTransition(reduceMotion)}
							className="flex flex-col gap-1.5 mt-2 bg-cream p-3 border-ink border-[2px] shadow-pop-sm"
						>
							<motion.div
								initial={reduceMotion ? undefined : { opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={getSceneTransition(reduceMotion)}
								className="grid grid-cols-4 gap-2 h-3.5 w-full"
							>
								<motion.div
									initial={reduceMotion ? undefined : { scaleX: 0 }}
									animate={{ scaleX: 0 }}
									transition={getSceneTransition(reduceMotion)}
									className="h-full bg-cream border-ink border-[2px] transition-all duration-200"
									id="bar-1"
								/>
								<motion.div
									initial={reduceMotion ? undefined : { scaleX: 0 }}
									animate={{ scaleX: 0 }}
									transition={getSceneTransition(reduceMotion)}
									className="h-full bg-cream border-ink border-[2px] transition-all duration-200"
									id="bar-2"
								/>
								<motion.div
									initial={reduceMotion ? undefined : { scaleX: 0 }}
									animate={{ scaleX: 0 }}
									transition={getSceneTransition(reduceMotion)}
									className="h-full bg-cream border-ink border-[2px] transition-all duration-200"
									id="bar-3"
								/>
								<motion.div
									initial={reduceMotion ? undefined : { scaleX: 0 }}
									animate={{ scaleX: 0 }}
									transition={getSceneTransition(reduceMotion)}
									className="h-full bg-cream border-ink border-[2px] transition-all duration-200"
									id="bar-4"
								/>
							</motion.div>
							<motion.div
								initial={reduceMotion ? undefined : { opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={getSceneTransition(reduceMotion)}
								className="grid grid-cols-4 text-center font-label text-[11px] font-black uppercase text-ink pt-0.5"
							>
								<span className="text-tangerine">1. Débil</span>
								<span className="text-amber-600">2. Regular</span>
								<span className="text-emerald-700">3. Buena</span>
								<span className="text-cobalt">4. Muy segura ★</span>
							</motion.div>
						</motion.div>
					</motion.div>

					{/* Requirements Card */}
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="bg-pink/10 border-ink border-[2.5px] p-4 sm:p-5 flex flex-col gap-3 shadow-pop"
					>
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={getSceneTransition(reduceMotion)}
							className="flex items-center justify-between"
						>
							<motion.span
								initial={reduceMotion ? undefined : { opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={getSceneTransition(reduceMotion)}
								className="font-label text-xs uppercase tracking-wider font-black text-ink flex items-center gap-1.5"
							>
								<Check aria-hidden="true" className="h-4 w-4 text-pink" />
								<span>{t('requirementsTitle')}</span>
							</motion.span>
							<motion.span
								initial={reduceMotion ? undefined : { scale: 0 }}
								animate={{ scale: 1 }}
								transition={getFeedbackTransition(reduceMotion)}
								className="text-[11px] font-black uppercase text-pink bg-cream px-2 py-0.5 border-ink border-[2px]"
							>
								SEGURIDAD POP
							</motion.span>
						</motion.div>
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={getSceneTransition(reduceMotion)}
							className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
						>
							<motion.div
								initial={reduceMotion ? undefined : { scale: 0 }}
								animate={{ scale: 1 }}
								transition={{ ...getSceneTransition(reduceMotion), delay: 0.1 }}
								className="flex items-center gap-2 font-body text-xs font-bold text-ink/80 bg-cream p-2.5 border-ink border-[2px] transition-all"
								id="rule-length"
							>
								<motion.span
									initial={reduceMotion ? undefined : { opacity: 0, scale: 0 }}
									animate={{ opacity: 1, scale: 1 }}
									transition={getFeedbackTransition(reduceMotion)}
									className=" h-4 w-4 text-ink/40"
								>
									radio_button_unchecked
								</motion.span>
								<motion.span
									initial={reduceMotion ? undefined : { opacity: 0 }}
									animate={{ opacity: 1 }}
									transition={getSceneTransition(reduceMotion)}
								>
									{t('requirementOne')}
								</motion.span>
							</motion.div>
							<motion.div
								initial={reduceMotion ? undefined : { scale: 0 }}
								animate={{ scale: 1 }}
								transition={{ ...getSceneTransition(reduceMotion), delay: 0.15 }}
								className="flex items-center gap-2 font-body text-xs font-bold text-ink/80 bg-cream p-2.5 border-ink border-[2px] transition-all"
								id="rule-cases"
							>
								<motion.span
									initial={reduceMotion ? undefined : { opacity: 0, scale: 0 }}
									animate={{ opacity: 1, scale: 1 }}
									transition={getFeedbackTransition(reduceMotion)}
									className=" h-4 w-4 text-ink/40"
								>
									radio_button_unchecked
								</motion.span>
								<motion.span
									initial={reduceMotion ? undefined : { opacity: 0 }}
									animate={{ opacity: 1 }}
									transition={getSceneTransition(reduceMotion)}
								>
									{t('requirementTwo')}
								</motion.span>
							</motion.div>
							<motion.div
								initial={reduceMotion ? undefined : { scale: 0 }}
								animate={{ scale: 1 }}
								transition={{ ...getSceneTransition(reduceMotion), delay: 0.2 }}
								className="flex items-center gap-2 font-body text-xs font-bold text-ink/80 bg-cream p-2.5 border-ink border-[2px] transition-all"
								id="rule-symbols"
							>
								<motion.span
									initial={reduceMotion ? undefined : { opacity: 0, scale: 0 }}
									animate={{ opacity: 1, scale: 1 }}
									transition={getFeedbackTransition(reduceMotion)}
									className=" h-4 w-4 text-ink/40"
								>
									radio_button_unchecked
								</motion.span>
								<motion.span
									initial={reduceMotion ? undefined : { opacity: 0 }}
									animate={{ opacity: 1 }}
									transition={getSceneTransition(reduceMotion)}
								>
									{t('requirementThree')}
								</motion.span>
							</motion.div>
						</motion.div>
					</motion.div>

					{/* Confirm Password Field */}
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
						animate={{ opacity: 1, x: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="flex flex-col gap-2"
					>
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={getSceneTransition(reduceMotion)}
							className="flex items-center justify-between flex-wrap gap-1"
						>
							<motion.label
								initial={reduceMotion ? undefined : { opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={getSceneTransition(reduceMotion)}
								htmlFor="confirm-pass"
								className="font-label text-xs sm:text-sm tracking-wider uppercase font-black text-ink flex items-center gap-1.5"
							>
								<Check aria-hidden="true" className="h-5 w-5 text-aqua" />
								<span>{t('confirmLabel')}</span>
							</motion.label>
							<motion.span
								initial={reduceMotion ? undefined : { opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={getSceneTransition(reduceMotion)}
								className="text-xs font-black uppercase transition-all opacity-0 px-2 py-0.5 border-ink border-[2px]"
								id="match-status"
							>
								{t('matchStatus')}
							</motion.span>
						</motion.div>
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={getSceneTransition(reduceMotion)}
							className="relative flex items-center"
						>
							<motion.input
								id="confirm-pass"
								type="password"
								placeholder={t('placeholder')}
								required
								className="w-full bg-cream text-ink font-body text-base sm:text-lg px-4 py-3.5 pr-20 border-ink border-[3px] shadow-pop-sm focus:bg-lemon/30 focus:border-tangerine focus:shadow-pop transition-all font-bold"
								onInput={evaluateMatch}
							/>
							<motion.button
								type="button"
								whileHover={reduceMotion ? undefined : { scale: 1.1 }}
								whileTap={reduceMotion ? undefined : { scale: 0.9 }}
								transition={feedbackTransition}
								className="absolute right-3 px-3 py-1.5 bg-lemon text-ink font-label text-xs uppercase font-black flex items-center gap-1 border-ink border-[2px] hover:bg-lemon/80 transition-transform active:scale-95"
								title="Ver u ocultar clave"
							>
								<Eye aria-hidden="true" className="h-4 w-4" />
							</motion.button>
						</motion.div>
					</motion.div>

					{/* Logout Devices Checkbox */}
					<motion.label
						initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="flex items-start gap-3.5 cursor-pointer select-none bg-cream p-4 border-ink border-[2px] shadow-pop-sm hover:bg-lemon/30 transition-colors"
					>
						<input
							checked
							type="checkbox"
							className="mt-0.5 w-5 h-5 accent-ink cursor-pointer rounded-none border-ink border-[2px]"
						/>
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0, x: 8 }}
							animate={{ opacity: 1, x: 0 }}
							transition={getSceneTransition(reduceMotion)}
							className="flex flex-col"
						>
							<span className="font-label text-xs sm:text-sm uppercase font-black text-ink leading-snug">
								{t('logoutLabel')}
							</span>
							<span className="font-body text-xs font-semibold text-ink/80 mt-0.5">
								{t('logoutBody')}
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
						className="w-full py-4 px-6 bg-tangerine text-cream border-ink border-[3px] font-label text-base sm:text-lg font-black uppercase tracking-wider shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-pop-lg active:translate-x-0 active:translate-y-0 active:shadow-none transition-all flex items-center justify-center gap-3 font-black cursor-pointer"
					>
						<span>{t('ctaDisabled').replace('(no disponible)', '')}</span>
						<motion.span
							initial={reduceMotion ? undefined : { scale: 0 }}
							animate={{ scale: 1 }}
							transition={getFeedbackTransition(reduceMotion)}
							className="h-6 w-6 font-black"
						>
							<ArrowRight aria-hidden="true" className="h-6 w-6" />
						</motion.span>
					</motion.button>

					{/* Security Footer */}
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="flex flex-col sm:flex-row items-center justify-between text-ink font-label text-xs uppercase font-extrabold gap-2 pt-2 border-t-ink border-[2px]/20"
					>
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={getSceneTransition(reduceMotion)}
							className="flex items-center gap-1.5"
						>
							<Lock aria-hidden="true" className="h-4 w-4 text-aqua" />
							<span>Encriptación segura activa</span>
						</motion.div>
						<motion.a
							href="#"
							initial={reduceMotion ? undefined : { opacity: 0, x: 8 }}
							animate={{ opacity: 1, x: 0 }}
							transition={getSceneTransition(reduceMotion)}
							whileHover={reduceMotion ? undefined : { x: 2 }}
							className="underline decoration-2 hover:text-tangerine"
						>
							{t('helpTitle')}
						</motion.a>
					</motion.div>
				</motion.form>
			</motion.div>

			{/* Right Sidebar Cards */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
				animate={{ opacity: 1, x: 0 }}
				transition={getSceneTransition(reduceMotion)}
				className="lg:col-span-5 flex flex-col gap-6"
			>
				{/* Card 1: Recovered Profile */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ ...getSceneTransition(reduceMotion), delay: 0.1 }}
					className="bg-cream border-ink border-[3px] shadow-pop-xl p-6 flex flex-col gap-5 relative"
				>
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="flex items-center justify-between"
					>
						<motion.span
							initial={reduceMotion ? undefined : { scale: 0 }}
							animate={{ scale: 1 }}
							transition={getFeedbackTransition(reduceMotion)}
							className="font-label text-xs uppercase px-3 py-1 bg-ink text-cream font-black border-ink border-[2px] shadow-pop-sm"
						>
							PERFIL RECUPERADO
						</motion.span>
						<motion.span
							initial={reduceMotion ? undefined : { scale: 0 }}
							animate={{ scale: 1 }}
							transition={getFeedbackTransition(reduceMotion)}
							className="flex items-center gap-1.5 font-label text-xs text-ink uppercase font-black bg-cream px-2 py-0.5 border-ink border-[2px]"
						>
							<motion.div
								initial={reduceMotion ? undefined : { scale: 0 }}
								animate={{ scale: 1 }}
								transition={getFeedbackTransition(reduceMotion)}
								className="w-2.5 h-2.5 rounded-full bg-aqua animate-pulse border border-ink"
							/>
							<span>EN LÍNEA</span>
						</motion.span>
					</motion.div>

					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="flex items-center gap-4 bg-cream p-4 border-ink border-[2px] shadow-pop-sm"
					>
						<motion.div
							initial={reduceMotion ? undefined : { scale: 0 }}
							animate={{ scale: 1 }}
							transition={getFeedbackTransition(reduceMotion)}
							className="w-14 h-14 bg-ink text-cream border-ink border-[2px] flex items-center justify-center font-display text-2xl font-black uppercase flex-shrink-0"
						>
							SM
						</motion.div>
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0, x: 8 }}
							animate={{ opacity: 1, x: 0 }}
							transition={getSceneTransition(reduceMotion)}
							className="flex flex-col min-w-0"
						>
							<motion.div
								initial={reduceMotion ? undefined : { opacity: 0, y: 4 }}
								animate={{ opacity: 1, y: 0 }}
								transition={getSceneTransition(reduceMotion)}
								className="flex items-center gap-1.5"
							>
								<motion.h3
									initial={reduceMotion ? undefined : { opacity: 0 }}
									animate={{ opacity: 1 }}
									transition={getSceneTransition(reduceMotion)}
									className="font-display text-lg sm:text-xl text-ink font-black truncate"
								>
									Sofía Martínez
								</motion.h3>
								<motion.span
									initial={reduceMotion ? undefined : { scale: 0 }}
									animate={{ scale: 1 }}
									transition={getFeedbackTransition(reduceMotion)}
									className=" h-6 w-6 text-aqua font-black"
								>
									verified
								</motion.span>
							</motion.div>
							<motion.span
								initial={reduceMotion ? undefined : { opacity: 0, y: 4 }}
								animate={{ opacity: 1, y: 0 }}
								transition={getSceneTransition(reduceMotion)}
								className="font-label text-xs uppercase text-ink/80 tracking-wider font-extrabold truncate"
							>
								sofia.martinez@ejemplo.com
							</motion.span>
						</motion.div>

						{/* Bento Grid */}
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
							animate={{ opacity: 1, y: 0 }}
							transition={getSceneTransition(reduceMotion)}
							className="grid grid-cols-2 gap-3"
						>
							<motion.div
								initial={reduceMotion ? undefined : { scale: 0 }}
								animate={{ scale: 1 }}
								transition={{ ...getSceneTransition(reduceMotion), delay: 0.2 }}
								className="bg-lemon text-ink p-4 flex flex-col justify-between border-ink border-[2px] shadow-pop-sm"
							>
								<span className="font-label text-[11px] uppercase tracking-wider font-black">
									NIVEL BEAUTY
								</span>
								<motion.div
									initial={reduceMotion ? undefined : { opacity: 0, y: 4 }}
									animate={{ opacity: 1, y: 0 }}
									transition={getSceneTransition(reduceMotion)}
									className="my-2"
								>
									<motion.div
										initial={reduceMotion ? undefined : { scale: 0 }}
										animate={{ scale: 1 }}
										transition={getFeedbackTransition(reduceMotion)}
										className="font-display text-lg font-black leading-tight"
									>
										Club Trino
									</motion.div>
									<motion.span
										initial={reduceMotion ? undefined : { opacity: 0 }}
										animate={{ opacity: 1 }}
										transition={getSceneTransition(reduceMotion)}
										className="font-body text-xs font-black text-ink/80"
									>
										Glow Lover ★
									</motion.span>
								</motion.div>
								<motion.span
									initial={reduceMotion ? undefined : { opacity: 0 }}
									animate={{ opacity: 1 }}
									transition={getSceneTransition(reduceMotion)}
									className="font-label text-[10px] uppercase font-bold text-ink/70"
								>
									Beneficios activos 24/7
								</motion.span>
							</motion.div>
							<motion.div
								initial={reduceMotion ? undefined : { scale: 0 }}
								animate={{ scale: 1 }}
								transition={{ ...getSceneTransition(reduceMotion), delay: 0.25 }}
								className="bg-pink text-cream p-4 flex flex-col justify-between border-ink border-[2px] shadow-pop-sm"
							>
								<span className="font-label text-[11px] uppercase tracking-wider font-black text-ink">
									PUNTOS TRINO
								</span>
								<motion.div
									initial={reduceMotion ? undefined : { opacity: 0, y: 4 }}
									animate={{ opacity: 1, y: 0 }}
									transition={getSceneTransition(reduceMotion)}
									className="my-2 flex items-baseline gap-1"
								>
									<motion.span
										initial={reduceMotion ? undefined : { scale: 0 }}
										animate={{ scale: 1 }}
										transition={getFeedbackTransition(reduceMotion)}
										className="font-display text-3xl font-black leading-none text-cream"
									>
										350
									</motion.span>
									<motion.span
										initial={reduceMotion ? undefined : { opacity: 0 }}
										animate={{ opacity: 1 }}
										transition={getSceneTransition(reduceMotion)}
										className="font-label text-xs font-black uppercase text-ink"
									>
										pts
									</motion.span>
								</motion.div>
								<motion.span
									initial={reduceMotion ? undefined : { opacity: 0 }}
									animate={{ opacity: 1 }}
									transition={getSceneTransition(reduceMotion)}
									className="font-label text-[10px] uppercase font-bold text-ink"
								>
									Para cosmética viral
								</motion.span>
							</motion.div>
						</motion.div>
					</motion.div>

					{/* Card 2: Tip */}
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ ...getSceneTransition(reduceMotion), delay: 0.2 }}
						className="bg-lemon p-6 flex flex-col gap-3 relative border-ink border-[3px] shadow-pop-xl"
					>
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={getSceneTransition(reduceMotion)}
							className="flex items-center justify-between"
						>
							<motion.div
								initial={reduceMotion ? undefined : { scale: 0 }}
								animate={{ scale: 1 }}
								transition={getFeedbackTransition(reduceMotion)}
								className="flex items-center gap-2"
							>
								<motion.span
									initial={reduceMotion ? undefined : { scale: 0 }}
									animate={{ scale: 1 }}
									transition={getFeedbackTransition(reduceMotion)}
									className=" h-6 w-6 text-tangerine font-black"
								>
									lightbulb
								</motion.span>
								<motion.h4
									initial={reduceMotion ? undefined : { opacity: 0, x: -8 }}
									animate={{ opacity: 1, x: 0 }}
									transition={getSceneTransition(reduceMotion)}
									className="font-display text-lg font-black text-ink uppercase tracking-tight"
								>
									{t('tipTitle')}
								</motion.h4>
							</motion.div>
							<motion.span
								initial={reduceMotion ? undefined : { scale: 0 }}
								animate={{ scale: 1 }}
								transition={getFeedbackTransition(reduceMotion)}
								className="bg-cream text-ink px-2 py-0.5 font-label text-[10px] font-black uppercase border-ink border-[2px]"
							>
								TIP PRO
							</motion.span>
						</motion.div>
						<motion.p
							initial={reduceMotion ? undefined : { opacity: 0, x: -8 }}
							animate={{ opacity: 1, x: 0 }}
							transition={getSceneTransition(reduceMotion)}
							className="font-body text-sm text-ink font-semibold leading-relaxed"
						>
							{t('tipBody')}
						</motion.p>
					</motion.div>

					{/* Card 3: Support */}
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ ...getSceneTransition(reduceMotion), delay: 0.3 }}
						className="bg-cream p-5 flex items-center gap-4 border-ink border-[3px] shadow-pop-xl"
					>
						<motion.div
							initial={reduceMotion ? undefined : { scale: 0 }}
							animate={{ scale: 1 }}
							transition={getFeedbackTransition(reduceMotion)}
							className="relative w-13 h-13 flex-shrink-0"
						>
							<motion.div
								initial={reduceMotion ? undefined : { scale: 0 }}
								animate={{ scale: 1 }}
								transition={getFeedbackTransition(reduceMotion)}
								className="w-12 h-12 bg-ink flex items-center justify-center text-cream font-display text-xl font-black border-ink border-[2px] shadow-pop-sm"
							>
								💄
							</motion.div>
							<motion.div
								initial={reduceMotion ? undefined : { scale: 0 }}
								animate={{ scale: 1 }}
								transition={getFeedbackTransition(reduceMotion)}
								className="absolute -bottom-1 -right-1 w-4 h-4 bg-aqua rounded-full border-ink border-[2px]"
							/>
						</motion.div>
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0, x: 8 }}
							animate={{ opacity: 1, x: 0 }}
							transition={getSceneTransition(reduceMotion)}
							className="flex flex-col flex-1 min-w-0"
						>
							<motion.div
								initial={reduceMotion ? undefined : { opacity: 0, y: 4 }}
								animate={{ opacity: 1, y: 0 }}
								transition={getSceneTransition(reduceMotion)}
								className="flex items-center justify-between gap-1"
							>
								<motion.span
									initial={reduceMotion ? undefined : { opacity: 0 }}
									animate={{ opacity: 1 }}
									transition={getSceneTransition(reduceMotion)}
									className="font-label text-xs uppercase text-ink font-black truncate"
								>
									{t('helpTitle')}
								</motion.span>
								<motion.span
									initial={reduceMotion ? undefined : { scale: 0 }}
									animate={{ scale: 1 }}
									transition={getFeedbackTransition(reduceMotion)}
									className="font-label text-[11px] text-tangerine uppercase font-black"
								>
									SOL EN VIVO
								</motion.span>
							</motion.div>
							<motion.p
								initial={reduceMotion ? undefined : { opacity: 0, x: 8 }}
								animate={{ opacity: 1, x: 0 }}
								transition={getSceneTransition(reduceMotion)}
								className="font-body text-xs font-semibold text-ink/80 truncate"
							>
								{t('helpBody')}
							</motion.p>
						</motion.div>
						<motion.button
							type="button"
							initial={reduceMotion ? undefined : { scale: 0 }}
							animate={{ scale: 1 }}
							transition={getFeedbackTransition(reduceMotion)}
							whileHover={reduceMotion ? undefined : { x: -2, y: -2 }}
							whileTap={reduceMotion ? undefined : { scale: 0.98 }}
							className="px-3 py-2.5 bg-ink text-cream font-label text-xs uppercase font-black border-ink border-[2px] hover:bg-tangerine hover:text-cream shadow-pop-sm flex-shrink-0 cursor-pointer"
						>
							{t('helpCTA')}
						</motion.button>
					</motion.div>
				</motion.div>
			</motion.div>
		</motion.section>
	);
}

// Client-side helpers for password strength & matching
// eslint-disable-next-line complexity -- design-driven conditional copy/styling; extracting helpers would scatter the section. ticket: lint/design-branching
function evaluatePasswordStrength(val: string) {
	let score = 0;
	const hasLength = val.length >= 8;
	const hasCases = /[A-Z]/.test(val) && /[a-z]/.test(val);
	const hasSymbols = /[0-9]/.test(val) || /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(val);

	updateRuleState('rule-length', hasLength);
	updateRuleState('rule-cases', hasCases);
	updateRuleState('rule-symbols', hasSymbols);

	if (hasLength) score++;
	if (hasCases) score++;
	if (hasSymbols) score++;
	if (val.length >= 12 && hasCases && hasSymbols) score++;

	const strengthText = document.getElementById('strength-text');
	const b1 = document.getElementById('bar-1');
	const b2 = document.getElementById('bar-2');
	const b3 = document.getElementById('bar-3');
	const b4 = document.getElementById('bar-4');

	[b1, b2, b3, b4].forEach((b) => {
		if (b) b.className = 'h-full bg-cream border-ink border-[2px] transition-all duration-200';
	});

	if (val.length === 0) {
		if (strengthText) strengthText.textContent = 'Escribí tu clave';
		if (strengthText)
			strengthText.className =
				'text-xs font-black uppercase tracking-wide text-ink/70 bg-cream px-2 py-0.5 border-ink border-[2px]';
		evaluateMatch();
		return;
	}

	if (score <= 1) {
		if (strengthText) strengthText.textContent = 'Débil · Agregá caracteres';
		if (strengthText)
			strengthText.className =
				'text-xs font-black uppercase tracking-wide text-cream bg-tangerine px-2 py-0.5 border-ink border-[2px]';
		if (b1)
			b1.className = 'h-full bg-tangerine border-ink border-[2px] transition-all duration-200';
	} else if (score === 2) {
		if (strengthText) strengthText.textContent = 'Regular · Sumá símbolos';
		if (strengthText)
			strengthText.className =
				'text-xs font-black uppercase tracking-wide text-ink bg-lemon px-2 py-0.5 border-ink border-[2px]';
		if (b1) b1.className = 'h-full bg-lemon border-ink border-[2px] transition-all duration-200';
		if (b2) b2.className = 'h-full bg-lemon border-ink border-[2px] transition-all duration-200';
	} else if (score === 3) {
		if (strengthText) strengthText.textContent = 'Buena · Nivel recomendado';
		if (strengthText)
			strengthText.className =
				'text-xs font-black uppercase tracking-wide text-cream bg-aqua px-2 py-0.5 border-ink border-[2px]';
		if (b1) b1.className = 'h-full bg-aqua border-ink border-[2px] transition-all duration-200';
		if (b2) b2.className = 'h-full bg-aqua border-ink border-[2px] transition-all duration-200';
		if (b3) b3.className = 'h-full bg-aqua border-ink border-[2px] transition-all duration-200';
	} else if (score >= 4) {
		if (strengthText) strengthText.textContent = 'Muy segura ★ Máxima protección';
		if (strengthText)
			strengthText.className =
				'text-xs font-black uppercase tracking-wide text-cream bg-cobalt px-2 py-0.5 border-ink border-[2px]';
		if (b1) b1.className = 'h-full bg-cobalt border-ink border-[2px] transition-all duration-200';
		if (b2) b2.className = 'h-full bg-cobalt border-ink border-[2px] transition-all duration-200';
		if (b3) b3.className = 'h-full bg-cobalt border-ink border-[2px] transition-all duration-200';
		if (b4) b4.className = 'h-full bg-cobalt border-ink border-[2px] transition-all duration-200';
	}

	evaluateMatch();
}

function updateRuleState(elemId: string, isValid: boolean) {
	const el = document.getElementById(elemId);
	if (!el) return;
	const icon = el.querySelector('.');
	if (isValid) {
		if (icon) {
			icon.textContent = 'check_circle';
			icon.className = ' h-4 w-4 text-aqua font-black';
		}
		el.className =
			'flex items-center gap-2 font-body text-xs font-black text-ink bg-cream p-2.5 border-ink border-[2px] shadow-pop-sm transition-all';
	} else {
		if (icon) {
			icon.textContent = 'radio_button_unchecked';
			icon.className = ' h-4 w-4 text-ink/40';
		}
		el.className =
			'flex items-center gap-2 font-body text-xs font-bold text-ink/80 bg-cream p-2.5 border-ink border-[2px] transition-all';
	}
}

function evaluateMatch() {
	const pass = (document.getElementById('new-pass') as HTMLInputElement)?.value;
	const confirm = (document.getElementById('confirm-pass') as HTMLInputElement)?.value;
	const matchStatus = document.getElementById('match-status');

	if (!confirm) {
		if (matchStatus) matchStatus.style.opacity = '0';
		return;
	}

	if (matchStatus) matchStatus.style.opacity = '1';

	if (pass === confirm && pass.length >= 8) {
		if (matchStatus) matchStatus.textContent = 'Las contraseñas coinciden ✓';
		if (matchStatus)
			matchStatus.className =
				'text-xs font-black uppercase bg-aqua text-cream px-2 py-0.5 border-ink border-[2px] transition-all';
	} else {
		if (matchStatus) matchStatus.textContent = 'Las claves no coinciden todavía';
		if (matchStatus)
			matchStatus.className =
				'text-xs font-black uppercase bg-tangerine text-cream px-2 py-0.5 border-ink border-[2px] transition-all';
	}
}
