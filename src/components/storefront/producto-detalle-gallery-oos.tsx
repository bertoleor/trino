/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';

import Image from 'next/image';
import type { StorefrontProductDetail } from '@/components/storefront/storefront-product';
import { Verified } from 'lucide-react';
import { useState } from 'react';
import { useTranslations } from 'next-intl';

const BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);
const FEEDBACK_DURATION = 0.16;

function getFeedbackTransition(reduceMotion: boolean) {
	return reduceMotion ? { duration: 0.01 } : { duration: FEEDBACK_DURATION, ease: BRAND_EASE };
}

interface Thumbnail {
	key: string;
	url: string;
	alt: string;
	label: string;
}

// eslint-disable-next-line complexity -- design-driven conditional copy/styling; extracting helpers would scatter the section. ticket: lint/design-branching
export function ProductoDetalleGalleryOOS({
	locale: _locale,
	product,
}: {
	locale: string;
	product: StorefrontProductDetail;
}) {
	const t = useTranslations('productOOS.gallery');
	const reduceMotion = useReducedMotion() ?? false;
	const [mainImage, setMainImage] = useState(product.image_url ?? '');
	const [activeThumb, setActiveThumb] = useState(0);

	const thumbnails: Thumbnail[] = [
		{
			key: 'tube',
			url: product.image_url ?? '',
			alt: `${t('thumbnails.tube')}: ${product.name}`,
			label: t('thumbnails.tube'),
		},
		{
			key: 'swatch',
			url: product.swatch_url ?? product.image_url ?? '',
			alt: `${t('thumbnails.swatch')}: ${product.name}`,
			label: t('thumbnails.swatch'),
		},
		{
			key: 'pack',
			url: product.pack_url ?? product.image_url ?? '',
			alt: `${t('thumbnails.pack')}: ${product.name}`,
			label: t('thumbnails.pack'),
		},
		{
			key: 'texture',
			url: product.texture_url ?? product.image_url ?? '',
			alt: `${t('thumbnails.texture')}: ${product.name}`,
			label: t('thumbnails.texture'),
		},
	];

	return (
		<div data-purpose="product-gallery-oos" className="flex flex-col gap-4">
			{/* Main Image with Sold Out Overlay */}
			<div className="relative w-full bg-white border-ink border-[3px] shadow-pop-xl overflow-hidden rounded-none">
				{/* Top Stickers */}
				<div className="absolute top-4 left-4 z-20 flex flex-col gap-2 items-start">
					<span className="bg-orange text-cream font-display text-xs font-black uppercase tracking-wider px-3 py-1 border-ink border-[2px] shadow-pop-sm">
						{t('stickers.soldOut')}
					</span>
					<span className="bg-lemon text-ink font-display text-[11px] font-black uppercase px-2.5 py-1 border-ink border-[2px] shadow-pop-sm flex items-center gap-1">
						<span aria-hidden="true">🔥</span> {t('stickers.viralTiktok')}
					</span>
				</div>

				<div className="absolute top-4 right-4 z-20 flex flex-col items-end gap-2">
					<div className="w-14 h-14 rounded-full bg-aqua border-ink border-[2px] shadow-pop-sm flex flex-col items-center justify-center text-ink rotate-12 font-black leading-none text-center">
						<span className="text-[10px] uppercase font-bold">VOLUMEN</span>
						<span className="text-xs font-black">15 ML</span>
					</div>
				</div>

				{/* SOLD OUT Banner Watermark */}
				<motion.div
					initial={reduceMotion ? undefined : { scale: 0.8, opacity: 0 }}
					animate={{ scale: 1, opacity: 1 }}
					transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.2 }}
					className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none p-4"
				>
					<div className="bg-ink text-cream border-ink border-[3px] border-cream py-3 px-8 shadow-[6px_6px_0px_var(--orange)] -rotate-3 uppercase tracking-tighter">
						<p className="font-display text-3xl md:text-5xl font-black text-center text-lemon">
							{t('soldOutBanner.title')}
						</p>
						<p className="text-xs md:text-sm font-bold tracking-widest text-cream text-center mt-0.5">
							{t('soldOutBanner.subtitle')}
						</p>
					</div>
				</motion.div>

				{/* Main Image */}
				<div className="relative w-full aspect-[4/3] bg-cream overflow-hidden flex items-center justify-center">
					<Image
						src={(mainImage || product.image_url) as string}
						alt={product.name}
						fill
						sizes="(max-width: 1024px) 100vw, 58vw"
						priority
						className="w-full h-full object-cover filter grayscale-[35%] contrast-110"
					/>
				</div>

				{/* Footer Info */}
				<div className="bg-ink text-cream px-4 py-2 flex items-center justify-between text-xs font-bold border-t-ink border-[3px]">
					<span className="text-pink flex items-center gap-1.5">
						<Verified aria-hidden="true" className="h-4 w-4" />
						{t('footer.verified')}
					</span>
					<span className="font-mono">{t('footer.lot')}</span>
				</div>
			</div>

			{/* Thumbnails */}
			<div className="grid grid-cols-4 gap-3">
				{thumbnails.map((thumb, index) => (
					<motion.button
						key={thumb.key}
						type="button"
						onClick={() => {
							setMainImage(thumb.url);
							setActiveThumb(index);
						}}
						whileHover={reduceMotion ? undefined : { y: -2 }}
						transition={getFeedbackTransition(reduceMotion)}
						className="thumb-btn border-ink border-[3px] bg-cream p-1 shadow-pop-sm relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
						aria-label={`${thumb.label}: ${product.name}`}
						aria-current={activeThumb === index ? 'true' : 'false'}
					>
						<Image
							src={thumb.url}
							alt={thumb.alt}
							fill
							sizes="80px"
							className="w-full h-20 object-cover"
						/>
						<span className="absolute bottom-1 right-1 bg-ink text-cream text-[9px] font-black px-1 border border-cream">
							{t(`thumbnails.${thumb.key}`)}
						</span>
					</motion.button>
				))}
			</div>

			{/* MUA Review Callout */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.3 }}
				className="bg-cream border-ink border-[3px] p-4 shadow-pop flex items-start gap-4"
			>
				<div className="w-12 h-12 rounded-full bg-pink border-ink border-[2px] shadow-pop-sm flex-shrink-0 flex items-center justify-center font-display font-black text-sm">
					MUA
				</div>
				<div>
					<div className="flex items-center gap-2">
						<span className="font-display text-xs font-black uppercase text-ink">
							{t('muaReview.title')}
						</span>
						<span className="text-orange">{t('muaReview.rating')}</span>
					</div>
					<motion.p
						initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.1 }}
						className="text-xs text-ink font-medium mt-1 leading-snug"
					>
						{t('muaReview.quote')}
					</motion.p>
					<p className="text-[10px] text-zinc-600 font-bold uppercase mt-1.5">
						{t('muaReview.author')}
					</p>
				</div>
			</motion.div>
		</div>
	);
}
