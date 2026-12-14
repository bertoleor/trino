/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';

import { cubicBezier, motion, useReducedMotion } from 'motion/react';

import Image from 'next/image';

import { useTranslations } from 'next-intl';

const BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);

interface Review {
	id: string;
	author: string;
	location: string;
	timeAgo: string;
	rating: number;
	title: string;
	body: string;
	imageUrl: string;
	imageAlt: string;
	conditionLabel: string;
	conditionBg: string;
}

const REVIEWS: Review[] = [
	{
		id: 'cande-v',
		author: 'Cande V.',
		location: 'Colegiales',
		timeAgo: 'Hace 3 días',
		rating: 5,
		title: '"Cero pegajoso, el mejor brillo que probé"',
		body: 'Llegó en moto a Colegiales en menos de 3 horas súper bien embalado con precinto intacto. Deja una textura acuosa hiper cómoda.',
		imageUrl: '/images/reviews/cande-v.webp',
		imageAlt: 'Swatch real tono Chill en luz solar, labios brillantes naturales',
		conditionLabel: 'EN LUZ SOLAR',
		conditionBg: 'bg-ink',
	},
	{
		id: 'martina-f',
		author: 'Martina F.',
		location: 'Palermo',
		timeAgo: 'Hace 1 semana',
		rating: 5,
		title: '"Fui a retirarlo a Palermo Soho y me enamoré"',
		body: 'Tenía dudas con el tono Sesame pero en el Showroom las chicas me ayudaron a compararlo en mano. El descuento por transferencia es un golazo.',
		imageUrl: '/images/reviews/martina-f.webp',
		imageAlt: 'Clienta con tono Sesame en Showroom, selfie espejo',
		conditionLabel: 'EN SHOWROOM',
		conditionBg: 'bg-ink',
	},
	{
		id: 'julieta-r',
		author: 'Julieta R.',
		location: 'San Isidro',
		timeAgo: 'Hace 2 semanas',
		rating: 5,
		title: '"Se nota que es 100% original de USA"',
		body: 'Había probado imitaciones y nada que ver. Este es el genuino, empaque con sello de fábrica y olor sutil delicioso a damasco.',
		imageUrl: '/images/reviews/julieta-r.webp',
		imageAlt: 'Unboxing original con packaging trino, sticker pack, tarjeta de agradecimiento',
		conditionLabel: 'UNBOXING ORIGINAL',
		conditionBg: 'bg-ink',
	},
];

export function ProductoDetalleReviews({ locale: _locale }: { locale: string }) {
	const t = useTranslations('productDetail');

	const reduceMotion = useReducedMotion() ?? false;

	return (
		<section
			data-purpose="product-reviews"
			className="bg-cream border-t-ink border-[3px] px-4 py-16 sm:px-6"
		>
			<div className="mx-auto max-w-7xl space-y-8">
				{/* Section Header */}
				<div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
					<div>
						<div className="flex items-center gap-2 mb-1">
							<span className="font-label text-[10px] font-bold uppercase px-2.5 py-0.5 bg-pink border-ink border-[1.5px]">
								{t('reviews.eyebrow')}
							</span>
							<span className="font-label text-xs font-bold text-cobalt">
								{t('reviews.hashtag')}
							</span>
						</div>
						<h3 className="font-display text-3xl md:text-4xl leading-tight font-bold text-ink">
							{t('reviews.title')}
						</h3>
						<p className="font-body mt-2 max-w-2xl text-ink/80">{t('reviews.body')}</p>
					</div>
					<motion.button
						type="button"
						whileHover={reduceMotion ? undefined : { scale: 1.02 }}
						whileTap={reduceMotion ? undefined : { scale: 0.98 }}
						transition={{ duration: 0.16, ease: BRAND_EASE }}
						className="h-12 px-6 bg-lemon border-ink border-[2.5px] shadow-pop font-label text-lg font-bold uppercase hover:bg-ink hover:text-cream transition-all shrink-0"
					>
						{t('reviews.writeReview')}
					</motion.button>
				</div>

				{/* Reviews Grid */}
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{REVIEWS.map((review, index) => (
						<motion.article
							key={review.id}
							initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.4, ease: BRAND_EASE, delay: index * 0.06 }}
							className="bg-cream border-ink border-[3px] shadow-pop-xl flex flex-col justify-between overflow-hidden"
						>
							{/* Image with badges */}
							<div className="relative w-full aspect-[4/3] border-b-ink border-[3px] overflow-hidden">
								<Image
									src={review.imageUrl}
									alt={review.imageAlt}
									fill
									sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
									className="w-full h-full object-cover"
								/>
								<div className="absolute top-3 left-3 {review.conditionBg} text-cream font-label text-[10px] font-bold uppercase px-2 py-0.5 border-cream border-[1.5px]">
									{review.conditionLabel}
								</div>
								<div className="absolute bottom-2 right-2 bg-aqua px-2 py-0.5 border-ink border-[1.5px] font-label text-[10px] font-black">
									{t('reviews.verified')}
								</div>
							</div>

							{/* Review Content */}
							<div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
								<div className="space-y-1">
									<div
										className="flex text-orange"
										aria-label={`Calificación: ${review.rating} de 5 estrellas`}
									>
										{Array.from({ length: 5 }).map((_, i) => (
											<span
												key={i}
												className=" text-[16px]"
												style={{ fontVariationSettings: "'FILL' 1" }}
											>
												star
											</span>
										))}
									</div>
									<h5 className="font-label text-lg font-bold text-ink">{review.title}</h5>
									<p className="font-body text-sm text-ink/80">{review.body}</p>
								</div>

								<div className="pt-3 border-t-ink border-[1.5px] border-opacity-20 flex items-center justify-between text-ink/70">
									<span className="font-label text-sm font-bold uppercase text-ink">
										{review.author} ({review.location})
									</span>
									<span className="font-body text-[11px]">{review.timeAgo}</span>
								</div>
							</div>
						</motion.article>
					))}
				</div>
			</div>
		</section>
	);
}
