'use client';
import {
	ArrowRight,
	Gift,
	Home,
	Lock,
	Mail,
	Map,
	MapPin,
	Package,
	Phone,
	Shield,
	Sparkles,
	Tag,
	Ticket,
	User,
} from 'lucide-react';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';
import { getFeedbackTransition, getSceneTransition } from '@/lib/motion-constants';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

const BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);
const FEEDBACK_DURATION = 0.16;

interface MotivoOption {
	value: string;
	label: string;
}

const MOTIVO_OPTIONS = [
	{ value: 'pedido', label: 'Consulta sobre el estado de mi pedido' },
	{ value: 'tono', label: 'Ayuda de una MUA para elegir mi tono ideal' },
	{ value: 'ingredientes', label: 'Dudas sobre ingredientes, fórmulas y Refill' },
	{ value: 'cambio', label: 'Garantía de cambio gratis de producto' },
	{ value: 'colab', label: 'Colaboración de contenido / Prensa / PRO' },
	{ value: 'otro', label: 'Otro asunto' },
];

export function CheckoutStep1Form({ locale }: { locale: string }) {
	const t = useTranslations('checkoutStep1');
	const reduceMotion = useReducedMotion() ?? false;
	const feedbackTransition = getFeedbackTransition(reduceMotion);

	return (
		<>
			{/* Stepper Banner */}
			<section className="w-full max-w-7xl mx-auto px-4 pt-8 pb-4">
				<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
					{/* Paso 1: Active */}
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="p-4 bg-pink border-ink border-[3px] shadow-pop flex items-center justify-between relative rounded-none"
					>
						<div className="flex items-center gap-3 relative z-10">
							<div className="w-9 h-9 bg-ink text-cream border-ink border-[2px] flex items-center justify-center font-display text-sm rounded-none">
								01
							</div>
							<div>
								<p className="text-[0.65rem] font-label font-black tracking-widest text-ink uppercase">
									{t('stepper.step1')}
								</p>
								<p className="text-[0.95rem] font-display font-black uppercase leading-tight mt-0.5 text-ink">
									{t('stepper.step1Title')}
								</p>
							</div>
						</div>
						<span className="inline-flex px-2 py-0.5 bg-lemon text-ink border-ink border-[2px] text-[0.7rem] font-label tracking-wider uppercase font-bold shadow-pop-sm rounded-none">
							{t('stepper.inProgress')}
						</span>
					</motion.div>

					{/* Paso 2: Inactive */}
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="p-4 bg-white border-ink border-[3px] shadow-pop opacity-80 flex items-center justify-between rounded-none"
					>
						<div className="flex items-center gap-3">
							<div className="w-9 h-9 bg-cream text-ink border-ink border-[2px] flex items-center justify-center font-display text-sm rounded-none">
								02
							</div>
							<div>
								<p className="text-[0.65rem] font-label font-black tracking-widest text-zinc-500 uppercase">
									{t('stepper.next')}
								</p>
								<p className="text-[0.95rem] font-display font-black uppercase leading-tight mt-0.5 text-ink">
									{t('stepper.step2Title')}
								</p>
							</div>
						</div>
						<span className=" text-[22px] text-ink">local_shipping</span>
					</motion.div>

					{/* Paso 3: Inactive */}
					<motion.div
						initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={getSceneTransition(reduceMotion)}
						className="p-4 bg-white border-ink border-[3px] shadow-pop opacity-80 flex items-center justify-between rounded-none"
					>
						<div className="flex items-center gap-3">
							<div className="w-9 h-9 bg-cream text-ink border-ink border-[2px] flex items-center justify-center font-display text-sm rounded-none">
								03
							</div>
							<div>
								<p className="text-[0.65rem] font-label font-black tracking-widest text-zinc-500 uppercase">
									{t('stepper.next')}
								</p>
								<p className="text-[0.95rem] font-display font-black uppercase leading-tight mt-0.5 text-ink">
									{t('stepper.step3Title')}
								</p>
							</div>
						</div>
					</motion.div>
				</div>
			</section>

			{/* Main Layout: 2 Columns */}
			<main className="w-full pb-16 px-4 max-w-7xl mx-auto">
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
					{/* LEFT: Form (7 cols) */}
					<div className="lg:col-span-7 bg-white border-ink border-[3px] p-6 sm:p-8 shadow-pop-lg rounded-none">
						<div className="pb-4 border-b-ink border-[3px] mb-6 flex flex-wrap items-center justify-between gap-2">
							<div>
								<span className="text-[0.7rem] font-label font-black text-zinc-500 uppercase tracking-wider">
									{t('form.autocompletado')}
								</span>
								<h1 className="text-2xl sm:text-3xl font-display font-black uppercase text-ink mt-0.5">
									{t('form.title')}
								</h1>
							</div>
							<span className="px-2.5 py-1 bg-aqua border-ink border-[2px] text-[0.7rem] font-label font-black uppercase text-ink shadow-pop-sm rounded-none">
								{t('form.autocompletado')}
							</span>
						</div>

						<form className="space-y-6">
							{/* Section 1: Contact */}
							<motion.div
								initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
								animate={{ opacity: 1, x: 0 }}
								transition={getSceneTransition(reduceMotion)}
								className="space-y-3"
							>
								<div className="flex items-center gap-2 pb-1 border-b-ink border-[2px]">
									<span className="w-5 h-5 bg-lemon border-ink border-[2px] flex items-center justify-center text-xs font-display font-black rounded-none">
										1
									</span>
									<h2 className="text-sm font-display font-black uppercase text-ink">
										{t('form.contactSection.number')}. {t('form.contactSection.title')}
									</h2>
								</div>
								<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
									<div>
										<label className="block text-xs font-label font-bold uppercase mb-1 text-ink">
											{t('form.contactSection.emailLabel')} <span className="text-orange">*</span>
										</label>
										<input
											className="w-full bg-cream border-ink border-[3px] px-3.5 py-2.5 text-sm font-medium text-ink focus:outline-none focus:shadow-pop rounded-none"
											placeholder={t('form.contactSection.emailPlaceholder')}
											required
											type="email"
										/>
									</div>
									<div>
										<label className="block text-xs font-label font-bold uppercase mb-1 text-ink">
											{t('form.contactSection.phoneLabel')} <span className="text-orange">*</span>
										</label>
										<input
											className="w-full bg-cream border-ink border-[3px] px-3.5 py-2.5 text-sm font-medium text-ink focus:outline-none focus:shadow-pop rounded-none"
											placeholder={t('form.contactSection.phonePlaceholder')}
											required
											type="tel"
										/>
									</div>
								</div>
							</motion.div>

							{/* Section 2: Destination */}
							<motion.div
								initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
								animate={{ opacity: 1, x: 0 }}
								transition={getSceneTransition(reduceMotion)}
								className="space-y-3"
							>
								<div className="flex items-center gap-2 pb-1 border-b-ink border-[2px]">
									<span className="w-5 h-5 bg-pink border-ink border-[2px] flex items-center justify-center text-xs font-display font-black rounded-none">
										2
									</span>
									<h2 className="text-sm font-display font-black uppercase text-ink">
										{t('form.destinationSection.number')}. {t('form.destinationSection.title')}
									</h2>
								</div>
								<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
									<div>
										<label className="block text-xs font-label font-bold uppercase mb-1 text-ink">
											{t('form.destinationSection.nameLabel')}{' '}
											<span className="text-orange">*</span>
										</label>
										<input
											className="w-full bg-cream border-ink border-[3px] px-3.5 py-2.5 text-sm font-medium text-ink focus:outline-none focus:shadow-pop rounded-none"
											placeholder={t('form.destinationSection.namePlaceholder')}
											required
											type="text"
										/>
									</div>
									<div>
										<label className="block text-xs font-label font-bold uppercase mb-1 text-ink">
											{t('form.destinationSection.addressLabel')}{' '}
											<span className="text-orange">*</span>
										</label>
										<input
											className="w-full bg-cream border-ink border-[3px] px-3.5 py-2.5 text-sm font-medium text-ink focus:outline-none focus:shadow-pop rounded-none"
											placeholder={t('form.destinationSection.addressPlaceholder')}
											required
											type="text"
										/>
									</div>
									<div>
										<label className="block text-xs font-label font-bold uppercase mb-1 text-ink">
											{t('form.destinationSection.betweenStreetsLabel')}{' '}
											<span className="text-orange">*</span>
										</label>
										<input
											className="w-full bg-cream border-ink border-[3px] px-3.5 py-2.5 text-sm font-medium text-ink focus:outline-none focus:shadow-pop rounded-none"
											placeholder={t('form.destinationSection.betweenStreetsPlaceholder')}
											required
											type="text"
										/>
									</div>
									<div>
										<label className="block text-xs font-label font-bold uppercase mb-1 text-ink">
											{t('form.destinationSection.neighborhoodLabel')}{' '}
											<span className="text-orange">*</span>
										</label>
										<input
											className="w-full bg-cream border-ink border-[3px] px-3.5 py-2.5 text-sm font-medium text-ink focus:outline-none focus:shadow-pop rounded-none"
											placeholder={t('form.destinationSection.neighborhoodPlaceholder')}
											required
											type="text"
										/>
									</div>
									<div>
										<label className="block text-xs font-label font-bold uppercase mb-1 text-ink">
											{t('form.destinationSection.zipLabel')} <span className="text-orange">*</span>
										</label>
										<input
											className="w-full bg-cream border-ink border-[3px] px-3.5 py-2.5 text-sm font-medium text-ink focus:outline-none focus:shadow-pop rounded-none"
											placeholder={t('form.destinationSection.zipPlaceholder')}
											required
											type="text"
										/>
									</div>
									<div>
										<label className="block text-xs font-label font-bold uppercase mb-1 text-ink">
											{t('form.destinationSection.referenceLabel')}
										</label>
										<input
											className="w-full bg-cream border-ink border-[3px] px-3.5 py-2.5 text-sm font-medium text-ink focus:outline-none focus:shadow-pop rounded-none"
											placeholder={t('form.destinationSection.referencePlaceholder')}
											type="text"
										/>
									</div>
								</div>
							</motion.div>

							{/* Submit */}
							<motion.button
								type="submit"
								initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
								animate={{ opacity: 1, y: 0 }}
								transition={getSceneTransition(reduceMotion)}
								whileHover={reduceMotion ? undefined : { x: -2, y: -2 }}
								whileTap={reduceMotion ? undefined : { scale: 0.98 }}
								className="w-full py-4 px-6 bg-orange hover:bg-orange/90 text-cream border-ink border-[3px] rounded-xl font-label text-lg font-bold uppercase tracking-wide shadow-pop hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-pop-lg active:translate-x-1 active:translate-y-1 active:shadow-pop-sm transition-all flex items-center justify-center gap-3 mt-4"
							>
								<span>CONTINUAR A SELECCIÓN DE ENVÍO →</span>
								<ArrowRight aria-hidden="true" className="h-5 w-5" />
							</motion.button>
						</form>
					</div>

					{/* RIGHT: Order Summary (5 cols) */}
					<aside className="lg:col-span-5 flex flex-col gap-6">
						{/* ORDER SUMMARY BOX */}
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
							animate={{ opacity: 1, x: 0 }}
							transition={getSceneTransition(reduceMotion)}
							className="bg-white border-ink border-[3px] p-6 shadow-pop-lg rounded-none"
						>
							<div className="flex items-center justify-between pb-3 border-b-ink border-[3px] mb-4">
								<div>
									<span className="text-[0.7rem] font-black text-zinc-500 uppercase tracking-wider">
										BOLSA DE COMPRA
									</span>
									<h2 className="text-xl uppercase text-ink font-black font-display">
										Tu Pedido (2 items)
									</h2>
								</div>
								<span className="bg-pink text-ink font-display text-sm font-bold uppercase px-3 py-1 border-ink border-[2px]">
									DESPACHO HOY
								</span>
							</div>

							<div className="space-y-4 pb-4 border-b-ink border-[3px]">
								<div className="flex gap-3">
									<div className="w-20 h-20 bg-cream border-ink border-[2px] p-1.5 flex-shrink-0 relative overflow-hidden rounded-none">
										<img
											alt="Tower 28 ShineOn Jelly Lip Gloss"
											src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0Vpdol51ZzqzD8IMhMPQzmGX8W4AFgYZe4df-MjLvu7qdDKO-ovwlMcluerEnnk97ULCisryjp36sXTkmkj7Qh_g5YLFKq09hKpKqnA6ameNZb3NFVItik6GmffhSjGq8DG7PkOBe-Fz7hBu9wFlT3F3hGl3busIzsp12MHHn2jhay9gj_4-zC2G0iRp7GWODxc-9yACe38pfrtM2XjYH9AYSDteuV2p1MY8CXX8J"
											className="w-full h-full object-cover"
										/>
										<span className="absolute top-0 right-0 bg-ink text-lemon font-black text-[0.6rem] px-1 border-b border-l border-ink">
											x1
										</span>
									</div>
									<div className="flex-1 flex flex-col justify-between">
										<div>
											<div className="flex items-baseline justify-between gap-2">
												<h3 className="font-display text-sm font-bold text-ink truncate">
													Tower 28 ShineOn Jelly Lip Gloss
												</h3>
												<span className="font-display text-sm font-bold text-ink whitespace-nowrap">
													$34.500 ARS
												</span>
											</div>
											<p className="font-body text-xs text-zinc-600 mt-0.5">
												Tono: Pistachio (Translúcido)
											</p>
											<div className="flex items-center gap-2 mt-2">
												<span className="inline-flex items-center gap-1.5 bg-cream border-ink border px-2 py-0.5 font-label text-xs font-bold uppercase">
													Tono: Pistachio
												</span>
											</div>
										</div>
										<div className="flex items-center justify-between pt-2 border-t border-zinc-200">
											<div className="flex items-center bg-cream border-ink border px-1 py-0.5 shadow-pop-sm">
												<button
													type="button"
													className="w-6 h-6 flex items-center justify-center font-bold text-ink hover:bg-lemon rounded"
												>
													-
												</button>
												<span className="w-6 text-center font-label text-xs font-bold text-ink">
													1
												</span>
												<button
													type="button"
													className="w-6 h-6 flex items-center justify-center font-bold text-ink hover:bg-lemon rounded"
												>
													+
												</button>
											</div>
											<div className="font-label text-sm font-black text-ink">
												$34.500 <span className="text-[10px] font-bold text-zinc-500">ARS</span>
											</div>
										</div>
									</div>
								</div>
								<div className="flex gap-3">
									<div className="w-20 h-20 bg-cream border-ink border-[2px] p-1.5 flex-shrink-0 relative overflow-hidden rounded-none">
										<img
											alt="Saie Dew Blush"
											className="w-full h-full object-cover"
											src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrzX0gHagQsuG4tZivDeXDdW3_INUtRh0SZ4uipzer0xE2WzBog-IiDdDpBXWD22Y8dC5ZJX1yqPwZurywYonpY2mvxvLH689b_jxrQKc-ncO_RQrlAKkxm15qW5YCC10aaGHUuMBJjgL4DKJ_q2-iGqRtMlBSsmXqj7pwkvJ48se8TBrHrYBJUOGWqkUFJjQ1kTcUD2Y1h7T_uR9TlULgY45i34Ll19gpxlg4-mKP"
										/>
										<span className="absolute top-0 right-0 bg-ink text-cream font-black text-[0.6rem] px-1 border-b border-l border-ink">
											x1
										</span>
									</div>
									<div className="flex-1 flex flex-col justify-between">
										<div>
											<div className="flex items-baseline justify-between gap-2">
												<h3 className="font-display text-sm font-bold text-ink truncate">
													Saie Dew Blush Liquid Flush
												</h3>
												<span className="font-display text-sm font-bold text-ink whitespace-nowrap">
													$42.000 ARS
												</span>
											</div>
											<p className="font-body text-xs text-zinc-600 mt-0.5">
												Tono: Poppy Coral (Warm Honey)
											</p>
											<div className="flex items-center gap-2 mt-2">
												<div className="flex items-center gap-1.5 bg-cream border-ink border px-2 py-0.5 font-label text-xs font-bold uppercase">
													<span
														className=" text-[18px] text-pink"
														style={{ fontVariationSettings: "'FILL' 1" }}
													>
														check_circle
													</span>
													<span>Match Tono 03</span>
												</div>
											</div>
										</div>
										<div className="flex items-center justify-between pt-2 border-t border-zinc-200">
											<div className="flex items-center bg-cream border-ink border px-1 py-0.5 shadow-pop-sm">
												<button
													type="button"
													className="w-6 h-6 flex items-center justify-center font-bold text-ink hover:bg-lemon rounded"
												>
													-
												</button>
												<span className="w-6 text-center font-label text-xs font-bold text-ink">
													1
												</span>
												<button
													type="button"
													className="w-6 h-6 flex items-center justify-center font-bold text-ink hover:bg-lemon rounded"
												>
													+
												</button>
											</div>
											<div className="font-label text-sm font-black text-ink">
												$42.000 <span className="text-[10px] font-bold text-zinc-500">ARS</span>
											</div>
										</div>
									</div>
								</div>

								{/* Free Shipping Progress */}
								<div className="bg-white border-ink border-[3px] p-4 rounded-none shadow-pop-sm space-y-2">
									<div className="flex items-center justify-between">
										<div className="flex items-center gap-2">
											<span className="text-orange text-lg font-bold" aria-hidden="true">
												⚡
											</span>
											<span className="font-label text-xs font-black uppercase tracking-wider text-ink">
												¡GENIAL! YA TENÉS ENVÍO GRATIS A DOMICILIO 🚀
											</span>
										</div>
									</div>
									<p className="font-body text-xs text-zinc-600">
										Superaste el mínimo de $45.000 ARS para envíos express bonificados a todo el
										país.
									</p>
									<div className="border-ink bg-cream rounded-full h-3 overflow-hidden border-[3px] p-[2px]">
										<div className="bg-aqua h-full rounded-full" style={{ width: '100%' }} />
									</div>
								</div>

								{/* Glow Points Redeemed */}
								<div className="bg-cream border-ink border-[3px] p-4 shadow-pop relative border-[3px] space-y-3">
									<div className="flex items-start justify-between gap-2">
										<div className="space-y-2">
											<span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lemon text-ink border-ink border-[3px] font-label text-[10px] font-black uppercase tracking-wider shadow-pop-sm">
												<Sparkles
													aria-hidden="true"
													className="h-3 w-3 text-ink"
													style={{ fontVariationSettings: "'FILL' 1" }}
												/>
												Beneficio Club Trino
											</span>
											<h4 className="font-display text-base font-bold text-ink">
												Canjeaste 450 Puntos Glow
											</h4>
											<p className="font-body text-xs text-zinc-600">
												Tenés un descuento exclusivo de $5.000 ARS en tu compra total.
											</p>
											<div className="pt-1 flex flex-wrap items-center gap-2">
												<span className="inline-flex items-center gap-1.5 bg-white border-ink border-[3px] px-3 py-1 rounded-full shadow-pop-sm">
													<span className="font-label text-xs font-black text-ink tracking-wider">
														GLOW-5000-SOFI
													</span>
													<span
														className=" text-sm text-aqua font-bold"
														style={{ fontVariationSettings: "'FILL' 1" }}
													>
														check_circle
													</span>
												</span>
												<span className="inline-flex items-center font-label text-xs font-bold text-ink bg-pink border-ink border-[3px] px-3 py-1 rounded-full shadow-pop-sm">
													-$5.000 ARS
												</span>
											</div>
										</div>
										<button className="font-display text-xs font-bold text-zinc-600 underline hover:text-ink transition-colors py-1">
											Quitar
										</button>
									</div>
								</div>

								{/* Gift */}
								<div className="border-ink bg-lemon shadow-pop flex items-center gap-3 rounded-none border-[3px] p-4">
									<div className="border-ink bg-white flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[3px]">
										<Gift aria-hidden="true" className="h-5 w-5 text-ink" />
									</div>
									<div>
										<span className="font-display text-xs font-bold uppercase text-ink block">
											Regalo por ser Glow Lover
										</span>
										<p className="font-body text-xs text-ink">
											1 Mini Glaze Sample sorpresa incluido sin cargo en tu paquete.
										</p>
									</div>
								</div>

								{/* Discount Code */}
								<div className="flex items-center justify-between pt-2">
									<button
										type="button"
										className="font-display text-xs font-bold text-ink flex items-center gap-1 hover:underline"
									>
										<Ticket aria-hidden="true" className="h-4 w-4" />
										¿Tenés otro código de descuento?
									</button>
									<span className="font-label text-xs font-bold text-aqua">1 cupón activo</span>
								</div>
							</div>

							{/* Summary & CTA */}
							<div className="p-6 bg-cream border-t-ink border-[3px] space-y-4 border-[3px] rounded-none shrink-0">
								<dl className="font-body space-y-2 text-xs">
									<div className="flex justify-between gap-3">
										<dt>Subtotal productos (2)</dt>
										<dd className="font-label font-bold">
											<data value={76500 / 100}>$76.500 ARS</data>
										</dd>
									</div>
									<div className="flex items-center justify-between gap-3">
										<dt className="flex items-center gap-1">
											<Sparkles
												aria-hidden="true"
												className="h-3 w-3 text-orange"
												style={{ fontVariationSettings: "'FILL' 1" }}
											/>{' '}
											Descuento Puntos Glow (450 pts)
										</dt>
										<dd className="font-label font-bold text-orange">
											<data value={-5000 / 100}>-$5.000 ARS</data>
										</dd>
									</div>
									<div className="flex items-center justify-between gap-3">
										<dt className="flex items-center gap-1">
											<Package aria-hidden="true" className="h-3 w-3 text-orange" /> Envío a
											CABA/GBA (Moto Express)
										</dt>
										<dd className="flex items-center gap-1.5">
											<span className="line-through text-zinc-500 text-[11px]">$4.500 ARS</span>
											<span className="font-label text-xs font-black text-aqua uppercase">
												GRATIS
											</span>
										</dd>
									</div>
									<div className="pt-2 border-t-ink border-[2px] flex items-baseline justify-between">
										<div>
											<span className="font-display text-base font-bold text-ink block">
												Total Final
											</span>
											<span className="font-body text-[11px] text-zinc-600">
												o 3 cuotas fijas sin interés de $23.833 ARS
											</span>
										</div>
										<div className="text-right">
											<span className="font-label text-xl font-black text-ink">$71.500</span>
											<span className="font-label text-[10px] font-bold text-zinc-500 ml-0.5">
												ARS
											</span>
										</div>
									</div>
								</dl>

								<motion.button
									initial={reduceMotion ? undefined : { scale: 0.98 }}
									whileHover={reduceMotion ? undefined : { scale: 1.01, x: 1, y: 1 }}
									whileTap={reduceMotion ? undefined : { scale: 0.99 }}
									transition={getFeedbackTransition(reduceMotion)}
									className="w-full py-4 px-5 rounded-none bg-ink text-cream border-ink border-[3px] shadow-pop flex items-center justify-between group active:scale-[0.99] transition-all"
								>
									<div className="flex items-center gap-2">
										<span className="font-label text-xs font-black uppercase tracking-wider text-lemon">
											INICIAR CHECKOUT
										</span>
										<ArrowRight
											aria-hidden="true"
											className="h-4 w-4 text-lemon group-hover:translate-x-1 transition-transform"
										/>
									</div>
									<span className="font-label text-sm font-black text-cream">$71.500 ARS</span>
								</motion.button>

								<div className="grid grid-cols-3 gap-2 pt-1">
									<div className="border-ink bg-white shadow-pop-sm rounded-none flex flex-col items-center text-center p-3 border-[3px]">
										<Package aria-hidden="true" className="h-4 w-4 text-ink" />
										<span className="font-label text-[9px] font-bold text-ink uppercase mt-1">
											Stock CABA
										</span>
									</div>
									<div className="border-ink bg-white shadow-pop-sm rounded-none flex flex-col items-center text-center p-3 border-[3px]">
										<Lock aria-hidden="true" className="h-4 w-4 text-ink" />
										<span className="font-label text-[9px] font-bold text-ink uppercase mt-1">
											Pago Seguro
										</span>
									</div>
									<div className="border-ink bg-white shadow-pop-sm rounded-none flex flex-col items-center text-center p-3 border-[3px]">
										<Shield aria-hidden="true" className="h-4 w-4 text-ink" />
										<span className="font-label text-[9px] font-bold text-ink uppercase mt-1">
											Compra Protegida
										</span>
									</div>
								</div>
							</div>
						</motion.div>
					</aside>
				</div>
			</main>
		</>
	);
}
