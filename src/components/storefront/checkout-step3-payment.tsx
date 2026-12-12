/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';
import { AlertCircle, ArrowRight, Check, CreditCard, Landmark, Wallet } from 'lucide-react';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';
import { getFeedbackTransition, getSceneTransition } from '@/lib/motion-constants';
import { useRef, useState } from 'react';

import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

const _BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);

type PaymentMethod = 'card' | 'transfer' | 'wallet';

interface CheckoutStep3PaymentProps {
	locale: string;
	state?: 'payment' | 'rejected';
	totalAmount: number;
}

// eslint-disable-next-line complexity -- design-driven conditional copy/styling; extracting helpers would scatter the section. ticket: lint/design-branching
export function CheckoutStep3Payment({
	locale,
	state = 'payment',
	totalAmount,
}: CheckoutStep3PaymentProps) {
	const t = useTranslations('checkout.payment');
	const reduceMotion = useReducedMotion() ?? false;
	const feedbackTransition = getFeedbackTransition(reduceMotion);

	const [method, setMethod] = useState<PaymentMethod>('card');
	const [cardNumber, setCardNumber] = useState('');
	const [cardName, setCardName] = useState('');
	const [cardExpiry, setCardExpiry] = useState('');
	const [cardCvv, setCardCvv] = useState('');
	const cardNumberRef = useRef<HTMLInputElement>(null);

	const transferTotal = Math.round(totalAmount * 0.9); // 10% off

	const paymentTabs = [
		{
			id: 'card' as const,
			icon: CreditCard,
			label: t('methods.card'),
			hint: t('methods.cardHint'),
			badge: null,
		},
		{
			id: 'transfer' as const,
			icon: Landmark,
			label: t('methods.transfer'),
			hint: t('methods.transferHint'),
			badge: t('methods.transferBadge'),
		},
		{
			id: 'wallet' as const,
			icon: Wallet,
			label: t('methods.wallet'),
			hint: t('methods.walletHint'),
			badge: null,
		},
	];

	const formatCardNumber = (value: string) => {
		const digits = value.replace(/\D/g, '').substring(0, 16);
		const groups = digits.match(/.{1,4}/g)?.join(' ') || '';
		return groups;
	};

	const formatExpiry = (value: string) => {
		const digits = value.replace(/\D/g, '').substring(0, 4);
		if (digits.length >= 2) {
			return digits.substring(0, 2) + '/' + digits.substring(2, 4);
		}
		return digits;
	};

	const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const formatted = formatCardNumber(e.target.value);
		setCardNumber(formatted);
		e.target.value = formatted;
	};

	const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const formatted = formatExpiry(e.target.value);
		setCardExpiry(formatted);
		e.target.value = formatted;
	};

	if (state === 'rejected') {
		return <CheckoutPaymentRejected locale={locale} totalAmount={totalAmount} />;
	}

	return (
		<motion.section
			initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={getSceneTransition(reduceMotion)}
			className="w-full px-4 py-8"
			aria-labelledby="payment-title"
		>
			<div className="max-w-7xl mx-auto">
				<div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
					{/* LEFT: Payment Methods (7 cols) */}
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
						animate={{ opacity: 1, x: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="lg:col-span-7 flex flex-col gap-6"
					>
						<div className="border-ink bg-cream shadow-pop border-[3px] p-6">
							<h2
								id="payment-title"
								className="font-title text-xl font-bold uppercase text-ink mb-2"
							>
								{t('hero.title')}
							</h2>
							<p className="font-body text-sm text-zinc-600 mb-6">{t('hero.description')}</p>

							{/* Payment Tabs */}
							<fieldset className="mb-6">
								<legend className="font-label text-ink mb-4 text-xs font-bold uppercase">
									{t('methods.legend')}
								</legend>
								<div className="grid gap-3 sm:grid-cols-3">
									{paymentTabs.map((tab) => (
										<motion.button
											key={tab.id}
											type="button"
											role="tab"
											aria-selected={method === tab.id}
											onClick={() => setMethod(tab.id)}
											whileHover={reduceMotion ? undefined : { y: -2 }}
											whileTap={reduceMotion ? undefined : { scale: 0.98 }}
											transition={feedbackTransition}
											className={cn(
												'border-ink shadow-pop-sm flex min-h-28 cursor-pointer flex-col gap-2 border-2 p-3 transition-all',
												method === tab.id
													? 'bg-lemon border-tangerine'
													: 'bg-cream hover:bg-lemon/30'
											)}
										>
											<div className="flex justify-between items-start">
												<tab.icon
													aria-hidden="true"
													className={cn('text-ink h-7 w-7', method === tab.id && 'text-tangerine')}
												/>
												{method === tab.id && (
													<motion.span
														initial={reduceMotion ? undefined : { scale: 0 }}
														animate={{ scale: 1 }}
														transition={getFeedbackTransition(reduceMotion)}
														className="w-3.5 h-3.5 rounded-full bg-tangerine border-2 border-cream"
													/>
												)}
											</div>
											{tab.badge && (
												<motion.span
													initial={reduceMotion ? undefined : { scale: 0 }}
													animate={{ scale: 1 }}
													transition={getFeedbackTransition(reduceMotion)}
													className="inline-block bg-tangerine text-cream font-label text-[10px] font-black uppercase px-2 py-0.5 border border-ink"
												>
													{tab.badge}
												</motion.span>
											)}
											<span className="font-label text-ink text-xs font-bold uppercase">
												{tab.label}
											</span>
											<span className="font-body text-xs">{tab.hint}</span>
										</motion.button>
									))}
								</div>
							</fieldset>

							{/* Payment Panels */}
							<motion.div
								initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
								animate={{ opacity: 1, y: 0 }}
								transition={getSceneTransition(reduceMotion)}
							>
								{method === 'card' && (
									<CardPaymentPanel
										locale={locale}
										cardNumber={cardNumber}
										setCardNumber={setCardNumber}
										cardName={cardName}
										setCardName={setCardName}
										cardExpiry={cardExpiry}
										setCardExpiry={setCardExpiry}
										cardCvv={cardCvv}
										setCardCvv={setCardCvv}
										handleCardNumberChange={handleCardNumberChange}
										handleExpiryChange={handleExpiryChange}
										cardNumberRef={cardNumberRef}
										reduceMotion={reduceMotion}
										feedbackTransition={feedbackTransition}
									/>
								)}

								{method === 'transfer' && (
									<TransferPaymentPanel
										locale={locale}
										totalAmount={totalAmount}
										transferTotal={transferTotal}
										reduceMotion={reduceMotion}
										feedbackTransition={feedbackTransition}
									/>
								)}

								{method === 'wallet' && (
									<WalletPaymentPanel
										locale={locale}
										totalAmount={totalAmount}
										reduceMotion={reduceMotion}
										feedbackTransition={feedbackTransition}
									/>
								)}
							</motion.div>

							{/* Submit Button */}
							<motion.div
								initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
								animate={{ opacity: 1, y: 0 }}
								transition={getSceneTransition(reduceMotion)}
								className="border-ink mt-6 flex flex-col gap-2 border-t-[3px] pt-5"
							>
								<motion.button
									type="button"
									disabled
									aria-describedby="payment-submit-note"
									whileHover={reduceMotion ? undefined : { x: -2, y: -2 }}
									whileTap={reduceMotion ? undefined : { scale: 0.98 }}
									transition={feedbackTransition}
									className="font-label border-ink bg-ink text-cream shadow-pop-sm inline-flex min-h-14 w-full items-center justify-center gap-2 border-2 px-4 text-xs font-bold uppercase opacity-60"
								>
									{t('submit')}
									<ArrowRight aria-hidden="true" className="h-4 w-4" />
								</motion.button>
								<p id="payment-submit-note" className="font-body text-xs opacity-70 text-center">
									{t('submitNote')}
								</p>
							</motion.div>
						</div>
					</motion.div>

					{/* RIGHT: Order Summary (5 cols) - will be passed from parent */}
					<aside className="lg:col-span-5 flex flex-col gap-6" />
				</div>
			</div>
		</motion.section>
	);
}

interface CardPaymentPanelProps {
	locale: string;
	cardNumber: string;
	setCardNumber: (_val: string) => void;
	cardName: string;
	setCardName: (_val: string) => void;
	cardExpiry: string;
	setCardExpiry: (_val: string) => void;
	cardCvv: string;
	setCardCvv: (_val: string) => void;
	handleCardNumberChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
	handleExpiryChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
	cardNumberRef: React.RefObject<HTMLInputElement | null>;
	reduceMotion: boolean;
	feedbackTransition: ReturnType<typeof getFeedbackTransition>;
}

function CardPaymentPanel({
	locale: _locale,
	cardNumber,
	setCardNumber: _setCardNumber,
	cardName,
	setCardName,
	cardExpiry,
	setCardExpiry: _setCardExpiry,
	cardCvv,
	setCardCvv,
	handleCardNumberChange,
	handleExpiryChange,
	cardNumberRef,
	reduceMotion,
	feedbackTransition,
}: CardPaymentPanelProps) {
	const t = useTranslations('checkout.payment');

	const _formatCardNumber = (value: string) => {
		const digits = value.replace(/\D/g, '').substring(0, 16);
		const groups = digits.match(/.{1,4}/g)?.join(' ') || '';
		return groups;
	};

	const _formatExpiry = (value: string) => {
		const digits = value.replace(/\D/g, '').substring(0, 4);
		if (digits.length >= 2) {
			return digits.substring(0, 2) + '/' + digits.substring(2, 4);
		}
		return digits;
	};

	return (
		<div className="border-ink bg-cream shadow-pop border-[3px] p-6 space-y-4">
			<h3 className="font-label text-ink text-xs font-bold uppercase">{t('card.previewLabel')}</h3>

			{/* Card Preview */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
				animate={{ opacity: 1, y: 0 }}
				transition={getSceneTransition(reduceMotion)}
				className="relative max-w-xs mx-auto mb-6"
			>
				<div className="bg-gradient-to-br from-ink via-zinc-900 to-zinc-800 rounded-xl border-2 border-ink p-6 shadow-pop-lg aspect-[1.58/1]">
					<div className="flex justify-between items-start mb-4">
						<motion.span
							initial={reduceMotion ? undefined : { scale: 0 }}
							animate={{ scale: 1 }}
							transition={feedbackTransition}
							className="w-10 h-10 bg-cream/20 rounded-lg flex items-center justify-center"
						>
							<CreditCard aria-hidden="true" className="h-6 w-6 text-ink" />
						</motion.span>
						<motion.span
							initial={reduceMotion ? undefined : { scale: 0 }}
							animate={{ scale: 1 }}
							transition={feedbackTransition}
							className="w-10 h-10 bg-tangerine/20 rounded-lg flex items-center justify-center"
						>
							<motion.svg
								className="h-6 w-6 text-cream"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
							>
								<rect x="2" y="5" width="20" height="14" rx="2" />
								<line x1="2" x2="22" y1="10" y2="10" />
								<circle cx="7" cy="15" r="1.5" fill="currentColor" />
								<path d="M14 13l4 4m0-4l-4 4" />
							</motion.svg>
						</motion.span>
					</div>
					<div className="flex justify-between items-end mt-8">
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
							animate={{ opacity: 1, x: 0 }}
							transition={getSceneTransition(reduceMotion)}
						>
							<p className="font-label text-ink text-[10px] uppercase tracking-wider opacity-70">
								{t('card.number')}
							</p>
							<p className="font-display text-lg font-black text-cream tracking-widest font-mono">
								{cardNumber || '•••• •••• •••• ••••'}
							</p>
						</motion.div>
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
							animate={{ opacity: 1, x: 0 }}
							transition={getSceneTransition(reduceMotion)}
						>
							<p className="font-label text-ink text-[10px] uppercase tracking-wider opacity-70">
								{t('card.expiry')}
							</p>
							<p className="font-display text-lg font-black text-cream font-mono">
								{cardExpiry || 'MM/AA'}
							</p>
						</motion.div>
					</div>
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="absolute bottom-4 left-6 right-6 flex justify-between"
					>
						<p className="font-label text-cream text-[10px] uppercase tracking-wider opacity-80">
							{t('card.holder')}
						</p>
						<p className="font-label text-cream text-[10px] uppercase tracking-wider opacity-80">
							VISA
						</p>
					</motion.div>
				</div>
			</motion.div>

			{/* Card Form */}
			<div className="space-y-4">
				<div>
					<label
						htmlFor="card-number"
						className="font-label text-ink text-xs font-bold uppercase mb-2 flex items-center gap-2"
					>
						<CreditCard aria-hidden="true" className="text-tangerine h-5 w-5" />
						{t('card.number')}
					</label>
					<input
						ref={cardNumberRef}
						id="card-number"
						type="text"
						value={cardNumber}
						onChange={handleCardNumberChange}
						placeholder="•••• •••• •••• ••••"
						className="w-full bg-cream text-ink font-body text-base px-4 py-3.5 pr-20 border-ink border-[3px] shadow-pop-sm focus:bg-lemon/30 focus:border-tangerine focus:shadow-pop transition-all font-bold font-mono"
						maxLength={19}
						aria-describedby="card-number-hint"
					/>
					<p id="card-number-hint" className="font-body text-[11px] text-zinc-500 mt-1">
						{t('card.note')}
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<label
							htmlFor="card-name"
							className="font-label text-ink text-xs font-bold uppercase mb-2 flex items-center gap-2"
						>
							<CreditCard aria-hidden="true" className="text-tangerine h-5 w-5" />
							{t('card.name')}
						</label>
						<input
							id="card-name"
							type="text"
							value={cardName}
							onChange={(e) => setCardName(e.target.value.toUpperCase())}
							placeholder="TU NOMBRE COMPLETO"
							className="w-full bg-cream text-ink font-body text-base px-4 py-3.5 border-ink border-[3px] shadow-pop-sm focus:bg-lemon/30 focus:border-tangerine focus:shadow-pop transition-all font-bold text-uppercase"
						/>
					</div>

					<div>
						<label
							htmlFor="card-expiry"
							className="font-label text-ink text-xs font-bold uppercase mb-2 flex items-center gap-2"
						>
							<CreditCard aria-hidden="true" className="text-tangerine h-5 w-5" />
							{t('card.expiry')}
						</label>
						<div className="relative">
							<input
								id="card-expiry"
								type="text"
								value={cardExpiry}
								onChange={handleExpiryChange}
								placeholder="MM/AA"
								className="w-full bg-cream text-ink font-body text-base px-4 py-3.5 border-ink border-[3px] shadow-pop-sm focus:bg-lemon/30 focus:border-tangerine focus:shadow-pop transition-all font-bold font-mono text-center"
								maxLength={5}
							/>
						</div>
					</div>

					<div className="md:col-span-2">
						<label
							htmlFor="card-cvv"
							className="font-label text-ink text-xs font-bold uppercase mb-2 flex items-center gap-2"
						>
							<CreditCard aria-hidden="true" className="text-tangerine h-5 w-5" />
							CVV / CVC
						</label>
						<input
							id="card-cvv"
							type="password"
							value={cardCvv}
							onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').substring(0, 4))}
							placeholder="123"
							className="w-full max-w-xs bg-cream text-ink font-body text-base px-4 py-3.5 border-ink border-[3px] shadow-pop-sm focus:bg-lemon/30 focus:border-tangerine focus:shadow-pop transition-all font-bold font-mono text-center"
							maxLength={4}
						/>
					</div>
				</div>

				{/* Requirements Card */}
				<div className="bg-pink/10 border-ink border-[3px] p-4 shadow-pop space-y-2">
					<div className="flex items-center gap-2">
						<Check aria-hidden="true" className="h-5 w-5 text-aqua" />
						<h4 className="font-label text-xs uppercase tracking-wide font-black text-ink">
							{t('card.requirements')}
						</h4>
					</div>
					<p className="font-body text-[11px] leading-relaxed text-ink/90 ml-7">
						{t('card.requirementsNote')}
					</p>
				</div>
			</div>
		</div>
	);
}

interface TransferPaymentPanelProps {
	locale: string;
	totalAmount: number;
	transferTotal: number;
	reduceMotion: boolean;
	feedbackTransition: ReturnType<typeof getFeedbackTransition>;
}

function TransferPaymentPanel({
	locale: _locale,
	totalAmount,
	transferTotal,
	reduceMotion,
	feedbackTransition,
}: TransferPaymentPanelProps) {
	const t = useTranslations('checkout.payment');

	const formatPrice = (cents: number) => {
		return new Intl.NumberFormat('es-AR', {
			style: 'currency',
			currency: 'ARS',
			minimumFractionDigits: 0,
		}).format(cents / 100);
	};

	return (
		<motion.div
			initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
			animate={{ opacity: 1, y: 0 }}
			transition={getSceneTransition(reduceMotion)}
			className="border-ink bg-lemon shadow-pop border-[3px] p-6 space-y-4"
		>
			<div className="flex items-start gap-3">
				<motion.div
					initial={reduceMotion ? undefined : { scale: 0 }}
					animate={{ scale: 1 }}
					transition={feedbackTransition}
					className="w-12 h-12 bg-ink text-cream border-2 border-ink flex items-center justify-center font-black flex-shrink-0"
				>
					<Landmark aria-hidden="true" className="h-7 w-7" />
				</motion.div>
				<div>
					<h3 className="font-label text-xs uppercase tracking-wide font-black text-ink">
						{t('transfer.title')}
					</h3>
					<p className="font-body text-sm text-ink/90 mt-1">{t('transfer.description')}</p>
				</div>
			</div>

			<div className="bg-ink text-cream border-ink border-[3px] p-4 shadow-pop-sm space-y-2">
				<div className="flex items-center justify-between">
					<p className="font-body text-sm">{t('transfer.originalTotal')}</p>
					<p className="font-display text-lg font-black">{formatPrice(totalAmount)}</p>
				</div>
				<div className="flex items-center justify-between border-t-ink border-[2px] pt-2">
					<p className="font-label text-xs uppercase tracking-wide font-black">
						{t('transfer.discount')}
					</p>
					<p className="font-display text-lg font-black text-tangerine">-10%</p>
				</div>
				<div className="flex items-center justify-between border-t-ink border-[3px] pt-3">
					<p className="font-label text-xs uppercase tracking-wide font-black">
						{t('transfer.finalTotal')}
					</p>
					<p className="font-display text-2xl font-black">{formatPrice(transferTotal)}</p>
				</div>
			</div>

			<div className="border-ink bg-cream shadow-pop border-[3px] p-4 space-y-2">
				<h4 className="font-label text-xs uppercase tracking-wide font-black text-ink">
					{t('transfer.details')}
				</h4>
				<dl className="space-y-1 font-body text-sm text-ink">
					<div className="flex justify-between">
						<dt>{t('transfer.cbu')}</dt>
						<dd className="font-mono font-bold">0000003100040000000000</dd>
					</div>
					<div className="flex justify-between">
						<dt>{t('transfer.alias')}</dt>
						<dd className="font-mono font-bold">TRINO.BEAUTY</dd>
					</div>
					<div className="flex justify-between">
						<dt>{t('transfer.cuit')}</dt>
						<dd className="font-mono font-bold">30-12345678-9</dd>
					</div>
					<div className="flex justify-between">
						<dt>{t('transfer.reference')}</dt>
						<dd className="font-mono font-bold">
							ORD-#{new Date().toISOString().slice(0, 10).replace(/-/g, '')}
						</dd>
					</div>
				</dl>
				<p className="font-body text-[11px] text-zinc-600 mt-2">{t('transfer.note')}</p>
			</div>
		</motion.div>
	);
}

interface WalletPaymentPanelProps {
	locale: string;
	totalAmount: number;
	reduceMotion: boolean;
	feedbackTransition: ReturnType<typeof getFeedbackTransition>;
}

function WalletPaymentPanel({
	locale: _locale,
	totalAmount: _totalAmount,
	reduceMotion,
	feedbackTransition,
}: WalletPaymentPanelProps) {
	const t = useTranslations('checkout.payment');

	const _formatPrice = (cents: number) => {
		return new Intl.NumberFormat('es-AR', {
			style: 'currency',
			currency: 'ARS',
			minimumFractionDigits: 0,
		}).format(cents / 100);
	};

	return (
		<motion.div
			initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
			animate={{ opacity: 1, y: 0 }}
			transition={getSceneTransition(reduceMotion)}
			className="border-ink bg-cream shadow-pop border-[3px] p-6 space-y-4"
		>
			<div className="flex items-start gap-3">
				<motion.div
					initial={reduceMotion ? undefined : { scale: 0 }}
					animate={{ scale: 1 }}
					transition={feedbackTransition}
					className="w-12 h-12 bg-ink text-cream border-2 border-ink flex items-center justify-center font-black flex-shrink-0"
				>
					<Wallet aria-hidden="true" className="h-7 w-7" />
				</motion.div>
				<div>
					<h3 className="font-label text-xs uppercase tracking-wide font-black text-ink">
						{t('methods.wallet')}
					</h3>
					<p className="font-body text-sm text-ink/90 mt-1">{t('walletNote')}</p>
				</div>
			</div>

			<div className="bg-aqua/10 border-ink border-[3px] p-4 shadow-pop space-y-2">
				<h4 className="font-label text-xs uppercase tracking-wide font-black text-ink">
					{t('wallet.howItWorks')}
				</h4>
				<ol className="space-y-2 ml-6 list-decimal font-body text-sm text-ink">
					<li>{t('wallet.step1')}</li>
					<li>{t('wallet.step2')}</li>
					<li>{t('wallet.step3')}</li>
				</ol>
			</div>

			<motion.button
				type="button"
				whileHover={reduceMotion ? undefined : { x: -2, y: -2 }}
				whileTap={reduceMotion ? undefined : { scale: 0.98 }}
				transition={feedbackTransition}
				className="w-full bg-tangerine text-cream border-ink border-[3px] py-3.5 px-6 text-base font-bold uppercase tracking-wider shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-pop-lg active:translate-x-0 active:translate-y-0 active:shadow-none transition-all flex items-center justify-center gap-2 font-black cursor-pointer rounded-none"
			>
				<Wallet aria-hidden="true" className="h-5 w-5" />
				<span>{t('wallet.openApp')}</span>
				<ArrowRight aria-hidden="true" className="h-5 w-5" />
			</motion.button>
		</motion.div>
	);
}

interface CheckoutPaymentRejectedProps {
	locale: string;
	totalAmount: number;
}

// eslint-disable-next-line complexity -- design-driven conditional copy/styling; extracting helpers would scatter the section. ticket: lint/design-branching
function CheckoutPaymentRejected({ locale: _locale, totalAmount }: CheckoutPaymentRejectedProps) {
	const t = useTranslations('checkout.rejected');
	const reduceMotion = useReducedMotion() ?? false;
	const feedbackTransition = getFeedbackTransition(reduceMotion);

	const formatPrice = (cents: number) => {
		return new Intl.NumberFormat('es-AR', {
			style: 'currency',
			currency: 'ARS',
			minimumFractionDigits: 0,
		}).format(cents / 100);
	};

	const transferTotal = Math.round(totalAmount * 0.9);

	return (
		<motion.section
			initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={getSceneTransition(reduceMotion)}
			className="w-full px-4 py-8"
			aria-labelledby="checkout-rejected-title"
		>
			<div className="max-w-7xl mx-auto">
				<div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
					{/* LEFT: Error & Actions (8 cols) */}
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
						animate={{ opacity: 1, x: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="lg:col-span-8 flex flex-col gap-6"
					>
						{/* Primary Rejection Card */}
						<div className="bg-cream border-ink border-[4px] shadow-pop-xl p-6 md:p-8 relative overflow-hidden">
							<div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 border-b-ink border-[3px] pb-6 mb-6">
								<motion.div
									initial={reduceMotion ? undefined : { scale: 0 }}
									animate={{ scale: 1 }}
									transition={feedbackTransition}
									className="relative w-20 h-20 bg-tangerine border-3 border-ink shadow-pop flex-shrink-0 flex items-center justify-center"
								>
									<motion.svg
										initial={reduceMotion ? undefined : { rotate: -180 }}
										animate={{ rotate: 0 }}
										transition={feedbackTransition}
										className="w-12 h-12 text-cream"
										fill="none"
										stroke="currentColor"
										strokeWidth="2.5"
										viewBox="0 0 24 24"
									>
										<rect
											x="2"
											y="5"
											width="20"
											height="14"
											rx="2"
											stroke="currentColor"
											strokeWidth="2.5"
										/>
										<line x1="2" x2="22" y1="10" y2="10" stroke="currentColor" strokeWidth="2.5" />
										<circle cx="7" cy="15" r="1.5" fill="currentColor" />
										<path
											d="M14 13l4 4m0-4l-4 4"
											stroke="currentColor"
											strokeWidth="2.5"
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
									</motion.svg>
									<div className="absolute -top-2 -right-2 bg-lemon text-ink border-2 border-ink w-7 h-7 flex items-center justify-center font-label text-sm font-black shadow-pop">
										!
									</div>
								</motion.div>
								<div className="flex-1">
									<motion.span
										initial={reduceMotion ? undefined : { scale: 0 }}
										animate={{ scale: 1 }}
										transition={feedbackTransition}
										className="inline-block bg-tangerine text-cream font-label text-xs font-black uppercase px-2 py-0.5 border-2 border-ink mb-1"
									>
										{t('hero.badge')}
									</motion.span>
									<motion.h1
										initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
										animate={{ opacity: 1, y: 0 }}
										transition={getSceneTransition(reduceMotion)}
										className="font-title text-xl md:text-2xl uppercase font-black text-ink leading-none tracking-tight"
									>
										{t('hero.title')}
									</motion.h1>
									<motion.p
										initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
										animate={{ opacity: 1, y: 0 }}
										transition={getSceneTransition(reduceMotion)}
										className="font-body text-sm text-zinc-600 mt-2"
									>
										{t('hero.description')}
									</motion.p>
								</div>
							</div>

							{/* Gateway Diagnostics */}
							<motion.div
								initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
								animate={{ opacity: 1, y: 0 }}
								transition={getSceneTransition(reduceMotion)}
								className="mt-6 bg-lemon/10 border-ink border-[3px] p-4 shadow-pop"
							>
								<p className="font-label text-sm text-ink uppercase font-bold flex items-center gap-1.5 mb-1.5">
									<AlertCircle aria-hidden="true" className="text-lg text-tangerine" />
									{t('details.gatewayTitle')}
								</p>
								<p className="font-body text-sm text-zinc-700 leading-relaxed font-semibold">
									{t('details.gatewayDescription')}
								</p>
								<div className="mt-3 pt-3 border-t-ink border-[2px] flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-600">
									<span className="bg-cream px-2 py-0.5 border border-ink font-bold">
										{t('details.errorCode')}
									</span>
									<span className="bg-cream px-2 py-0.5 border border-ink font-bold">
										{t('details.transactionId')}
									</span>
									<span className="bg-cream px-2 py-0.5 border border-ink font-bold">
										{t('details.gateway')}
									</span>
								</div>
							</motion.div>

							{/* Quick Solutions Selector */}
							<motion.div
								initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
								animate={{ opacity: 1, y: 0 }}
								transition={getSceneTransition(reduceMotion)}
								className="mt-8"
							>
								<h2 className="font-label text-ink uppercase font-black text-lg mb-4 flex items-center gap-2">
									<span className="w-3 h-3 bg-tangerine border border-ink inline-block" />
									{t('solutions.title')}
								</h2>

								{/* Option 1: Retry Card */}
								<motion.div
									initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
									animate={{ opacity: 1, x: 0 }}
									transition={getSceneTransition(reduceMotion)}
									className="border-ink bg-cream shadow-pop border-[3px] p-5 mb-4"
								>
									<div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
										<div className="flex-1">
											<div className="flex items-center gap-2">
												<motion.span
													initial={reduceMotion ? undefined : { scale: 0 }}
													animate={{ scale: 1 }}
													transition={feedbackTransition}
													className="font-label text-sm font-black text-ink uppercase"
												>
													OPCIÓN 01
												</motion.span>
												<motion.span
													initial={reduceMotion ? undefined : { scale: 0 }}
													animate={{ scale: 1 }}
													transition={feedbackTransition}
													className="text-xs font-label bg-lemon text-ink px-2 py-0.5 border border-ink font-black"
												>
													{t('solutions.option1.badge')}
												</motion.span>
											</div>
											<motion.h3
												initial={reduceMotion ? undefined : { opacity: 0, y: 4 }}
												animate={{ opacity: 1, y: 0 }}
												transition={getSceneTransition(reduceMotion)}
												className="font-label text-base text-ink uppercase font-black mt-1"
											>
												{t('solutions.option1.title')}
											</motion.h3>
											<motion.p
												initial={reduceMotion ? undefined : { opacity: 0, y: 4 }}
												animate={{ opacity: 1, y: 0 }}
												transition={getSceneTransition(reduceMotion)}
												className="font-body text-sm text-zinc-600 mt-0.5"
											>
												{t('solutions.option1.description')}
											</motion.p>
										</div>
										<motion.button
											type="button"
											whileHover={reduceMotion ? undefined : { x: -2, y: -2 }}
											whileTap={reduceMotion ? undefined : { scale: 0.98 }}
											transition={feedbackTransition}
											className="bg-tangerine hover:bg-tangerine/90 text-cream border-ink border-[3px] px-5 py-3 font-label-lg uppercase tracking-wider shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
										>
											<CreditCard aria-hidden="true" className="h-5 w-5" />
											{t('solutions.option1.cta')}
										</motion.button>
									</div>
									{/* Inline retry form */}
									<motion.div
										initial={reduceMotion ? undefined : { opacity: 0, height: 0 }}
										animate={{ opacity: 1, height: 'auto' }}
										transition={getSceneTransition(reduceMotion)}
										className="mt-4 pt-4 border-t-ink border-[2px] grid grid-cols-1 md:grid-cols-3 gap-3"
									>
										<div className="md:col-span-2">
											<label className="block font-label text-xs uppercase text-ink font-bold mb-1">
												Número de tarjeta nuevo o reingreso
											</label>
											<input
												type="text"
												placeholder="•••• •••• •••• ••••"
												className="w-full bg-cream border-ink border-[2px] px-3 py-2 text-sm font-mono focus:outline-none focus:shadow-pop"
											/>
										</div>
										<div>
											<label className="block font-label text-xs uppercase text-ink font-bold mb-1">
												Código Seg. (CVV)
											</label>
											<div className="flex gap-2">
												<input
													type="password"
													maxLength={4}
													placeholder="123"
													className="w-full bg-cream border-ink border-[2px] px-3 py-2 text-sm font-mono text-center focus:outline-none focus:shadow-pop"
												/>
												<motion.button
													type="button"
													whileHover={reduceMotion ? undefined : { scale: 1.02 }}
													whileTap={reduceMotion ? undefined : { scale: 0.98 }}
													transition={feedbackTransition}
													className="bg-ink text-cream px-3 py-2 text-xs font-label uppercase border-ink border-[2px]"
												>
													OK
												</motion.button>
											</div>
										</div>
									</motion.div>
								</motion.div>

								{/* Option 2: Transfer (10% OFF) */}
								<motion.div
									initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
									animate={{ opacity: 1, x: 0 }}
									transition={getSceneTransition(reduceMotion)}
									className="border-ink bg-lemon shadow-pop border-[3px] p-5 mb-4"
								>
									<div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
										<div className="flex-1">
											<div className="flex items-center gap-2">
												<motion.span
													initial={reduceMotion ? undefined : { scale: 0 }}
													animate={{ scale: 1 }}
													transition={feedbackTransition}
													className="font-label text-sm font-black text-ink uppercase"
												>
													OPCIÓN 02 · 10% OFF EXTRA
												</motion.span>
												<motion.span
													initial={reduceMotion ? undefined : { scale: 0 }}
													animate={{ scale: 1 }}
													transition={feedbackTransition}
													className="text-xs font-label bg-aqua text-ink px-2 py-0.5 border border-ink font-black"
												>
													{t('solutions.option2.badge')}
												</motion.span>
											</div>
											<motion.h3
												initial={reduceMotion ? undefined : { opacity: 0, y: 4 }}
												animate={{ opacity: 1, y: 0 }}
												transition={getSceneTransition(reduceMotion)}
												className="font-label text-base text-ink uppercase font-black mt-1"
											>
												{t('solutions.option2.title')}
											</motion.h3>
											<motion.p
												initial={reduceMotion ? undefined : { opacity: 0, y: 4 }}
												animate={{ opacity: 1, y: 0 }}
												transition={getSceneTransition(reduceMotion)}
												className="font-body text-sm text-zinc-700 font-semibold mt-1"
											>
												{t('solutions.option2.description', { amount: formatPrice(transferTotal) })}
											</motion.p>
										</div>
										<motion.button
											type="button"
											whileHover={reduceMotion ? undefined : { x: -2, y: -2 }}
											whileTap={reduceMotion ? undefined : { scale: 0.98 }}
											transition={feedbackTransition}
											className="bg-ink hover:bg-tangerine text-cream hover:text-ink border-ink border-[3px] px-5 py-3 font-label-lg uppercase tracking-wider shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
										>
											{t('solutions.option2.cta')}
											<ArrowRight aria-hidden="true" className="h-5 w-5" />
										</motion.button>
									</div>
								</motion.div>

								{/* Option 3: Mercado Pago */}
								<motion.div
									initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
									animate={{ opacity: 1, y: 0 }}
									transition={getSceneTransition(reduceMotion)}
									className="border-ink bg-cream shadow-pop border-[3px] p-5"
								>
									<div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
										<div className="flex-1">
											<div className="flex items-center gap-2">
												<motion.span
													initial={reduceMotion ? undefined : { scale: 0 }}
													animate={{ scale: 1 }}
													transition={feedbackTransition}
													className="font-label text-sm font-black text-ink uppercase"
												>
													OPCIÓN 03
												</motion.span>
												<motion.span
													initial={reduceMotion ? undefined : { scale: 0 }}
													animate={{ scale: 1 }}
													transition={feedbackTransition}
													className="text-xs font-label bg-lemon text-ink px-2 py-0.5 border border-ink font-black"
												>
													{t('solutions.option3.badge')}
												</motion.span>
											</div>
											<motion.h3
												initial={reduceMotion ? undefined : { opacity: 0, y: 4 }}
												animate={{ opacity: 1, y: 0 }}
												transition={getSceneTransition(reduceMotion)}
												className="font-label text-base text-ink uppercase font-black mt-1"
											>
												{t('solutions.option3.title')}
											</motion.h3>
											<motion.p
												initial={reduceMotion ? undefined : { opacity: 0, y: 4 }}
												animate={{ opacity: 1, y: 0 }}
												transition={getSceneTransition(reduceMotion)}
												className="font-body text-sm text-zinc-600 mt-0.5"
											>
												{t('solutions.option3.description')}
											</motion.p>
										</div>
										<motion.button
											type="button"
											whileHover={reduceMotion ? undefined : { x: -2, y: -2 }}
											whileTap={reduceMotion ? undefined : { scale: 0.98 }}
											transition={feedbackTransition}
											className="bg-aqua hover:bg-aqua/90 text-ink border-ink border-[3px] px-5 py-3 font-label-lg uppercase tracking-wider shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
										>
											<Wallet aria-hidden="true" className="h-5 w-5" />
											{t('solutions.option3.cta')}
										</motion.button>
									</div>
								</motion.div>
							</motion.div>

							{/* Support */}
							<motion.div
								initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
								animate={{ opacity: 1, y: 0 }}
								transition={getSceneTransition(reduceMotion)}
								className="mt-8 border-ink bg-lemon border-[3px] p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-pop"
							>
								<div className="flex items-center gap-4">
									<motion.div
										initial={reduceMotion ? undefined : { scale: 0 }}
										animate={{ scale: 1 }}
										transition={feedbackTransition}
										className="w-10 h-10 bg-ink text-cream border-2 border-ink flex items-center justify-center font-bold"
									>
										<AlertCircle aria-hidden="true" className="h-6 w-6" />
									</motion.div>
									<div>
										<p className="font-label text-ink uppercase font-black text-sm">
											{t('support.title')}
										</p>
										<p className="font-body text-sm text-zinc-700">{t('support.description')}</p>
									</div>
								</div>
								<motion.button
									type="button"
									whileHover={reduceMotion ? undefined : { x: -2, y: -2 }}
									whileTap={reduceMotion ? undefined : { scale: 0.98 }}
									transition={feedbackTransition}
									className="bg-ink hover:bg-tangerine text-cream hover:text-ink border-ink border-[3px] px-5 py-3 font-label-lg uppercase tracking-wider shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
								>
									{t('support.cta')}
									<ArrowRight aria-hidden="true" className="h-5 w-5" />
								</motion.button>
							</motion.div>
						</div>
					</motion.div>

					{/* RIGHT: Order Summary (4 cols) - placeholder */}
					<aside className="lg:col-span-4 flex flex-col gap-6" />
				</div>
			</div>
		</motion.section>
	);
}
