import { ContactChannels } from './contact-channels';
import { ContactCommitment } from './contact-commitment';
import { ContactFAQ } from './contact-faq';
import { ContactForm } from './contact-form';
import { ContactHero } from './contact-hero';

export function ContactPage({ locale }: { locale: string }) {
	return (
		<div className="min-h-screen bg-cream">
			<ContactHero locale={locale} />
			<ContactChannels locale={locale} />
			<ContactForm locale={locale} />
			<ContactFAQ locale={locale} />
			<ContactCommitment locale={locale} />
		</div>
	);
}
