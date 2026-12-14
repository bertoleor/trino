import { CheckoutConfirmationDetails } from '@/components/storefront/checkout-confirmation-details';
import { CheckoutConfirmationHero } from '@/components/storefront/checkout-confirmation-hero';
import { CheckoutConfirmationMockData } from '@/components/storefront/checkout-confirmation-mock';
import { CheckoutShell } from '@/components/storefront/checkout-shell';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { localizedUrl } from '@/lib/seo/site';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: 'checkout.confirmation.meta' });
	return {
		title: t('title'),
		description: t('description'),
		alternates: { canonical: localizedUrl(locale, 'checkout/confirmacion') },
		robots: { index: false, follow: false },
	};
}

export default async function CheckoutConfirmacionPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const mockData = CheckoutConfirmationMockData(locale);

	return (
		<CheckoutShell
			locale={locale}
			state="payment"
			activeStep={3}
			summary={
				<>
					<CheckoutConfirmationHero
						locale={locale}
						orderId={mockData.orderId}
						orderDate={mockData.orderDate}
						deliveryMethod={mockData.deliveryMethod}
						customerName={mockData.customerName}
						customerEmail={mockData.customerEmail}
					/>
					<CheckoutConfirmationDetails
						locale={locale}
						items={mockData.items}
						total={mockData.total}
						deliveryAddress={mockData.deliveryAddress}
						deliveryMethod={mockData.deliveryMethod}
						deliveryDate={mockData.deliveryDate}
						trackingNumber={mockData.trackingNumber}
						paymentMethod={mockData.paymentMethod}
						paymentDetails={mockData.paymentDetails}
					/>
				</>
			}
		>
			{/* Footer Trust Bar */}
			<footer className="w-full border-t-ink border-[3px] bg-cream mt-12">
				<div className="max-w-7xl mx-auto px-4 py-8 flex flex-wrap items-center justify-center gap-6 text-xs font-bold uppercase text-zinc-500">
					<div className="flex items-center gap-1">
						<svg
							className="h-4 w-4 text-aqua"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
						>
							<rect x="2" y="5" width="20" height="14" rx="2" />
							<line x1="2" x2="22" y1="10" y2="10" />
							<circle cx="7" cy="15" r="1.5" fill="currentColor" />
						</svg>
						Encriptación segura 256 bits
					</div>
					<span>•</span>
					<div>Factura Electrónica Tipo B / A</div>
					<span>•</span>
					<div>Cupo Viral Disponible</div>
				</div>
			</footer>
		</CheckoutShell>
	);
}
