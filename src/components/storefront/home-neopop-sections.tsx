import Image from 'next/image';
import { homeNeopopCopy } from './home-neopop-copy';

export function HomeNeopopHero({ _locale }: { _locale: string }) {
	return (
		<section
			data-purpose="home-hero"
			className="w-full px-margin py-space-xl lg:py-space-2xl bg-cream border-b-[3px] border-ink"
		>
			<div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
				{/* Columna Izquierda: Copywriting, Pill, CTAs */}
				<div className="lg:col-span-7 flex flex-col items-start gap-space-md">
					{/* Chip de alerta stock */}
					<div className="inline-flex items-center gap-2 px-4 py-2 bg-lemon border-[3px] border-ink shadow-pop-sm rounded-full">
						<span className="w-2.5 h-2.5 rounded-full bg-orange animate-pulse" aria-hidden="true" />
						<span className="font-label-ticker text-label-ticker text-ink uppercase tracking-wider font-extrabold">
							NUEVO DROP PRIMAVERA · EN STOCK PALERMO SOHO
						</span>
					</div>
					{/* Título Display Fredoka */}
					<h1
						className="text-display-hero text-ink tracking-tight uppercase leading-[0.95]"
						style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}
					>
						Belleza que hace ruido<span className="text-pink">.</span>
						<br />
						<span className="bg-pink px-3 py-1 inline-block -rotate-1 border-[3px] border-ink shadow-pop-lg mt-2">
							Tu próximo favorito
						</span>
					</h1>
					{/* Bajada */}
					<p className="font-body-lg text-body-lg text-ink/90 max-w-xl font-medium mt-2">
						Cosmética viral y tendencias multimarca seleccionadas a mano. Stock físico inmediato en
						Palermo Soho, CABA, sin esperas eternas de aduana ni sorpresas.
					</p>
					{/* Botones CTA */}
					<div className="flex flex-wrap items-center gap-space-md pt-space-sm w-full sm:w-auto">
						<a
							className="px-space-xl py-4 bg-ink text-cream font-label-lg text-label-lg uppercase rounded-full border-[3px] border-ink shadow-pop inline-flex items-center justify-center gap-2"
							href="/tienda"
						>
							ELEGÍ TU DROPS{' '}
							<span className="material-symbols-outlined text-[18px]" aria-hidden="true">
								arrow_forward
							</span>
						</a>
						<a
							className="px-space-xl py-4 bg-cream text-ink font-label-lg text-label-lg uppercase rounded-full border-[3px] border-ink shadow-pop hover:bg-lemon hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-pop-lg transition-all flex items-center justify-center gap-2"
							href="#test-de-tono"
						>
							<span className="material-symbols-outlined text-[20px]" aria-hidden="true">
								palette
							</span>{' '}
							HACÉ EL TEST DE TONO
						</a>
					</div>
					{/* Micro stats */}
					<div className="flex items-center gap-6 pt-space-xs text-ink">
						<div className="flex items-center gap-1 font-label-md text-label-md uppercase">
							<span
								className="material-symbols-outlined text-orange text-[18px]"
								aria-hidden="true"
							>
								verified
							</span>{' '}
							100% Originales USA
						</div>
						<div className="flex items-center gap-1 font-label-md text-label-md uppercase">
							<span className="material-symbols-outlined text-aqua text-[18px]" aria-hidden="true">
								bolt
							</span>{' '}
							Moto Express en CABA
						</div>
						<div className="flex items-center gap-1 font-label-md text-label-md uppercase">
							<span
								className="material-symbols-outlined text-cobalt text-[18px]"
								aria-hidden="true"
							>
								lock_reset
							</span>{' '}
							Precinto de Fábrica
						</div>
					</div>
				</div>
				{/* Columna Derecha: Tarjeta Neo-Pop con Modelo & Badges */}
				<div className="lg:col-span-5 flex justify-center">
					<div className="relative w-full max-w-md bg-lilac border-[4px] border-ink rounded-[24px] shadow-pop-xl p-4 pb-6 flex flex-col items-center">
						{/* Badge Flotante Superior: TRENDING TIKTOK */}
						<div className="absolute -top-4 -left-4 z-20 px-4 py-1.5 bg-pink text-ink border-[3px] border-ink rounded-full shadow-pop-sm font-label-ticker text-label-ticker tracking-wider uppercase flex items-center gap-1.5 -rotate-3">
							<span>TRENDING TIKTOK</span>
							<span className="material-symbols-outlined text-[16px] text-ink" aria-hidden="true">
								auto_awesome
							</span>
						</div>
						{/* Sticker Flotante Superior Derecho: Retiro Soho */}
						<div className="absolute -top-3 -right-3 z-20 w-16 h-16 rounded-full bg-lemon border-[3px] border-ink shadow-pop-sm flex flex-col items-center justify-center text-center rotate-6 leading-none">
							<span className="text-[9px] font-black uppercase">HOY</span>
							<span className="text-[11px] font-extrabold uppercase text-orange">SOHO</span>
						</div>
						{/* Marco Foto Imagen Modelo */}
						<div className="w-full overflow-hidden rounded-[16px] border-[3px] border-ink bg-cream relative aspect-[3/4]">
							<Image
								alt="Campaña viral trino. beauty drops de primavera"
								fill
								className="object-cover object-top hover:scale-105 transition-transform duration-500"
								src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4ZKxopcUtuYvPVCVQxQTtQtjJCIdVrjJtwlS1u-JNZYyLqzcB_Z288YPIqGY_XBIBYzoGfQJnnx5cNVCl1ipp8ZOBUD8BRDDDC-AInRCyoMa1QTvyhxbLbaoH2hZGKZqXZfasjQKx-OhOzHWNmL8OJTbUCSfpxanlZ3gNk4AGUc9amIEJPLJEjnBUR0bM6iQxH5NkpsroRrQKQLyr9JI5LDGsRbKQwSk5rU2lKizydAhOEkFPUVgfyQ"
								priority
								sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
							/>
							<div className="absolute bottom-2 left-2 px-2.5 py-1 bg-ink text-cream text-[10px] font-extrabold uppercase rounded-full border border-cream">
								Look Soft Glow
							</div>
						</div>
						{/* Sticker inferior con precio en ARS y Cuotas */}
						<div className="mt-4 w-full bg-cream border-[3px] border-ink rounded-[16px] p-3 shadow-pop flex items-center justify-between">
							<div className="flex flex-col">
								<span className="font-label-md text-label-md uppercase text-ink/70 tracking-wide">
									Drop Seleccionado
								</span>
								<span className="font-headline-sm text-headline-sm text-ink leading-tight font-extrabold">
									$24.500 ARS
								</span>
							</div>
							<div className="px-3 py-1 bg-aqua border-[2px] border-ink rounded-full text-ink font-label-md text-label-md font-extrabold">
								3 CUOTAS SIN INT.
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

export function HomeNeopopTicker({ locale }: { locale: string }) {
	const copy = homeNeopopCopy(locale).ticker;

	const tickerItems = copy.items.map((item) => (
		<span key={item} className="flex items-center gap-2 whitespace-nowrap">
			<span className="text-orange">✦</span> {item}
		</span>
	));

	return (
		<section
			data-purpose="home-ticker"
			className="w-full bg-orange border-b-[3px] border-ink py-3 overflow-hidden select-none"
		>
			<div className="flex items-center gap-6 whitespace-nowrap font-label-ticker text-label-ticker text-ink tracking-widest font-black uppercase animate-[marquee_20s_linear_infinite]">
				{tickerItems}
				{tickerItems}
			</div>
		</section>
	);
}
