import { ContactHero } from './contact-hero';
import { ContactChannels } from './contact-channels';
import { ContactForm } from './contact-form';
import { ContactFAQ } from './contact-faq';
import { ContactCommitment } from './contact-commitment';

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