export interface PricedProduct {
	price: number;
	price_cents: number | null;
	sale_price_cents: number | null;
}

export interface StorefrontProductCardData extends PricedProduct {
	id: string;
	name: string;
	slug: string;
	image_url: string | null;
	sale_price_cents: number | null;
}

export interface StorefrontProductDetail extends StorefrontProductCardData {
	description: string | null;
	shade: string | null;
	brand: string | null;
	hot_drop_number: number | null;
	reviews_count: number | null;
	swatch_url: string | null;
	pack_url: string | null;
	texture_url: string | null;
	seal_url: string | null;
	units_delivered_month: number | null;
}

export function priceInCents(product: PricedProduct) {
	return product.price_cents ?? Math.round(Number(product.price) * 100);
}
