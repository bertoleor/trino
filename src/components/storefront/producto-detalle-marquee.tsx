'use client';

import { cubicBezier, motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';

const BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);

export function ProductoDetalleMarquee({ locale: _locale }: { locale: string }) {
	const t = useTranslations('productOOS.marquee');
	const reduceMotion = useReducedMotion() ?? false;

	const items = t('items') as unknown as string[];

	return (
		<motion.section
			initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.4, ease: BRAND_EASE }}
			className="w-full bg-lemon text-ink border-t-ink border-[3px] py-3 overflow-hidden font-display uppercase text-sm font-black"
		>
			<motion.div
				initial={reduceMotion ? undefined : { x: 0 }}
				animate={reduceMotion ? undefined : { x: -50 }}
				transition={reduceMotion ? undefined : { duration: 20, repeat: Infinity, ease: 'linear' }}
				className="flex items-center justify-around gap-8 whitespace-nowrap tracking-wider"
			>
				{items.map((item, i) => (
					<span key={i} className="whitespace-nowrap">
						⚡ {item}
					</span>
				))}
				{/* Duplicate for seamless loop */}
				{items.map((item, i) => (
					<span key={`dup-${i}`} className="whitespace-nowrap">
						⚡ {item}
					</span>
				))}
			</motion.div>
		</motion.section>
	);
}
