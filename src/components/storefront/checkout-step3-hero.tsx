/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';
import { AlertCircle, CreditCard, Landmark, Wallet } from 'lucide-react';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';
import { getFeedbackTransition, getSceneTransition } from '@/lib/motion-constants';

import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

const _BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);

interface CheckoutStep3HeroProps {
	locale: string;
	state?: 'payment' | 'rejected';
	activeStep?: 3;
	reservationMinutes?: number;
}

export function CheckoutStep3Hero({
	locale: _locale,
	state = 'payment',
	activeStep: _activeStep = 3,
	reservationMinutes = 12,
}: CheckoutStep3HeroProps) {
	const t = useTranslations('checkout.payment');
	const reduceMotion = useReducedMotion() ?? false;
	const _feedbackTransition = getFeedbackTransition(reduceMotion);

	const steps = [
		{ number: '01', label: t('steps.contact'), completed: true },
		{ number: '02', label: t('steps.delivery'), completed: true },
		{ number: '03', label: t('steps.payment'), current: true, state },
	];

	return (
		<>
			{state === 'rejected' && (
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, y: -16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={getSceneTransition(reduceMotion)}
					className="w-full bg-lemon border-b-ink border-[3px] px-4 py-3"
				>
					<div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
						<div className="flex items-center gap-2">
							<AlertCircle aria-hidden="true" className="text-xl text-ink animate-pulse" />
							<p className="font-body text-sm font-bold text-ink">
								<strong className="font-black uppercase tracking-wide">¡Tranquila!</strong> Tu
								pedido sigue reservado en Palermo Soho por{' '}
								<span
									className="bg-ink text-cream px-2 py-0.5 font-label text-sm border-2 border-ink tracking-widest"
									id="checkout-timer"
								>
									{reservationMinutes}:00
								</span>{' '}
								minutos. No perdiste tus productos.
							</p>
						</div>
						<div className="flex items-center gap-2">
							<span className="inline-block w-2.5 h-2.5 rounded-full bg-aqua border border-ink animate-pulse" />
							<span className="font-label text-xs font-black uppercase text-ink">
								Unidades congeladas temporalmente
							</span>
						</div>
					</div>
				</motion.div>
			)}

			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={getSceneTransition(reduceMotion)}
				className="w-full px-4 py-8"
			>
				<div className="max-w-7xl mx-auto">
					<ol className="grid grid-cols-1 gap-3 md:grid-cols-3" aria-label={t('steps.ariaLabel')}>
						{
							// eslint-disable-next-line complexity -- design-driven conditional copy/styling; extracting helpers would scatter the section. ticket: lint/design-branching
							steps.map((step, index) => (
								<motion.li
									key={step.number}
									initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ ...getSceneTransition(reduceMotion), delay: index * 0.08 }}
									aria-current={step.current ? 'step' : undefined}
									className={cn(
										'border-ink shadow-pop-sm flex items-center justify-between gap-3 border-[3px] p-4',
										step.current ? 'bg-tangerine' : step.completed ? 'bg-aqua' : 'bg-cream'
									)}
								>
									<div className="flex items-center gap-3">
										<div
											className={cn(
												'w-9 h-9 rounded-full border-2 border-ink flex items-center justify-center font-black',
												step.completed
													? 'bg-aqua text-ink'
													: step.current
														? 'bg-ink text-cream'
														: 'bg-cream text-ink'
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
											) : step.current ? (
												<motion.span
													initial={reduceMotion ? undefined : { scale: 0 }}
													animate={{ scale: 1 }}
													transition={getFeedbackTransition(reduceMotion)}
													className="font-display text-xl"
												>
													★
												</motion.span>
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
									{step.current ? (
										<motion.span
											initial={reduceMotion ? undefined : { scale: 0 }}
											animate={{ scale: 1 }}
											transition={getFeedbackTransition(reduceMotion)}
											className={cn(
												'font-label border-ink bg-ink text-cream border-2 px-2 py-1 text-[10px] font-bold uppercase',
												step.state === 'rejected' && 'bg-tangerine text-cream border-tangerine'
											)}
										>
											{step.state === 'rejected' ? t('steps.rejected') : t('steps.current')}
										</motion.span>
									) : (
										<motion.div
											initial={reduceMotion ? undefined : { opacity: 0, x: 8 }}
											animate={{ opacity: 1, x: 0 }}
											transition={getSceneTransition(reduceMotion)}
										>
											<CreditCard aria-hidden="true" className="h-5 w-5 text-ink" />
										</motion.div>
									)}
								</motion.li>
							))
						}
					</ol>

					{state === 'payment' && (
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={getSceneTransition(reduceMotion)}
							className="mt-8"
						>
							<fieldset className="border-ink bg-cream shadow-pop border-[3px] p-6">
								<legend className="font-label text-ink mb-4 text-xs font-bold uppercase">
									{t('methods.legend')}
								</legend>
								<div className="grid gap-3 sm:grid-cols-3">
									<PaymentMethodTab
										id="card"
										icon={CreditCard}
										label={t('methods.card')}
										hint={t('methods.cardHint')}
										active
									/>
									<PaymentMethodTab
										id="transfer"
										icon={Landmark}
										label={t('methods.transfer')}
										hint={t('methods.transferHint')}
									/>
									<PaymentMethodTab
										id="wallet"
										icon={Wallet}
										label={t('methods.wallet')}
										hint={t('methods.walletHint')}
									/>
								</div>
							</fieldset>
						</motion.div>
					)}
				</div>
			</motion.div>
		</>
	);
}

interface PaymentMethodTabProps {
	id: string;
	icon: React.ComponentType<{ className?: string }>;
	label: string;
	hint: string;
	active?: boolean;
}

function PaymentMethodTab({
	id: _id,
	icon: Icon,
	label,
	hint,
	active = false,
}: PaymentMethodTabProps) {
	const reduceMotion = useReducedMotion() ?? false;
	const feedbackTransition = getFeedbackTransition(reduceMotion);

	return (
		<motion.button
			type="button"
			role="tab"
			aria-selected={active}
			className={cn(
				'border-ink shadow-pop-sm flex min-h-28 cursor-pointer flex-col gap-2 border-2 p-3 transition-all',
				active ? 'bg-lemon border-tangerine' : 'bg-cream hover:bg-lemon/30'
			)}
			whileHover={reduceMotion ? undefined : { y: -2 }}
			whileTap={reduceMotion ? undefined : { scale: 0.98 }}
			transition={feedbackTransition}
		>
			<div className="flex justify-between items-start">
				<Icon aria-hidden="true" className={cn('text-ink h-7 w-7', active && 'text-tangerine')} />
				{active && (
					<motion.span
						initial={reduceMotion ? undefined : { scale: 0 }}
						animate={{ scale: 1 }}
						transition={getFeedbackTransition(reduceMotion)}
						className="w-3.5 h-3.5 rounded-full bg-tangerine border-2 border-cream"
					/>
				)}
			</div>
			<span className="font-label text-ink text-xs font-bold uppercase">{label}</span>
			<span className="font-body text-xs">{hint}</span>
		</motion.button>
	);
}
