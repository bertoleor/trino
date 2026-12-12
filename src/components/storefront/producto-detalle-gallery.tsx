/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';
import { Search, X } from 'lucide-react';

import Image from 'next/image';
import type { StorefrontProductDetail } from '@/components/storefront/storefront-product';
import { productoDetalleCopy } from './producto-detalle-copy';
import { useState } from 'react';
import { useTranslations } from 'next-intl';

interface Thumbnail {
	key: 'pack' | 'swatch' | 'texture' | 'seal';
	url: string;
	alt: string;
	label: string;
	bgColor: string;
	borderColor: string;
}

// eslint-disable-next-line complexity -- design-driven conditional copy/styling; extracting helpers would scatter the section. ticket: lint/design-branching
export function ProductoDetalleGallery({
	locale,
	product,
}: {
	locale: string;
	product: StorefrontProductDetail;
}) {
	const t = useTranslations('productDetail');
	const copy = productoDetalleCopy(locale).gallery ?? {
		altPrefix: '',
		thumbnails: { pack: '', swatch: '', texture: '', seal: '' },
		zoomLabel: '',
	};
	const THUMBS = copy.thumbnails ?? { pack: '', swatch: '', texture: '', seal: '' };
	const [mainImage, setMainImage] = useState(product.image_url ?? '');
	const [isModalOpen, setIsModalOpen] = useState(false);

	const thumbnails: Thumbnail[] = [
		{
			key: 'pack',
			url: product.image_url ?? '',
			alt: `${THUMBS.pack}: ${product.name}`,
			label: t('gallery.thumbnails.pack'),
			bgColor: 'bg-cream',
			borderColor: 'border-cobalt',
		},
		{
			key: 'swatch',
			url: product.swatch_url ?? product.image_url ?? '',
			alt: `${THUMBS.swatch}: ${product.name}`,
			label: t('gallery.thumbnails.swatch'),
			bgColor: 'bg-pink/20',
			borderColor: 'border-ink',
		},
		{
			key: 'texture',
			url: product.texture_url ?? product.image_url ?? '',
			alt: `${THUMBS.texture}: ${product.name}`,
			label: t('gallery.thumbnails.texture'),
			bgColor: 'bg-lemon/20',
			borderColor: 'border-ink',
		},
		{
			key: 'seal',
			url: product.seal_url ?? product.image_url ?? '',
			alt: `${THUMBS.seal}: ${product.name}`,
			label: t('gallery.thumbnails.seal'),
			bgColor: 'bg-aqua/20',
			borderColor: 'border-ink',
		},
	];

	return (
		<div data-purpose="product-gallery" className="lg:sticky lg:top-28">
			{/* Main Image */}
			<div className="relative w-full bg-cream border-ink border-[4px] shadow-pop-xl rounded-card overflow-hidden group">
				{/* Top Tag Bar */}
				<div className="w-full bg-cream border-b-ink border-[3px] px-4 py-2.5 flex items-center justify-between z-10 relative">
					<span className="font-label text-xs font-bold tracking-wider uppercase text-ink flex items-center gap-1.5">
						<span
							className="w-2.5 h-2.5 bg-orange inline-block border-ink border-[1.5px]"
							aria-hidden="true"
						/>
						{t('metadata.restockBadge')}
					</span>
					<div className="flex items-center gap-2">
						<span className="bg-pink font-label text-xs font-bold uppercase px-2 py-0.5 border-ink border-[2px] shadow-pop-sm">
							{t('pills.brandCurated', { brand: product.brand ?? 'TOWER 28 BEAUTY' })}
						</span>
						<span className="bg-lemon font-label text-xs font-bold uppercase px-2 py-0.5 border-ink border-[2px] shadow-pop-sm hidden sm:inline-block">
							{t('pills.hotDrop', { number: product.hot_drop_number ?? '42' })}
						</span>
					</div>
				</div>

				{/* Stage & Canvas */}
				<div className="relative w-full aspect-[4/5] bg-gradient-to-br from-cream via-orange/10 to-lemon/30 flex items-center justify-center p-6 overflow-hidden">
					<div
						className="absolute -top-12 -right-12 w-48 h-48 rounded-full border-ink border-[3px] bg-aqua/20 pointer-events-none"
						aria-hidden="true"
					/>
					<div
						className="absolute -bottom-10 -left-10 w-44 h-44 rounded-full border-ink border-[3px] bg-pink/20 pointer-events-none"
						aria-hidden="true"
					/>

					<Image
						src={(mainImage || product.image_url) as string}
						alt={`${copy.altPrefix}: ${product.name}`}
						fill
						sizes="(max-width: 1024px) 100vw, 50vw"
						priority
						className="relative z-10 w-full h-full object-contain drop-shadow-[6px_8px_0px_rgba(23,20,27,0.18)] transition-transform duration-300 group-hover:scale-[1.03]"
					/>

					{/* Floating Stamp Badge */}
					<div className="absolute bottom-4 left-4 z-20 bg-cobalt text-cream border-ink border-[3px] shadow-pop p-2.5 -rotate-3">
						<p className="font-label text-[10px] leading-tight uppercase font-extrabold text-center">
							100% ORIGINAL
							<br />
							<span className="text-lemon">IMPORTADO FÍSICO</span>
						</p>
					</div>

					{/* Zoom Button */}
					<button
						type="button"
						aria-label={t('gallery.zoomLabel')}
						onClick={() => setIsModalOpen(true)}
						className="absolute bottom-4 right-4 z-20 w-11 h-11 bg-cream border-ink border-[3px] shadow-pop flex items-center justify-center hover:bg-lemon active:translate-x-0.5 active:translate-y-0.5 transition-colors"
					>
						<Search aria-hidden="true" className="h-5 w-5 text-ink" />
					</button>
				</div>
			</div>

			{/* Thumbnails */}
			<div className="mt-4 grid grid-cols-4 gap-2">
				{thumbnails.map((thumb) => (
					<button
						key={thumb.key}
						type="button"
						onClick={() => setMainImage(thumb.url)}
						aria-label={`${THUMBS[thumb.key]}: ${product.name}`}
						className={`thumb-btn relative aspect-square ${thumb.bgColor} border-[3px] ${thumb.borderColor} shadow-pop-sm p-1.5 overflow-hidden transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt`}
					>
						<Image
							src={thumb.url}
							alt={thumb.alt}
							fill
							sizes="80px"
							className="w-full h-full object-cover"
						/>
						<span className="absolute bottom-1 right-1 font-label text-[9px] bg-ink text-cream px-1 border-ink border px-1">
							{t(`gallery.thumbnails.${thumb.key}`)}
						</span>
					</button>
				))}
			</div>

			{/* Social Proof Strip */}
			<div className="mt-4 w-full bg-cream border-ink border-[3px] shadow-pop p-4 flex items-center justify-between">
				<div className="flex items-center gap-3">
					<span
						className="w-3 h-3 rounded-full bg-orange border-ink border-[1.5px]"
						aria-hidden="true"
					/>
					<p className="font-body text-sm text-ink font-bold">
						{t('gallery.socialProof.delivered', {
							count: product.units_delivered_month ?? '1.280',
						})}
					</p>
				</div>
				<span className="font-label text-xs text-cobalt uppercase">
					{t('gallery.socialProof.hashtag')}
				</span>
			</div>

			{/* Zoom Modal */}
			{isModalOpen && (
				<div
					className="fixed inset-0 z-50 bg-ink/80  flex items-center justify-center p-4"
					role="dialog"
					aria-modal="true"
					aria-label={t('gallery.zoomLabel')}
				>
					<button
						type="button"
						onClick={() => setIsModalOpen(false)}
						className="absolute top-4 right-4 z-60 w-12 h-12 bg-cream border-ink border-[3px] shadow-pop flex items-center justify-center hover:bg-lemon transition-colors"
						aria-label={t('gallery.zoomLabel')}
					>
						<X aria-hidden="true" className="h-6 w-6 text-ink" />
					</button>
					<div className="relative max-w-4xl max-h-[90vh]">
						<Image
							src={(mainImage || product.image_url) as string}
							alt={`${copy.altPrefix}: ${product.name}`}
							width={1200}
							height={1500}
							className="rounded-card border-ink border-[3px] shadow-pop-xl bg-cream"
						/>
					</div>
				</div>
			)}
		</div>
	);
}
