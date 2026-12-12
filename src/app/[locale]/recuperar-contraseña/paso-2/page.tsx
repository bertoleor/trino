import type { Metadata } from 'next';
import { RecoveryStep2OTP } from '@/components/storefront/recovery-step2-otp';
import { getTranslations } from 'next-intl/server';
import { localizedUrl } from '@/lib/seo/site';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: 'authScreens.meta' });
	return {
		title: t('otpTitle'),
		description: t('otpDescription'),
		alternates: { canonical: localizedUrl(locale, 'recuperar-contraseña/paso-2') },
		robots: { index: false, follow: false },
	};
}

export default async function RecoveryStep2Page({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	return <RecoveryStep2OTP locale={locale} />;
}
