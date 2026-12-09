"use client";

import type { StorefrontProductDetail } from "@/components/storefront/storefront-product";
import { ProductoDetalleAlternatives } from "./producto-detalle-alternatives";
import { ProductoDetalleBreadcrumbOOS } from "./producto-detalle-breadcrumb-oos";
import { ProductoDetalleGalleryOOS } from "./producto-detalle-gallery-oos";
import { ProductoDetalleMarquee } from "./producto-detalle-marquee";
import { ProductoDetallePurchaseOOS } from "./producto-detalle-purchase-oos";
import { ProductoDetalleSpecs } from "./producto-detalle-specs";

export function ProductoDetalleOOS({
	locale,
	product,
	priceCents,
}: {
	locale: string;
	product: StorefrontProductDetail;
	priceCents: number;
}) {
	return (
		<div className="min-h-screen bg-cream">
			{/* Breadcrumb + Drops Ticker */}
			<ProductoDetalleBreadcrumbOOS locale={locale} product={product} />

			{/* Main Product Section */}
			<section className="w-full max-w-7xl mx-auto px-4 py-8">
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
					{/* LEFT COLUMN: Media Gallery (7 cols) */}
					<div className="lg:col-span-7 flex flex-col gap-4">
						<ProductoDetalleGalleryOOS locale={locale} product={product} />
					</div>

					{/* RIGHT COLUMN: Product Meta + Purchase/Alert Panel (5 cols) */}
					<div className="lg:col-span-5 flex flex-col gap-6">
						<ProductoDetallePurchaseOOS locale={locale} product={product} priceCents={priceCents} />
					</div>
				</div>
			</section>

			{/* Alternatives in Stock */}
			<ProductoDetalleAlternatives locale={locale} />

			{/* Technical Specs Tabs */}
			<ProductoDetalleSpecs locale={locale} />

			{/* Bottom Marquee */}
			<ProductoDetalleMarquee locale={locale} />
		</div>
	);
}
