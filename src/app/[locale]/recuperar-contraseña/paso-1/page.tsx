import type { Metadata } from 'next';
import { RecoveryStep1Form } from '@/components/storefront/recovery-step1-form';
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
		title: t('recoveryTitle'),
		description: t('recoveryDescription'),
		alternates: { canonical: localizedUrl(locale, 'recuperar-contraseña/paso-1') },
		robots: { index: false, follow: false },
	};
}

export default async function RecoveryStep1Page({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	return <RecoveryStep1Form locale={locale} />;
}
