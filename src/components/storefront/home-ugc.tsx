"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";

const BRAND_EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";
const FEEDBACK_DURATION = 0.16;

function getFeedbackTransition(reduceMotion: boolean) {
	return reduceMotion ? { duration: 0.01 } : { duration: FEEDBACK_DURATION, ease: BRAND_EASE };
}

interface UGCItem {
	handle: string;
	location: string;
	locationColor: string;
	bg: string;
	imageUrl: string;
	imageAlt: string;
}

const UGC_ITEMS: UGCItem[] = [
	{
		handle: "@valen.soho",
		location: "Palermo",
		locationColor: "text-orange",
		bg: "bg-pink/20",
		imageUrl: "/images/home/ugc-1.webp",
		imageAlt:
			"Close up portrait of a young Latin woman smiling with luminous natural skin wearing Soft Pinch liquid blush on cheeks and glossy lips in daylight outdoors in Buenos Aires cafe.",
	},
	{
		handle: "@sofia_makeup",
		location: "Recoleta",
		locationColor: "text-aqua",
		bg: "bg-lemon/20",
		imageUrl: "/images/home/ugc-2.webp",
		imageAlt:
			"Authentic casual selfie of a chic young Argentine girl applying tinted lip oil with natural glossy finish and minimal clean makeup aesthetic.",
	},
	{
		handle: "@camila.v",
		location: "Belgrano",
		locationColor: "text-cobalt",
		bg: "bg-aqua/20",
		imageUrl: "/images/home/ugc-3.webp",
		imageAlt:
			"Golden hour aesthetic photograph of stylish girl with sun-kissed skin holding a Summer Fridays lip butter balm tube by an outdoor table in afternoon sunshine.",
	},
	{
		handle: "@lulilook",
		location: "Córdoba",
		locationColor: "text-pink",
		bg: "bg-pink/20",
		imageUrl: "/images/home/ugc-4.webp",
		imageAlt:
			"TikTok screenshot style shot of trendy young girl showing dewy cheekbones highlighted with liquid gel makeup in natural room light.",
	},
];

export function HomeUGC({ locale }: { locale: string }) {
	const t = useTranslations("home.ugc");
	const reduceMotion = useReducedMotion() ?? false;
	const feedbackTransition = getFeedbackTransition(reduceMotion);

	return (
		<section className="w-full px-4 py-16 bg-cream border-b-ink border-[3px]">
			<div className="max-w-7xl mx-auto flex flex-col gap-10">
				{/* Header */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, y: -16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.4, ease: BRAND_EASE }}
					className="flex flex-col md:flex-row md:items-end justify-between gap-4"
				>
					<div>
						<span className="font-label text-xs font-bold uppercase px-3 py-1 bg-pink border-ink border-[2px] shadow-pop-sm text-ink">
							{t("eyebrow")}
						</span>
						<motion.h2
							initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.1 }}
							className="font-display text-3xl md:text-4xl font-bold uppercase tracking-tight text-ink mt-2"
						>
							{t("title")}
							<span className="text-orange">.</span>
						</motion.h2>
					</div>
					<motion.p
						initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.2 }}
						className="font-body text-sm text-ink/80 max-w-sm"
					>
						{t("body")}
					</motion.p>
				</motion.div>

				{/* UGC Grid */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.2 }}
					className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
				>
					{UGC_ITEMS.map((item, index) => (
						<motion.article
							key={item.handle}
							initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.3 + index * 0.06 }}
							whileHover={reduceMotion ? undefined : { scale: 1.02 }}
							transition={reduceMotion ? { duration: 0.01 } : { duration: 0.16, ease: BRAND_EASE }}
							className="relative bg-cream border-ink border-[3px] rounded-[16px] shadow-pop overflow-hidden group"
						>
							<div className={`aspect-square w-full ${item.bg} overflow-hidden`}>
								<Image
									src={item.imageUrl}
									alt={item.imageAlt}
									fill
									sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 25vw"
									className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
								/>
							</div>
							<div className="p-3 bg-cream border-t-ink border-[3px] flex flex-col gap-2">
								<div className="flex items-center justify-between text-xs font-bold text-ink">
									<span>{item.handle}</span>
									<span className={item.locationColor}>✦ {item.location}</span>
								</div>
								<motion.a
									href={`/${locale}/tienda`}
									whileHover={reduceMotion ? undefined : { scale: 1.02 }}
									whileTap={reduceMotion ? undefined : { scale: 0.98 }}
									transition={feedbackTransition}
									className="w-full py-2 bg-lemon text-ink border-ink border-[2px] rounded-full text-center font-label text-sm font-bold uppercase font-extrabold shadow-pop-sm hover:bg-pink transition-colors"
								>
									{t("cta")}
								</motion.a>
							</div>
						</motion.article>
					))}
				</motion.div>
			</div>
		</section>
	);
}
