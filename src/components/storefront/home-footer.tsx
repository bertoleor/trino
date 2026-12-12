'use client';

import { CreditCard, Store, Truck, Verified } from 'lucide-react';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';

const BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);
const FEEDBACK_DURATION = 0.16;

function getFeedbackTransition(reduceMotion: boolean) {
	return reduceMotion ? { duration: 0.01 } : { duration: FEEDBACK_DURATION, ease: BRAND_EASE };
}

interface Pillar {
	icon: React.ComponentType<{ className?: string }>;
	bg: string;
	textColor?: string;
	title: string;
	body: string;
}

const PILLARS: Pillar[] = [
	{
		icon: Truck,
		bg: 'bg-lemon',
		title: 'MOTO EXPRESS EN CABA',
		body: 'En el día comprando antes de las 16:30 hs con tracking live.',
	},
	{
		icon: CreditCard,
		bg: 'bg-pink',
		title: '3 CUOTAS SIN INTERÉS',
		body: 'O 15% OFF abonando por transferencia inmediata.',
	},
	{
		icon: Store,
		bg: 'bg-aqua',
		title: 'SHOWROOM PALERMO SOHO',
		body: 'Honduras y Armenia. Probá tonos y retirá en mano.',
	},
	{
		icon: Verified,
		bg: 'bg-cobalt',
		textColor: 'text-cream',
		title: 'MULTIMARCA VIRAL 100% ORIGINAL',
		body: 'Lotes certificados de USA, stock físico sin esperas aduaneras.',
	},
];

export function HomeFooter({ locale: _locale }: { locale: string }) {
	const t = useTranslations('home.footer');
	const reduceMotion = useReducedMotion() ?? false;
	const feedbackTransition = getFeedbackTransition(reduceMotion);

	return (
		<footer className="w-full bg-cream border-t-ink border-[3px]">
			{/* Trust Pillars */}
			<div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b-ink border-[3px] divide-y-ink md:divide-y-0 md:divide-x-ink divide-[3px] bg-cream">
				{PILLARS.map((pillar, index) => (
					<motion.div
						key={index}
						initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.4, ease: BRAND_EASE, delay: index * 0.1 }}
						className={`p-6 lg:p-8 flex items-start gap-4 ${pillar.bg}`}
					>
						<pillar.icon
							aria-hidden="true"
							className={`h-8 w-8 ${pillar.textColor || 'text-ink'}`}
						/>
						<div>
							<h4
								className={`font-label text-lg font-bold uppercase ${pillar.textColor || 'text-ink'}`}
							>
								{pillar.title}
							</h4>
							<p className={`font-body text-sm ${pillar.textColor || 'text-ink'}/80 mt-1`}>
								{pillar.body}
							</p>
						</div>
					</motion.div>
				))}
			</div>

			{/* Newsletter */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: BRAND_EASE }}
				className="px-4 py-16 bg-orange border-b-ink border-[3px]"
			>
				<div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-5">
					<span className="font-label text-xs font-bold uppercase px-2.5 py-0.5 bg-ink text-cream border-ink border-[1.5px]">
						{t('newsletter.eyebrow')}
					</span>
					<p className="font-body text-base text-ink/90">{t('newsletter.body')}</p>
					<form className="flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto">
						<input
							type="email"
							placeholder={t('newsletter.placeholder')}
							className="w-full sm:w-80 h-12 px-5 rounded-full bg-white border-ink border-[2px] font-body text-base text-ink placeholder-zinc-500 shadow-pop-sm focus:outline-none"
						/>
						<motion.button
							type="submit"
							whileHover={reduceMotion ? undefined : { x: 2, y: 2 }}
							whileTap={reduceMotion ? undefined : { scale: 0.98 }}
							transition={feedbackTransition}
							className="h-12 px-6 rounded-full bg-ink text-cream border-ink border-[2px] font-label text-sm font-bold uppercase shadow-pop-sm hover:translate-x-1 hover:translate-y-1 hover:shadow-pop transition-all whitespace-nowrap"
						>
							{t('newsletter.cta')}
						</motion.button>
					</form>
				</div>
			</motion.div>

			{/* Trust Bar */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.2 }}
				className="bg-orange border-b-ink border-[3px] px-4 py-6"
			>
				<div className="max-w-7xl mx-auto flex flex-wrap items-center justify-around gap-4 text-ink font-label text-sm font-bold uppercase tracking-wider">
					{(t('trustBar') as unknown as string[]).map((item, index) => (
						<div key={index} className="flex items-center gap-2">
							<span className=" text-[20px]">verified</span>
							{item}
						</div>
					))}
				</div>
			</motion.div>

			{/* Bottom */}
			<div className="px-4 py-6 bg-cream border-t-ink border-[3px]">
				<div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-sm text-zinc-500 gap-4">
					<p>{t('bottom.copyright')}</p>
					<div className="flex gap-6">
						{(t('bottom.links') as unknown as string[]).map((link, index) => (
							<a key={index} href="#" className="hover:text-ink transition-colors">
								{link}
							</a>
						))}
					</div>
				</div>
			</div>
		</footer>
	);
}
