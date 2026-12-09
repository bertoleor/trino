import { getTranslations } from 'next-intl/server';

export async function HomeMarquee({ locale }: { locale: string }) {
  const tStore = await getTranslations({ locale, namespace: 'storefront' });

  const tickerItems = [
    tStore('marquee.shipping'),
    tStore('marquee.pickup'),
    tStore('marquee.multimarca'),
    tStore('marquee.installments'),
    tStore('marquee.usa_lots'),
    tStore('marquee.no_customs'),
  ];

  return (
    <div className="w-full bg-orange border-b-[3px] border-ink py-3 overflow-hidden select-none">
      <div className="flex items-center gap-6 whitespace-nowrap font-label-ticker text-label-ticker text-ink tracking-widest font-black uppercase animate-[marquee_20s_linear_infinite]">
        {tickerItems.map((item, i) => (
          <span key={i} className="flex items-center gap-2 whitespace-nowrap">
            <span className="text-orange">✦</span> {item}
          </span>
        ))}
        {tickerItems.map((item, i) => (
          <span key={i + 100} className="flex items-center gap-2 whitespace-nowrap">
            <span className="text-orange">✦</span> {item}
          </span>
        ))}
      </div>
    </div>
  );
}