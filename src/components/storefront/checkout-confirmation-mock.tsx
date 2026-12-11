'use client';

import { useTranslations } from 'next-intl';

export interface OrderItem {
	id: string;
	name: string;
	price: number; // in cents
	quantity: number;
	imageUrl?: string;
	variant?: string;
	brand?: string;
}

export interface CheckoutConfirmationMockData {
	orderId: string;
	orderDate: string;
	deliveryMethod: string;
	customerName: string;
	customerEmail: string;
	items: OrderItem[];
	total: number;
	deliveryAddress: string;
	deliveryDate: string;
	trackingNumber?: string;
	paymentMethod: string;
	paymentDetails?: string;
}

export function CheckoutConfirmationMockData(locale: string): CheckoutConfirmationMockData {
	const t = useTranslations('checkout.confirmation.mock');

	// Use translation keys for mock data to avoid hardcoded identifiers
	const formatDate = (date: Date, locale: string) => {
		return date.toLocaleDateString(locale.replace('-', '-'), {
			day: '2-digit',
			month: 'long',
			year: 'numeric',
		});
	};

	return {
		orderId: t('orderId'),
		orderDate: formatDate(new Date(), locale),
		deliveryMethod: t('deliveryMethod'),
		customerName: t('customerName'),
		customerEmail: t('customerEmail'),
		items: [
			{
				id: 'sofi-glow-kit',
				name: t('items.sofiGlowKit.name'),
				price: 4800000,
				quantity: 1,
				imageUrl: '/images/confirmation/gloss-oil-dew.webp',
				variant: t('items.sofiGlowKit.variant'),
				brand: t('items.sofiGlowKit.brand'),
			},
			{
				id: 'rarebeauty-blush',
				name: t('items.rareBeautyBlush.name'),
				price: 2200000,
				quantity: 1,
				imageUrl: '/images/confirmation/solar-pop-blush.webp',
				variant: t('items.rareBeautyBlush.variant'),
				brand: t('items.rareBeautyBlush.brand'),
			},
			{
				id: 'dewy-glow-stick',
				name: t('items.dewyGlowStick.name'),
				price: 1950000,
				quantity: 1,
				imageUrl: '/images/confirmation/dewy-glow-stick.webp',
				variant: t('items.dewyGlowStick.variant'),
				brand: t('items.dewyGlowStick.brand'),
			},
		],
		total: 8950000,
		deliveryAddress: t('deliveryAddress'),
		deliveryDate: t('deliveryDate'),
		trackingNumber: t('trackingNumber'),
		paymentMethod: t('paymentMethod'),
		paymentDetails: t('paymentDetails'),
	};
}
