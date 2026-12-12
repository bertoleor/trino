/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';
import {
	ArrowUpRight,
	Clock,
	CreditCard,
	Hash,
	MapPin,
	Package,
	RotateCcw,
	Truck,
} from 'lucide-react';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';
import { getFeedbackTransition, getSceneTransition } from '@/lib/motion-constants';

import Image from 'next/image';
import { useTranslations } from 'next-intl';

const _BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);

interface OrderItem {
	id: string;
	name: string;
	price: number; // in cents
	quantity: number;
	imageUrl?: string;
	variant?: string;
	brand?: string;
}

interface CheckoutConfirmationDetailsProps {
	locale: string;
	items: OrderItem[];
	total: number;
	deliveryAddress: string;
	deliveryMethod: string;
	deliveryDate: string;
	trackingNumber?: string;
	paymentMethod: string;
	paymentDetails?: string;
}

export function CheckoutConfirmationDetails({
	locale: _locale,
	items,
	total,
	deliveryAddress,
	deliveryMethod,
	deliveryDate,
	trackingNumber,
	paymentMethod,
	paymentDetails,
}: CheckoutConfirmationDetailsProps) {
	const t = useTranslations('checkout.confirmation');
	const reduceMotion = useReducedMotion() ?? false;
	const _feedbackTransition = getFeedbackTransition(reduceMotion);

	const _formatPrice = (cents: number) => {
		return new Intl.NumberFormat('es-AR', {
			style: 'currency',
			currency: 'ARS',
			minimumFractionDigits: 0,
		}).format(cents / 100);
	};

	const _subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

	return (
		<motion.section
			initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={getSceneTransition(reduceMotion)}
			className="w-full px-4 py-8"
		>
			<div className="max-w-7xl mx-auto">
				<div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
					{/* LEFT: Order Details (8 cols) */}
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
						animate={{ opacity: 1, x: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="lg:col-span-8 flex flex-col gap-6"
					>
						{/* Order Contents */}
						<div className="bg-cream border-ink border-[3px] shadow-pop p-6">
							<h2 className="font-title text-xl font-bold uppercase text-ink mb-4 flex items-center gap-2">
								<Package aria-hidden="true" className="h-6 w-6" />
								{t('details.title', { count: items.length })}
							</h2>
							<div className="space-y-3">
								{items.map((item, index) => (
									<motion.div
										key={item.id}
										initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ ...getSceneTransition(reduceMotion), delay: index * 0.08 }}
										className="border-ink bg-cream flex gap-3 border-2 p-3"
									>
										<div className="border-ink bg-cream relative h-16 w-16 shrink-0 overflow-hidden border-2">
											{item.imageUrl ? (
												<Image
													width={64}
													height={64}
													src={item.imageUrl}
													alt={item.name}
													className="w-full h-full object-cover"
												/>
											) : (
												<div className="w-full h-full bg-ink/10 flex items-center justify-center">
													<Hash aria-hidden="true" className="h-8 w-8 text-ink/30" />
												</div>
											)}
										</div>
										<div className="min-w-0 flex-1">
											<p className="font-display truncate text-sm font-semibold text-ink">
												{item.name}
											</p>
											{item.variant && (
												<p className="font-label text-ink truncate text-[11px] font-bold uppercase">
													{item.variant}
												</p>
											)}
											{item.brand && (
												<p className="font-body text-[11px] text-zinc-500 font-medium">
													{item.brand}
												</p>
											)}
											<div className="font-label mt-1 flex items-center justify-between gap-2 text-[11px] font-bold">
												<span>{t('details.quantity', { quantity: item.quantity })}</span>
												<data
													value={(item.price * item.quantity) / 100}
													className="font-display text-sm"
												>
													{formatPrice(item.price * item.quantity)}
												</data>
											</div>
										</div>
									</motion.div>
								))}
							</div>
						</div>

						{/* Delivery Info */}
						<div className="bg-cream border-ink border-[3px] shadow-pop p-6 space-y-4">
							<h2 className="font-title text-xl font-bold uppercase text-ink flex items-center gap-2">
								<Truck aria-hidden="true" className="h-6 w-6" />
								{t('delivery.title')}
							</h2>

							<div className="bg-ink/5 border-ink border-[2px] p-4 space-y-3">
								<div className="flex items-start gap-3">
									<div className="w-10 h-10 bg-aqua/20 border-ink border-[2px] flex items-center justify-center flex-shrink-0">
										<MapPin aria-hidden="true" className="h-5 w-5 text-aqua" />
									</div>
									<div>
										<p className="font-label text-xs uppercase tracking-wide font-black text-ink">
											{t('delivery.address')}
										</p>
										<p className="font-body text-sm text-zinc-700 font-semibold">
											{deliveryAddress}
										</p>
									</div>
								</div>

								<div className="flex items-start gap-3">
									<div className="w-10 h-10 bg-lemon/20 border-ink border-[2px] flex items-center justify-center flex-shrink-0">
										<Truck aria-hidden="true" className="h-5 w-5 text-tangerine" />
									</div>
									<div>
										<p className="font-label text-xs uppercase tracking-wide font-black text-ink">
											{t('delivery.method')}
										</p>
										<p className="font-body text-sm text-zinc-700 font-semibold">
											{deliveryMethod}
										</p>
									</div>
								</div>

								<div className="flex items-start gap-3">
									<div className="w-10 h-10 bg-pink/20 border-ink border-[2px] flex items-center justify-center flex-shrink-0">
										<Clock aria-hidden="true" className="h-5 w-5 text-pink" />
									</div>
									<div>
										<p className="font-label text-xs uppercase tracking-wide font-black text-ink">
											{t('delivery.estimatedDate')}
										</p>
										<p className="font-body text-sm text-zinc-700 font-semibold">{deliveryDate}</p>
									</div>
								</div>

								{trackingNumber && (
									<div className="flex items-center gap-3 pt-2 border-t-ink border-[2px]">
										<div className="w-10 h-10 bg-cobalt/20 border-ink border-[2px] flex items-center justify-center flex-shrink-0">
											<Hash aria-hidden="true" className="h-5 w-5 text-cobalt" />
										</div>
										<div>
											<p className="font-label text-xs uppercase tracking-wide font-black text-ink">
												{t('delivery.tracking')}
											</p>
											<div className="flex items-center gap-2">
												<code className="font-mono text-sm font-bold text-ink bg-cream border-ink border-[2px] px-3 py-1.5">
													{trackingNumber}
												</code>
												<button
													type="button"
													className="text-xs font-label text-tangerine hover:underline flex items-center gap-1"
												>
													<ArrowUpRight aria-hidden="true" className="h-3 w-3" />
													{t('delivery.copyTracking')}
												</button>
											</div>
										</div>
									</div>
								)}
							</div>
						</div>

						{/* Payment Info */}
						<div className="bg-cream border-ink border-[3px] shadow-pop p-6">
							<h2 className="font-title text-xl font-bold uppercase text-ink flex items-center gap-2 mb-4">
								<CreditCard aria-hidden="true" className="h-6 w-6" />
								{t('payment.title')}
							</h2>
							<div className="bg-ink/5 border-ink border-[2px] p-4 space-y-2">
								<div className="flex justify-between">
									<p className="font-body text-sm text-zinc-600">{t('payment.method')}</p>
									<p className="font-display text-sm font-bold text-ink">{paymentMethod}</p>
								</div>
								{paymentDetails && (
									<div className="flex justify-between">
										<p className="font-body text-sm text-zinc-600">{t('payment.details')}</p>
										<p className="font-display text-sm font-bold text-ink">{paymentDetails}</p>
									</div>
								)}
								<div className="flex justify-between pt-2 border-t-ink border-[2px]">
									<p className="font-label text-xs uppercase tracking-wide font-black text-ink">
										{t('payment.totalPaid')}
									</p>
									<p className="font-display text-xl font-bold text-ink">{formatPrice(total)}</p>
								</div>
							</div>
						</div>

						{/* Social Share */}
						<div className="bg-cream border-ink border-[3px] shadow-pop p-6 space-y-4">
							<h2 className="font-title text-xl font-bold uppercase text-ink flex items-center gap-2">
								<Hash aria-hidden="true" className="h-6 w-6" />
								{t('share.title')}
							</h2>
							<p className="font-body text-sm text-zinc-600">{t('share.description')}</p>
							<div className="flex flex-wrap gap-3">
								<motion.button
									type="button"
									whileHover={reduceMotion ? undefined : { x: -2, y: -2 }}
									whileTap={reduceMotion ? undefined : { scale: 0.98 }}
									transition={getFeedbackTransition(reduceMotion)}
									className="bg-ink text-cream border-ink border-[2px] px-4 py-2 font-label text-xs uppercase font-bold shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all flex items-center gap-2"
								>
									<Hash aria-hidden="true" className="h-4 w-4" />
									{t('share.hashtag')}
								</motion.button>
								<motion.button
									type="button"
									whileHover={reduceMotion ? undefined : { x: -2, y: -2 }}
									whileTap={reduceMotion ? undefined : { scale: 0.98 }}
									transition={getFeedbackTransition(reduceMotion)}
									className="bg-aqua text-ink border-ink border-[2px] px-4 py-2 font-label text-xs uppercase font-bold shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all flex items-center gap-2"
								>
									<RotateCcw aria-hidden="true" className="h-4 w-4" />
									{t('share.referral')}
								</motion.button>
							</div>
						</div>
					</motion.div>

					{/* RIGHT: Order Summary (4 cols) - placeholder */}
					<aside className="lg:col-span-4 flex flex-col gap-6" />
				</div>
			</div>
		</motion.section>
	);
}

function formatPrice(cents: number): string {
	return new Intl.NumberFormat('es-AR', {
		style: 'currency',
		currency: 'ARS',
		minimumFractionDigits: 0,
	}).format(cents / 100);
}
