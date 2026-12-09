"use client";

import { Star } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

const BRAND_EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";

interface Review {
	quote: string;
	author: string;
	meta: string;
}

const REVIEWS: Review[] = [
	{
		quote:
			"Compré a las 14:00 hs y a las 17:15 hs ya lo tenía en mi depto de Colegiales por moto. Llegó con precinto original intacto. El tono Hope de Rare es una locura total.",
		author: "Martina G.",
		meta: "CABA · Verificada",
	},
	{
		quote:
			"Tenía mil dudas con mi subtono y el test online me recomendó el JuiceBalm de Tower 28. Clavó el tono perfecto. Pagué en 3 cuotas sin interés sin problemas.",
		author: "Julieta B.",
		meta: "Córdoba Capital",
	},
	{
		quote:
			"Fui al Showroom en Palermo a retirar personalmente y las chicas tienen la mejor onda. Me mostraron los sellos y el packaging antes de llevarlo.",
		author: "Agustina M.",
		meta: "Rosario · Retiro Soho",
	},
];

export function HomeReviews({ locale }: { locale: string }) {
	const t = useTranslations("home.reviews");
	const reduceMotion = useReducedMotion() ?? false;

	return (
		<section className="w-full px-4 py-16 bg-cream border-b-ink border-[3px]">
			<div className="max-w-7xl mx-auto flex flex-col gap-10">
				{/* Rating Header */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, y: -16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.4, ease: BRAND_EASE }}
					className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-lemon border-ink border-[3px] rounded-[20px] p-6 lg:p-8 shadow-pop-xl"
				>
					<div className="flex items-center gap-4">
						<div className="w-16 h-16 rounded-full bg-ink text-cream flex items-center justify-center font-black text-2xl border-ink border-[2px]">
							{t("rating")}
						</div>
						<div>
							<div className="flex items-center gap-1 text-ink">
								{[1, 2, 3, 4, 5].map((n) => (
									<span
										key={n}
										className="material-symbols-outlined text-[20px]"
										style={{ fontVariationSettings: "'FILL' 1" }}
									>
										star
									</span>
								))}
							</div>
							<h3 className="font-title text-base uppercase font-extrabold text-ink">
								{t("reviewsCount")}
							</h3>
						</div>
					</div>
					<div className="font-body text-base text-ink font-bold">{t("subtitle")}</div>
				</motion.div>

				{/* Reviews Grid */}
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.1 }}
					className="grid grid-cols-1 md:grid-cols-3 gap-6"
				>
					{REVIEWS.map((review, index) => (
						<motion.article
							key={index}
							initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.2 + index * 0.06 }}
							className="bg-cream border-ink border-[3px] rounded-[16px] p-6 shadow-pop flex flex-col justify-between"
						>
							<div>
								<div className="flex items-center gap-1 text-orange mb-2">
									{[1, 2, 3, 4, 5].map((n) => (
										<span
											key={n}
											className="material-symbols-outlined text-[18px]"
											style={{ fontVariationSettings: "'FILL' 1" }}
										>
											star
										</span>
									))}
								</div>
								<motion.p
									initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.1 }}
									className="font-body text-base text-ink font-medium"
								>
									{review.quote}
								</motion.p>
							</div>
							<div className="pt-4 mt-4 border-t-ink border-[2px] border-opacity-15 flex items-center justify-between">
								<span className="font-bold text-sm text-ink">{review.author}</span>
								<span className="text-xs font-bold text-ink/60 uppercase">{review.meta}</span>
							</div>
						</motion.article>
					))}
				</motion.div>
			</div>
		</section>
	);
}
