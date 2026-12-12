/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';

import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { formatPriceARS } from '@/lib/money/format-price-ars';
import { useTranslations } from 'next-intl';

const BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);
const FEEDBACK_DURATION = 0.16;

function getFeedbackTransition(reduceMotion: boolean) {
	return reduceMotion ? { duration: 0.01 } : { duration: FEEDBACK_DURATION, ease: BRAND_EASE };
}

interface AltProduct {
	id: string;
	name: string;
	brand: string;
	imageUrl: string;
	priceCents: number;
	installments: number;
	tag: string;
	tagBg: string;
	tagText: string;
	desc: string;
	ctaBg: string;
	ctaHover: string;
}

const ALTERNATIVES: AltProduct[] = [
	{
		id: 'summerfridays-berry',
		name: 'LIP BUTTER BALM · BERRY DEW',
		brand: 'SUMMER FRIDAYS',
		imageUrl: '/images/oos/summerfridays-berry.webp',
		priceCents: 1_950_00,
		installments: 3,
		tag: 'STOCK LISTO',
		tagBg: 'bg-aqua',
		tagText: 'text-ink',
		desc: 'Bálsamo manteca con tinte frambuesa y brillo ultra reflectivo.',
		ctaBg: 'bg-pink',
		ctaHover: 'bg-lemon',
	},
	{
		id: 'rhode-guava',
		name: 'PEPTIDE LIP TINT · GUAVA SPRITZ',
		brand: 'RHODE SKIN',
		imageUrl: '/images/oos/rhode-guava.webp',
		priceCents: 1_720_00,
		installments: 3,
		tag: 'ÚLTIMAS 4',
		tagBg: 'bg-lemon',
		tagText: 'text-ink',
		desc: 'Glaze reparador de péptidos con tono coral durazno cálido.',
		ctaBg: 'bg-aqua',
		ctaHover: 'bg-lemon',
	},
	{
		id: 'rarebeauty-happy',
		name: 'SOFT PINCH TINT OIL · HAPPY',
		brand: 'RARE BEAUTY',
		imageUrl: '/images/oos/rarebeauty-happy.webp',
		priceCents: 1_800_00,
		installments: 3,
		tag: 'STOCK LISTO',
		tagBg: 'bg-aqua',
		tagText: 'text-ink',
		desc: 'Tinte labial en gelée que transmuta en aceite satinado.',
		ctaBg: 'bg-pink',
		ctaHover: 'bg-lemon',
	},
];

export function ProductoDetalleAlternatives({ locale }: { locale: string }) {
	const t = useTranslations('productOOS.alternatives');
	const reduceMotion = useReducedMotion() ?? false;
	const feedbackTransition = getFeedbackTransition(reduceMotion);

	return (
		<section className="w-full bg-ink text-cream py-12 px-4 border-y-ink border-[3px] mt-8">
			<div className="max-w-7xl mx-auto">
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, y: -16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.4, ease: BRAND_EASE }}
					className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
				>
					<div>
						<span className="bg-aqua text-ink font-display uppercase text-xs font-black px-3 py-1 border-2 border-cream shadow-pop-sm">
							{t('badge')}
						</span>
						<motion.h2
							initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.1 }}
							className="font-display text-2xl md:text-4xl font-black uppercase text-cream mt-2"
						>
							{t('title')}
						</motion.h2>
						<motion.p
							initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.2 }}
							className="text-xs md:text-sm text-lemon font-bold mt-1"
						>
							{t('body')}
						</motion.p>
					</div>
					<motion.a
						href={`/${locale}/tienda?category=labios`}
						whileHover={reduceMotion ? undefined : { x: 4 }}
						transition={feedbackTransition}
						className="text-xs uppercase font-bold text-pink hover:underline flex items-center gap-1 shrink-0"
					>
						{t('cta')}
						<ArrowRight aria-hidden="true" className="h-4 w-4" />
					</motion.a>
				</motion.div>

				{/* Product Cards Grid */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.2 }}
					className="grid grid-cols-1 md:grid-cols-3 gap-6"
				>
					{ALTERNATIVES.map((product, index) => (
						<motion.article
							key={product.id}
							initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.3 + index * 0.06 }}
							className="bg-cream text-ink border-ink border-[3px] shadow-pop-xl flex flex-col justify-between p-4"
						>
							<div>
								<div className="relative w-full aspect-square bg-white border-ink border-[2px] overflow-hidden mb-3">
									<Image
										src={product.imageUrl}
										alt={product.name}
										fill
										sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 33vw"
										className="w-full h-full object-cover"
									/>
									<span
										className={`absolute top-2 left-2 ${product.tagBg} text-ink text-[10px] font-black uppercase px-2 py-0.5 border border-ink`}
									>
										{product.tag}
									</span>
								</div>
								<span className="text-[10px] font-black uppercase tracking-wider text-zinc-600">
									{product.brand}
								</span>
								<motion.h3
									initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.1 }}
									className="font-display text-base font-black uppercase leading-tight mt-0.5"
								>
									{product.name}
								</motion.h3>
								<p className="text-xs text-zinc-600 mt-1 font-medium">{product.desc}</p>
							</div>
							<div className="mt-4 pt-3 border-t-ink border-[2px] flex items-center justify-between">
								<div>
									<p className="font-display text-lg font-black text-ink leading-none">
										{formatPriceARS(product.priceCents / 100, locale)} ARS
									</p>
									<p className="text-[10px] font-bold text-zinc-600">
										{product.installments} cuotas de{' '}
										{formatPriceARS(
											Math.round(product.priceCents / product.installments / 100),
											locale
										)}
									</p>
								</div>
								<motion.button
									type="button"
									whileHover={reduceMotion ? undefined : { scale: 1.02, y: -1 }}
									whileTap={reduceMotion ? undefined : { scale: 0.98 }}
									transition={feedbackTransition}
									className={`${product.ctaBg} hover:${product.ctaHover} text-ink border-ink border-[2px] px-3 py-1.5 font-display text-xs uppercase font-black shadow-pop-sm hover:translate-y-[-1px] transition-all`}
								>
									+ SUMAR
								</motion.button>
							</div>
						</motion.article>
					))}
				</motion.div>
			</div>
		</section>
	);
}
