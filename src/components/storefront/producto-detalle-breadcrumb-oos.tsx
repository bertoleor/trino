'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';

export function ProductoDetalleBreadcrumbOOS({
	locale,
	product,
}: {
	locale: string;
	product: { name: string; brand?: string | null };
}) {
	const t = useTranslations('productOOS.breadcrumb');

	return (
		<section className="w-full bg-ink text-cream py-2 px-4 border-b-ink border-[3px]">
			<div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs font-bold uppercase tracking-wider">
				<div className="flex items-center gap-2">
					<Link href={`/${locale}/tienda`} className="hover:text-lemon transition-colors">
						{t('catalog')}
					</Link>
					<span className="text-pink">/</span>
					<Link
						href={`/${locale}/tienda?brand=${product.brand?.toLowerCase().replace(/\s+/g, '')}`}
						className="hover:text-lemon transition-colors"
					>
						{product.brand ?? t('brand')}
					</Link>
					<span className="text-pink">/</span>
					<span className="text-lemon">{product.name}</span>
				</div>
				<div className="flex items-center gap-2 text-pink font-black">
					<span
						className="inline-block w-2.5 h-2.5 rounded-full bg-orange animate-pulse"
						aria-hidden="true"
					/>
					<span>{t('ticker.drop')}</span>
				</div>
			</div>
		</section>
	);
}
