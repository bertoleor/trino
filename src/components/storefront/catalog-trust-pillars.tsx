'use client';

import { Package2, ShoppingBag, Sparkles, Truck } from 'lucide-react';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';

const BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);

export function CatalogTrustPillars({ locale: _locale }: { locale: string }) {
	const t = useTranslations('catalog.trustPillars');
	const reduceMotion = useReducedMotion() ?? false;

	const pillars = [
		{
			icon: Sparkles,
			bgColor: 'bg-lemon',
			textColor: 'text-ink',
			title: t('viralSelection.title'),
			body: t('viralSelection.body'),
		},
		{
			icon: ShoppingBag,
			bgColor: 'bg-pink',
			textColor: 'text-ink',
			title: t('securePurchase.title'),
			body: t('securePurchase.body'),
		},
		{
			icon: Truck,
			bgColor: 'bg-aqua',
			textColor: 'text-ink',
			title: t('immediateDispatch.title'),
			body: t('immediateDispatch.body'),
		},
		{
			icon: Package2,
			bgColor: 'bg-orange',
			textColor: 'text-cream',
			title: t('protectedPackaging.title'),
			body: t('protectedPackaging.body'),
		},
	];

	return (
		<motion.section
			initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.4, ease: BRAND_EASE }}
			className="w-full bg-ink text-cream py-12 px-4 lg:px-12 border-t-ink border-[4px]"
		>
			<div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
				{pillars.map((pillar, index) => (
					<motion.div
						key={index}
						initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.4, ease: BRAND_EASE, delay: index * 0.1 }}
						className="flex items-start gap-4"
					>
						<div
							className={`w-12 h-12 rounded-[2rem] ${pillar.bgColor} ${pillar.textColor} border-2 border-white flex items-center justify-center shrink-0 font-bold`}
						>
							<pillar.icon aria-hidden="true" className="h-6 w-6" />
						</div>
						<div>
							<h4 className="font-title text-base uppercase font-bold text-white">
								{pillar.title}
							</h4>
							<p className="font-body text-sm text-zinc-300 mt-1">{pillar.body}</p>
						</div>
					</motion.div>
				))}
			</div>
		</motion.section>
	);
}
