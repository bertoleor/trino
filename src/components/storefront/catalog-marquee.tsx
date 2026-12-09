"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

const BRAND_EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";

export function CatalogMarquee({
	locale,
	totalProducts,
}: {
	locale: string;
	totalProducts: number;
}) {
	const t = useTranslations("catalog.marquee");
	const reduceMotion = useReducedMotion() ?? false;

	return (
		<section className="w-full bg-pink border-b-ink border-[2px] py-2 px-4">
			<div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 font-label text-sm font-bold tracking-wider uppercase text-ink">
				<div className="flex items-center gap-3">
					<motion.span
						initial={reduceMotion ? undefined : { scale: 0 }}
						animate={reduceMotion ? undefined : { scale: [1, 1.2, 1] }}
						transition={
							reduceMotion ? undefined : { duration: 1.5, repeat: Infinity, ease: BRAND_EASE }
						}
						className="inline-flex items-center justify-center w-2.5 h-2.5 rounded-full bg-ink"
						aria-hidden="true"
					/>
					<span>{t("inStock", { count: totalProducts })}</span>
					<span>•</span>
					<span className="bg-cream px-3 py-0.5 rounded-full border-ink border shadow-pop-sm font-bold">
						<span className="material-symbols-outlined text-sm" aria-hidden="true">
							bolt
						</span>
						{t("fastShipping")}
					</span>
				</div>
				<div className="hidden md:flex items-center gap-4">
					<span>{t("nationwide")}</span>
					<span className="text-orange">✦</span>
					<span>{t("drops2025")}</span>
				</div>
			</div>
		</section>
	);
}
