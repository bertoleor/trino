import { HomeBiosecurity } from './home-biosecurity';
import { HomeBrands } from './home-brands';
import { HomeDrops } from './home-drops';
import { HomeFooter } from './home-footer';
import { HomeHero } from './home-hero';
import { HomeMarquee } from './home-marquee';
import { HomeReviews } from './home-reviews';
import { HomeToneTest } from './home-tone-test';
import { HomeUGC } from './home-ugc';

export function HomePage({ locale }: { locale: string }) {
	return (
		<div className="min-h-screen bg-cream">
			<HomeHero locale={locale} />
			<HomeMarquee locale={locale} />
			<HomeBrands locale={locale} />
			<HomeDrops locale={locale} />
			<HomeToneTest locale={locale} />
			<HomeUGC locale={locale} />
			<HomeReviews locale={locale} />
			<HomeBiosecurity locale={locale} />
			<HomeFooter locale={locale} />
		</div>
	);
}
