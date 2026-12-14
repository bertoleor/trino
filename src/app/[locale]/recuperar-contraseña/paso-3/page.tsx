import type { Metadata } from 'next';
import { RecoveryStep3Password } from '@/components/storefront/recovery-step3-password';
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
		title: t('passwordTitle'),
		description: t('passwordDescription'),
		alternates: { canonical: localizedUrl(locale, 'recuperar-contraseña/paso-3') },
		robots: { index: false, follow: false },
	};
}

export default async function RecoveryStep3Page({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	return <RecoveryStep3Password locale={locale} />;
}
