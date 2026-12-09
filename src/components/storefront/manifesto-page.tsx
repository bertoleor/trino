import { ManifestoTicker } from './manifesto-ticker';
import { ManifestoHero } from './manifesto-hero';
import { ManifestoPrinciples } from './manifesto-principles';
import { ManifestoDuality } from './manifesto-duality';
import { ManifestoRefill } from './manifesto-refill';
import { ManifestoTeam } from './manifesto-team';
import { ManifestoCta } from './manifesto-cta';

export function ManifestoPage({ locale }: { locale: string }) {
  return (
    <div className="min-h-screen bg-cream">
      <ManifestoTicker locale={locale} />
      <ManifestoHero locale={locale} />
      <ManifestoPrinciples locale={locale} />
      <ManifestoDuality locale={locale} />
      <ManifestoRefill locale={locale} />
      <ManifestoTeam locale={locale} />
      <ManifestoCta locale={locale} />
    </div>
  );
}