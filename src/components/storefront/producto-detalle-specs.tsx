/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';

import { Droplets } from 'lucide-react';
import { useState } from 'react';
import { useTranslations } from 'next-intl';

const BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);
const FEEDBACK_DURATION = 0.16;

function getFeedbackTransition(reduceMotion: boolean) {
	return reduceMotion ? { duration: 0.01 } : { duration: FEEDBACK_DURATION, ease: BRAND_EASE };
}

interface SpecTab {
	id: string;
	label: string;
}

const SPEC_TABS: SpecTab[] = [
	{ id: 'beneficios', label: '01. Qué es y Beneficios' },
	{ id: 'aplicacion', label: '02. Modo de Aplicación' },
	{ id: 'ingredientes', label: '03. Ingredientes Clave' },
];

// eslint-disable-next-line complexity -- design-driven conditional copy/styling; extracting helpers would scatter the section. ticket: lint/design-branching
export function ProductoDetalleSpecs({ locale: _locale }: { locale: string }) {
	const t = useTranslations('productOOS.specs');
	const reduceMotion = useReducedMotion() ?? false;
	const [activeTab, setActiveTab] = useState('beneficios');
	const feedbackTransition = getFeedbackTransition(reduceMotion);

	return (
		<section className="w-full max-w-7xl mx-auto px-4 py-12">
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: BRAND_EASE }}
				className="border-ink bg-white shadow-pop-xl"
			>
				{/* Tab Buttons */}
				<div className="grid grid-cols-1 md:grid-cols-3 border-b-ink border-[3px]">
					{SPEC_TABS.map((tab) => (
						<motion.button
							key={tab.id}
							type="button"
							onClick={() => setActiveTab(tab.id)}
							whileHover={reduceMotion ? undefined : { scale: 1.01 }}
							whileTap={reduceMotion ? undefined : { scale: 0.98 }}
							transition={feedbackTransition}
							className={`tab-button py-3.5 px-6 font-display font-black text-sm uppercase tracking-wider border-b-2 md:border-b-0 md:border-r-ink md:border-[3px] border-ink text-center ${
								activeTab === tab.id
									? 'bg-lemon text-ink'
									: 'bg-cream text-ink hover:bg-lemon transition-colors'
							}`}
						>
							{tab.label}
						</motion.button>
					))}
				</div>

				{/* Tab Contents */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.3, ease: BRAND_EASE }}
					className="p-6 md:p-8"
				>
					{/* CONTENT 1: BENEFICIOS */}
					<div
						className={`tab-pane ${activeTab === 'beneficios' ? '' : 'hidden'}`}
						id="tab-content-beneficios"
					>
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.3, ease: BRAND_EASE }}
							className="space-y-6"
						>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<div>
									<motion.h4
										initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
										animate={{ opacity: 1, x: 0 }}
										transition={{ duration: 0.3, ease: BRAND_EASE }}
										className="font-display text-lg font-black uppercase text-ink"
									>
										{t('beneficios.title')}
									</motion.h4>
									<motion.p
										initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.1 }}
										className="text-sm text-ink font-medium mt-2 leading-relaxed"
									>
										{t('beneficios.body')}
									</motion.p>
									<motion.ul
										initial={reduceMotion ? undefined : { opacity: 0 }}
										animate={{ opacity: 1 }}
										transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.2 }}
										className="mt-4 space-y-2 text-xs font-bold text-ink"
									>
										{(t('beneficios.bullets') as unknown as string[]).map((bullet, index) => (
											<motion.li
												key={index}
												initial={reduceMotion ? undefined : { opacity: 0, x: -8 }}
												animate={{ opacity: 1, x: 0 }}
												transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.3 + index * 0.06 }}
												className="flex items-center gap-2"
											>
												<span
													className="w-3 h-3 bg-pink border border-ink inline-block"
													aria-hidden="true"
												/>
												{bullet}
											</motion.li>
										))}
									</motion.ul>
								</div>
								<motion.div
									initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ duration: 0.3, ease: BRAND_EASE }}
									className="bg-cream border-ink border-[2px] p-4 shadow-pop-sm"
								>
									<span className="text-[10px] font-black uppercase text-orange tracking-widest">
										{t('beneficios.durationTest.label')}
									</span>
									<motion.p
										initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.1 }}
										className="font-display text-2xl font-black text-ink mt-1"
									>
										{t('beneficios.durationTest.result')}
									</motion.p>
									<motion.div
										initial={reduceMotion ? undefined : { width: 0 }}
										animate={{ width: `${t('beneficios.durationTest.percentage')}%` }}
										transition={{ duration: 0.8, ease: BRAND_EASE, delay: 0.2 }}
										className="w-full bg-white border-ink border-[2px] h-4 mt-2 p-0.5"
									>
										<div
											className="bg-aqua h-full"
											style={{ width: `${t('beneficios.durationTest.percentage')}%` }}
										/>
									</motion.div>
									<motion.p
										initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.3 }}
										className="text-[11px] text-zinc-600 font-bold mt-2"
									>
										{t('beneficios.durationTest.confirmation')}
									</motion.p>
								</motion.div>
							</div>
						</motion.div>
					</div>

					{/* CONTENT 2: APLICACION */}
					<div
						className={`tab-pane ${activeTab === 'aplicacion' ? '' : 'hidden'}`}
						id="tab-content-aplicacion"
					>
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.3, ease: BRAND_EASE }}
							className="space-y-4"
						>
							<motion.h4
								initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.3, ease: BRAND_EASE }}
								className="font-display text-lg font-black uppercase text-ink"
							>
								{t('aplicacion.title')}
							</motion.h4>
							<motion.p
								initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.1 }}
								className="text-sm text-ink font-medium max-w-2xl leading-relaxed"
							>
								{t('aplicacion.body')}
							</motion.p>
							<motion.div
								initial={reduceMotion ? undefined : { opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.2 }}
								className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2"
							>
								{(
									t('aplicacion.steps') as unknown as { num: string; color: string; desc: string }[]
								).map((step, index) => (
									<motion.div
										key={index}
										initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.3 + index * 0.06 }}
										className="bg-cream border-ink border-[2px] p-3"
									>
										<span className={`font-display text-sm font-black ${step.color}`}>
											{step.num}
										</span>
										<motion.p
											initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
											animate={{ opacity: 1, y: 0 }}
											transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.1 }}
											className="text-xs font-bold text-ink mt-1"
										>
											{step.desc}
										</motion.p>
									</motion.div>
								))}
							</motion.div>
						</motion.div>
					</div>

					{/* CONTENT 3: INGREDIENTES */}
					<div
						className={`tab-pane ${activeTab === 'ingredientes' ? '' : 'hidden'}`}
						id="tab-content-ingredientes"
					>
						<motion.div
							initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.3, ease: BRAND_EASE }}
							className="space-y-4"
						>
							<motion.h4
								initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.3, ease: BRAND_EASE }}
								className="font-display text-lg font-black uppercase text-ink"
							>
								{t('ingredientes.title')}
							</motion.h4>
							<motion.div
								initial={reduceMotion ? undefined : { opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.1 }}
								className="grid grid-cols-1 md:grid-cols-2 gap-4"
							>
								{(
									t('ingredientes.items') as unknown as {
										name: string;
										desc: string;
										color: string;
									}[]
								).map((item, index) => (
									<motion.div
										key={index}
										initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.2 + index * 0.06 }}
										className="p-3 bg-cream border-ink border-[2px]"
									>
										<span
											className={`text-xs font-black uppercase text-ink flex items-center gap-1.5`}
										>
											{index === 0 && (
												<Droplets aria-hidden="true" className={`h-4 w-4 ${item.color}`} />
											)}
											{index === 1 && (
												<Droplets aria-hidden="true" className={`h-4 w-4 ${item.color}`} />
											)}
											{item.name}
										</span>
										<motion.p
											initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
											animate={{ opacity: 1, y: 0 }}
											transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.1 }}
											className="text-xs text-zinc-600 mt-1 font-medium"
										>
											{item.desc}
										</motion.p>
									</motion.div>
								))}
							</motion.div>
						</motion.div>
					</div>
				</motion.div>
			</motion.div>
		</section>
	);
}
