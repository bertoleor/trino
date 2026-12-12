/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';
import { Check, Download, MessageSquare, PartyPopper, Truck } from 'lucide-react';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';
import { getFeedbackTransition, getSceneTransition } from '@/lib/motion-constants';

import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

const _BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);

interface CheckoutConfirmationHeroProps {
	locale: string;
	orderId: string;
	orderDate: string;
	deliveryMethod: string;
	customerName: string;
	customerEmail: string;
}

// eslint-disable-next-line complexity -- design-driven conditional copy/styling; extracting helpers would scatter the section. ticket: lint/design-branching
export function CheckoutConfirmationHero({
	locale: _locale,
	orderId,
	orderDate: _orderDate,
	deliveryMethod,
	customerName,
	customerEmail,
}: CheckoutConfirmationHeroProps) {
	const t = useTranslations('checkout.confirmation');
	const reduceMotion = useReducedMotion() ?? false;
	const feedbackTransition = getFeedbackTransition(reduceMotion);

	const steps = [
		{ number: '01', label: t('steps.bag'), completed: true },
		{ number: '02', label: t('steps.delivery'), completed: true },
		{ number: '03', label: t('steps.payment'), completed: true },
	];

	return (
		<>
			{/* Top Reservation Banner */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: -16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={getSceneTransition(reduceMotion)}
				className="w-full bg-lemon border-b-ink border-[3px] px-4 py-3"
			>
				<div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
					<div className="flex items-center gap-2">
						<motion.div
							initial={reduceMotion ? undefined : { scale: 0 }}
							animate={{ scale: 1 }}
							transition={getFeedbackTransition(reduceMotion)}
							className="inline-block w-2.5 h-2.5 rounded-full bg-tangerine animate-pulse border border-ink"
						/>
						<p className="font-body text-sm font-bold text-ink">
							<strong className="font-black uppercase tracking-wide">
								¡Gracias por tu compra, {customerName}!
							</strong>{' '}
							Ya enviamos el comprobante fiscal y el detalle del drop a tu casilla:{' '}
							<strong className="bg-cream px-1.5 py-0.5 border border-ink">{customerEmail}</strong>.
						</p>
					</div>
					<div className="flex items-center gap-2">
						<motion.div
							initial={reduceMotion ? undefined : { scale: 0 }}
							animate={{ scale: 1 }}
							transition={getFeedbackTransition(reduceMotion)}
							className="inline-block w-2.5 h-2.5 rounded-full bg-aqua animate-pulse border border-ink"
						/>
						<span className="font-label text-xs font-black uppercase text-ink">
							Tu pedido está en packing
						</span>
					</div>
				</div>
			</motion.div>

			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={getSceneTransition(reduceMotion)}
				className="w-full px-4 py-8"
			>
				<div className="max-w-7xl mx-auto">
					{/* Stepper */}
					<motion.ol
						initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="grid grid-cols-1 gap-3 md:grid-cols-3 mb-8"
						aria-label={t('steps.ariaLabel')}
					>
						{steps.map((step, index) => (
							<motion.li
								key={step.number}
								initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ ...getSceneTransition(reduceMotion), delay: index * 0.08 }}
								aria-current={step.completed ? 'step' : undefined}
								className={cn(
									'border-ink shadow-pop-sm flex items-center justify-between gap-3 border-[3px] p-4',
									step.completed ? 'bg-aqua' : 'bg-cream'
								)}
							>
								<div className="flex items-center gap-3">
									<div
										className={cn(
											'w-9 h-9 rounded-full border-2 border-ink flex items-center justify-center font-black',
											step.completed ? 'bg-aqua text-ink' : 'bg-cream text-ink'
										)}
									>
										{step.completed ? (
											<motion.svg
												initial={reduceMotion ? undefined : { rotate: -90, scale: 0 }}
												animate={{ rotate: 0, scale: 1 }}
												transition={getFeedbackTransition(reduceMotion)}
												className="w-5 h-5 text-ink"
												viewBox="0 0 24 24"
												stroke="currentColor"
												strokeWidth="3"
												fill="none"
												strokeLinecap="round"
												strokeLinejoin="round"
											>
												<polyline points="20 6 9 17 4 12" />
											</motion.svg>
										) : (
											<motion.span
												initial={reduceMotion ? undefined : { opacity: 0 }}
												animate={{ opacity: 1 }}
												transition={getSceneTransition(reduceMotion)}
												className="font-display text-lg"
											>
												{step.number}
											</motion.span>
										)}
									</div>
									<div>
										<p className="font-label text-xs uppercase text-ink font-black tracking-wider">
											{step.number}. {step.label}
										</p>
									</div>
								</div>
								{step.completed ? (
									<motion.div
										initial={reduceMotion ? undefined : { opacity: 0, x: 8 }}
										animate={{ opacity: 1, x: 0 }}
										transition={getSceneTransition(reduceMotion)}
									>
										<Check aria-hidden="true" className="h-5 w-5 text-ink" />
									</motion.div>
								) : null}
							</motion.li>
						))}
					</motion.ol>

					{/* Confirmation Hero */}
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="relative bg-cream border-ink border-[3px] p-8 md:p-12 shadow-pop-xl mb-8 overflow-hidden"
					>
						{/* Floating Stickers */}
						<div className="absolute -top-3 -right-3 md:top-6 md:right-8 rotate-12 z-10 pointer-events-none">
							<motion.span
								initial={reduceMotion ? undefined : { rotate: -12, scale: 0 }}
								animate={{ rotate: -12, scale: 1 }}
								transition={getFeedbackTransition(reduceMotion)}
								className="inline-block bg-tangerine text-cream font-label text-sm font-black uppercase px-4 py-2 border-2.5 border-ink shadow-pop"
							>
								{t('hero.packing')}
							</motion.span>
						</div>
						<div className="absolute bottom-4 right-10 -rotate-6 hidden lg:block pointer-events-none">
							<motion.span
								initial={reduceMotion ? undefined : { rotate: 6, scale: 0 }}
								animate={{ rotate: 6, scale: 1 }}
								transition={getFeedbackTransition(reduceMotion)}
								className="inline-block bg-purple text-ink font-label text-sm font-black uppercase px-3 py-1.5 border-2 border-ink shadow-pop"
							>
								{t('hero.hashtag')}
							</motion.span>
						</div>

						<div className="max-w-3xl space-y-4 relative z-10">
							<motion.div
								initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
								animate={{ opacity: 1, x: 0 }}
								transition={getSceneTransition(reduceMotion)}
								className="inline-flex items-center gap-2 bg-aqua text-ink px-3.5 py-1.5 border-2 border-ink shadow-pop"
							>
								<PartyPopper aria-hidden="true" className="h-5 w-5" />
								<span className="font-label text-lg uppercase tracking-wide">
									{t('hero.approved')}
								</span>
							</motion.div>

							<motion.h1
								initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
								animate={{ opacity: 1, y: 0 }}
								transition={getSceneTransition(reduceMotion)}
								className="font-display text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-ink leading-none"
							>
								{t('hero.title')}
								<motion.span
									initial={reduceMotion ? undefined : { rotate: -6, scale: 0 }}
									animate={{ rotate: -6, scale: 1 }}
									transition={getFeedbackTransition(reduceMotion)}
									className="text-tangerine inline-block"
								>
									🎉
								</motion.span>
							</motion.h1>

							<motion.div
								initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
								animate={{ opacity: 1, y: 0 }}
								transition={getSceneTransition(reduceMotion)}
								className="flex flex-wrap items-center gap-3 pt-1"
							>
								<span className="font-label text-sm">{t('hero.orderId')}</span>
								<motion.span
									initial={reduceMotion ? undefined : { scale: 0 }}
									animate={{ scale: 1 }}
									transition={getFeedbackTransition(reduceMotion)}
									className="bg-lemon text-ink px-3.5 py-1 border-2 border-ink font-label text-lg shadow-pop"
								>
									{orderId}
								</motion.span>
								<motion.span
									initial={reduceMotion ? undefined : { scale: 0 }}
									animate={{ scale: 1 }}
									transition={getFeedbackTransition(reduceMotion)}
									className="text-sm font-semibold bg-cream text-ink px-2.5 py-1 border border-ink"
								>
									{deliveryMethod}
								</motion.span>
							</motion.div>

							<motion.p
								initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
								animate={{ opacity: 1, y: 0 }}
								transition={getSceneTransition(reduceMotion)}
								className="font-body text-lg text-zinc-700 pt-2 leading-relaxed max-w-2xl"
							>
								{t('hero.thanks', {
									name: `<strong class="underline decoration-tangerine decoration-4">${customerName}</strong>`,
								})}
							</motion.p>

							{/* Action Buttons */}
							<motion.div
								initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
								animate={{ opacity: 1, y: 0 }}
								transition={getSceneTransition(reduceMotion)}
								className="flex flex-wrap items-center gap-4 pt-6"
							>
								<motion.button
									type="button"
									whileHover={reduceMotion ? undefined : { x: -2, y: -2 }}
									whileTap={reduceMotion ? undefined : { scale: 0.98 }}
									transition={feedbackTransition}
									className="bg-ink hover:bg-tangerine text-cream hover:text-ink px-6 py-3.5 font-label text-sm uppercase tracking-wider border-2 border-ink shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all flex items-center gap-2"
								>
									<Truck aria-hidden="true" className="h-5 w-5" />
									{t('actions.track')}
								</motion.button>

								<motion.button
									type="button"
									whileHover={reduceMotion ? undefined : { x: -2, y: -2 }}
									whileTap={reduceMotion ? undefined : { scale: 0.98 }}
									transition={feedbackTransition}
									className="bg-cream hover:bg-lemon text-ink px-5 py-3.5 font-label text-sm uppercase tracking-wide border-2 border-ink shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all flex items-center gap-2"
								>
									<Download aria-hidden="true" className="h-5 w-5" />
									{t('actions.invoice')}
								</motion.button>

								<motion.a
									href={`https://wa.me/54911XXXXXXXX?text=${encodeURIComponent(`Hola, soy ${customerName} (${orderId}). Quiero confirmar mi envío.`)}`}
									whileHover={reduceMotion ? undefined : { x: -2, y: -2 }}
									whileTap={reduceMotion ? undefined : { scale: 0.98 }}
									transition={feedbackTransition}
									className="bg-aqua hover:bg-aqua/90 text-ink px-4 py-3.5 font-label text-sm uppercase tracking-wide border-2 border-ink shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all flex items-center gap-2"
								>
									<MessageSquare aria-hidden="true" className="h-5 w-5" />
									{t('actions.whatsapp')}
								</motion.a>
							</motion.div>
						</div>
					</motion.div>
				</div>
			</motion.div>
		</>
	);
}
