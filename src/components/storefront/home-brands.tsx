import { getTranslations } from 'next-intl/server';

interface Brand {
  name: string;
  subtitle: string;
  bgClass: string;
  badgeClass: string;
  iconColor: string;
}

const BRANDS: Brand[] = [
  {
    name: 'Tower 28',
    subtitle: 'JuiceBalms & SOS Sprays',
    bgClass: 'bg-cream',
    badgeClass: 'bg-lemon border-ink',
    iconColor: 'text-ink',
  },
  {
    name: 'Rare Beauty',
    subtitle: 'Soft Pinch & Tinted Oils',
    bgClass: 'bg-pink/20',
    badgeClass: 'bg-pink border-ink',
    iconColor: 'text-ink',
  },
  {
    name: 'Saie Beauty',
    subtitle: 'Glowy Super Gel & Dew',
    bgClass: 'bg-aqua/20',
    badgeClass: 'bg-aqua border-ink',
    iconColor: 'text-ink',
  },
  {
    name: 'Summer Fridays',
    subtitle: 'Lip Butter Balm Series',
    bgClass: 'bg-lemon/30',
    badgeClass: 'bg-cobalt text-cream border-ink',
    iconColor: 'text-ink',
  },
];

export async function HomeBrands({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'home' });
  const tStore = await getTranslations({ locale, namespace: 'storefront' });

  return (
    <section className="w-full px-margin py-space-xl bg-cream border-b-[3px] border-ink">
      <div className="max-w-7xl mx-auto flex flex-col gap-space-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-label-ticker text-label-ticker uppercase px-3 py-1 bg-lilac border-[2px] border-ink shadow-pop-sm text-ink">
              CURADURÍA INTERNACIONAL
            </span>
            <h2 className="text-headline-lg text-ink uppercase tracking-tight mt-2" style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
              Marcas Virales Seleccionadas<span className="text-pink">.</span>
            </h2>
          </div>
          <p className="font-body-sm text-body-sm text-ink/80 max-w-sm">
            Unidades físicas limitadas directamente en Buenos Aires. Sin aduanas ni meses de espera por correo internacional.
          </p>
        </div>
        {/* Grid de Marcas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-space-md">
          {BRANDS.map((brand, index) => (
            <div
              key={brand.name}
              className={`bg-cream border-[3px] border-ink rounded-[16px] p-space-md shadow-pop hover:-translate-y-1 hover:shadow-pop-lg transition-all flex flex-col justify-between h-44 group cursor-pointer ${brand.bgClass}`}
            >
              <div className="flex items-center justify-between">
                <span className={`px-2 py-0.5 border-[1.5px] border-ink rounded-full text-[10px] font-black uppercase text-ink ${brand.badgeClass}`}>
                  EN DEPÓSITO
                </span>
                <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform" aria-hidden="true" style={{ color: brand.iconColor }}>
                  arrow_forward
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-black text-ink uppercase tracking-tighter" style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                  {brand.name}<span className="text-orange">.</span>
                </h3>
                <p className="font-body-sm text-body-sm text-ink/70 mt-0.5">
                  {brand.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}