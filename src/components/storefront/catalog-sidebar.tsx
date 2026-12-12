/* eslint-disable max-lines -- Stitch-derived presentational component; splitting into subcomponents is tracked debt, deferred to keep the design section atomic (see docs/DESIGN.md). ticket: lint/design-section-size */
'use client';
import { ChevronDown, Filter, Heart, Search, X } from 'lucide-react';
import { cubicBezier, motion, useReducedMotion } from 'motion/react';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

const BRAND_EASE = cubicBezier(0.2, 0.8, 0.2, 1);

interface BrandFilter {
	id: string;
	name: string;
	count: number;
	selected: boolean;
}

interface CategoryFilter {
	id: string;
	name: string;
	count: number;
	selected: boolean;
}

interface SidebarProps {
	locale: string;
	brands: BrandFilter[];
	categories: CategoryFilter[];
	selectedBrands: string[];
	onBrandToggle: (_id: string) => void;
	selectedCategories: string[];
	onCategoryToggle: (_id: string) => void;
}

// eslint-disable-next-line complexity -- design-driven conditional copy/styling; extracting helpers would scatter the section. ticket: lint/design-branching
export function CatalogSidebar({
	locale: _locale,
	brands,
	categories,
	selectedBrands,
	onBrandToggle,
	selectedCategories: _selectedCategories,
	onCategoryToggle,
}: SidebarProps) {
	const t = useTranslations('catalog.sidebar');
	const reduceMotion = useReducedMotion() ?? false;
	const [openSections, setOpenSections] = useState<string[]>([
		'brands',
		'category',
		'availability',
		'origin',
		'price',
	]);

	const toggleSection = (section: string) => {
		setOpenSections((prev) =>
			prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
		);
	};

	return (
		<aside className="w-full bg-white rounded-[2rem] border-ink border-[3px] p-6 shadow-pop-xl space-y-7">
			{/* Header */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: -16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.3, ease: BRAND_EASE }}
				className="flex items-center justify-between border-b-ink border-[2px] pb-4"
			>
				<div className="flex items-center gap-2">
					<Filter aria-hidden="true" className="h-5 w-5 text-orange" />
					<h2 className="font-title text-lg font-bold uppercase tracking-wider text-ink">
						{t('title')}
					</h2>
				</div>
				<button
					type="button"
					className="font-label text-sm text-orange uppercase font-bold hover:underline"
				>
					{t('clearAll')}
				</button>
			</motion.div>

			{/* Active Filter Chips */}
			{selectedBrands.length > 0 && (
				<motion.div
					initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.1 }}
					className="space-y-2"
				>
					<span className="font-label text-xs uppercase tracking-wider text-zinc-500 block">
						{t('activeFilters')}
					</span>
					<div className="flex flex-wrap gap-2">
						{selectedBrands.map((brandId) => {
							const brand = brands.find((b) => b.id === brandId);
							return brand ? (
								<motion.span
									key={brand.id}
									initial={reduceMotion ? undefined : { opacity: 0, scale: 0.9 }}
									animate={{ opacity: 1, scale: 1 }}
									transition={{ duration: 0.2, ease: BRAND_EASE }}
									className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full bg-lemon border-ink border-[2px] font-label text-xs font-bold shadow-pop-sm text-ink"
								>
									Marca: {brand.name}
									<button
										type="button"
										onClick={() => onBrandToggle(brand.id)}
										className="w-5 h-5 rounded-full bg-ink text-white hover:bg-orange transition-colors flex items-center justify-center ml-0.5"
										title={t('clearBrand')}
									>
										<X aria-hidden="true" className="h-3 w-3" />
									</button>
								</motion.span>
							) : null;
						})}
						<motion.button
							type="button"
							onClick={() => selectedBrands.forEach((b) => onBrandToggle(b))}
							initial={reduceMotion ? undefined : { opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ duration: 0.2, ease: BRAND_EASE }}
							className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border-ink border-[2px] font-label text-xs font-bold text-orange shadow-pop-sm hover:bg-cream transition-all"
						>
							<X aria-hidden="true" className="h-3 w-3" />
							{t('clearBrand')}
						</motion.button>
					</div>
				</motion.div>
			)}

			{/* BRANDS SECTION */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.2 }}
				className={`space-y-3 border-t-ink border-[2px] pt-5 ${openSections.includes('brands') ? '' : 'hidden'}`}
			>
				<button
					type="button"
					onClick={() => toggleSection('brands')}
					className="flex items-center justify-between w-full"
				>
					<div className="flex items-center gap-2">
						<h3 className="font-title text-base uppercase tracking-wider font-bold text-ink">
							{t('sections.brands')}
						</h3>
						<span className="px-2 py-0.5 rounded-full bg-aqua border-ink border text-[10px] font-bold uppercase text-ink">
							{t('popular')}
						</span>
					</div>
					<Heart aria-hidden="true" className="h-5 w-5 text-orange" />
				</button>

				{openSections.includes('brands') && (
					<>
						{/* Quick Brand Search */}
						<div className="relative mt-3">
							<input
								type="text"
								placeholder={t('brandSearchPlaceholder')}
								className="w-full h-9 pl-8 pr-3 rounded-xl bg-cream border-ink border-[2px] font-body text-sm text-ink placeholder-zinc-500 focus:bg-white focus:outline-none shadow-pop-sm"
							/>
							<Search
								aria-hidden="true"
								className="absolute left-2 top-1/2 -translate-y-1/2 text-ink text-[16px]"
							/>
						</div>

						{/* Brands List */}
						<div className="space-y-2 font-body text-sm max-h-56 overflow-y-auto pr-1">
							{brands.map((brand) => (
								<motion.label
									key={brand.id}
									initial={reduceMotion ? undefined : { opacity: 0, x: -8 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{
										duration: 0.2,
										ease: BRAND_EASE,
										delay: brands.indexOf(brand) * 0.02,
									}}
									className={`flex items-center justify-between cursor-pointer p-1.5 rounded-lg border-ink border ${brand.selected ? 'bg-lemon/30 font-bold' : 'hover:bg-cream transition-colors'}`}
								>
									<span className="flex items-center gap-2 text-ink">
										<input
											type="checkbox"
											checked={brand.selected}
											onChange={() => onBrandToggle(brand.id)}
											className="w-4 h-4 rounded border-ink border-[2px] accent-orange cursor-pointer"
										/>
										<span>{brand.name}</span>
									</span>
									<span
										className={`text-xs font-bold px-2 py-0.5 rounded-full border-ink border ${brand.selected ? 'bg-lemon text-ink' : 'bg-cream text-zinc-500'}`}
									>
										{brand.count}
									</span>
								</motion.label>
							))}
						</div>

						<motion.button
							type="button"
							className="w-full text-center py-1.5 text-xs font-bold text-orange uppercase tracking-wider hover:underline flex items-center justify-center gap-1 mt-2"
						>
							<span>{t('viewAllBrands')}</span>
							<ChevronDown
								aria-hidden="true"
								className="h-4 w-4"
								style={{ fontVariationSettings: "'FILL' 1" }}
							/>
						</motion.button>
					</>
				)}
			</motion.div>

			{/* CATEGORY SECTION */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.3 }}
				className={`space-y-3 border-t-ink border-[2px] pt-5 ${openSections.includes('category') ? '' : 'hidden'}`}
			>
				<button
					type="button"
					onClick={() => toggleSection('category')}
					className="flex items-center justify-between w-full"
				>
					<h3 className="font-title text-base uppercase tracking-wider font-bold text-ink">
						{t('sections.category')}
					</h3>
					<ChevronDown
						aria-hidden="true"
						className={`h-5 w-5 ${openSections.includes('category') ? 'rotate-180' : ''}`}
						style={{ fontVariationSettings: "'FILL' 1", transition: 'transform 0.2s' }}
					/>
				</button>

				{openSections.includes('category') && (
					<motion.div
						initial={reduceMotion ? undefined : { height: 0, opacity: 0 }}
						animate={{ height: 'auto', opacity: 1 }}
						transition={{ duration: 0.28, ease: BRAND_EASE }}
						className="space-y-2.5 font-body text-sm overflow-hidden"
					>
						{categories.map((cat) => (
							<label
								key={cat.id}
								className={`flex items-center justify-between cursor-pointer group ${cat.selected ? 'font-bold' : ''}`}
							>
								<span className="flex items-center gap-2.5 text-ink">
									<input
										type="checkbox"
										checked={cat.selected}
										onChange={() => onCategoryToggle(cat.id)}
										className="w-4 h-4 rounded border-ink border-[2px] accent-orange cursor-pointer"
									/>
									{cat.name}
								</span>
								<span className="text-xs font-bold text-zinc-500 bg-cream px-2 py-0.5 rounded-full border-ink border">
									{cat.count}
								</span>
							</label>
						))}
					</motion.div>
				)}
			</motion.div>

			{/* AVAILABILITY SECTION */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.4 }}
				className={`space-y-3 border-t-ink border-[2px] pt-5 ${openSections.includes('availability') ? '' : 'hidden'}`}
			>
				<button
					type="button"
					onClick={() => toggleSection('availability')}
					className="flex items-center justify-between w-full"
				>
					<h3 className="font-title text-base uppercase tracking-wider font-bold text-ink">
						{t('sections.availability')}
					</h3>
					<ChevronDown
						aria-hidden="true"
						className={`h-5 w-5 ${openSections.includes('availability') ? 'rotate-180' : ''}`}
						style={{ fontVariationSettings: "'FILL' 1", transition: 'transform 0.2s' }}
					/>
				</button>

				{openSections.includes('availability') && (
					<motion.div
						initial={reduceMotion ? undefined : { height: 0, opacity: 0 }}
						animate={{ height: 'auto', opacity: 1 }}
						transition={{ duration: 0.28, ease: BRAND_EASE }}
						className="space-y-2 font-body text-sm"
					>
						{Object.entries(t('availabilityOptions')).map(([key, label]) => (
							<label key={key} className="flex items-center gap-2.5 cursor-pointer">
								<input
									type="checkbox"
									className="w-4 h-4 rounded border-ink border-[2px] accent-orange"
									defaultChecked={key === 'physicalStock' || key === 'immediateDispatch'}
								/>
								<span
									className={
										key === 'physicalStock' || key === 'immediateDispatch'
											? 'font-bold text-ink'
											: ''
									}
								>
									{label}
								</span>
							</label>
						))}
					</motion.div>
				)}
			</motion.div>

			{/* ORIGIN SECTION */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.5 }}
				className={`space-y-3 border-t-ink border-[2px] pt-5 ${openSections.includes('origin') ? '' : 'hidden'}`}
			>
				<button type="button" onClick={() => toggleSection('origin')} className="w-full">
					<h3 className="font-title text-base uppercase tracking-wider font-bold text-ink">
						{t('sections.origin')}
					</h3>
				</button>

				<motion.div
					initial={reduceMotion ? undefined : { height: 0, opacity: 0 }}
					animate={{ height: 'auto', opacity: 1 }}
					transition={{ duration: 0.28, ease: BRAND_EASE }}
					className="space-y-2 font-body text-sm"
				>
					{Object.entries(t('originOptions')).map(([key, label]) => (
						<label key={key} className="flex items-center gap-2.5 cursor-pointer">
							<input
								type="checkbox"
								className="w-4 h-4 rounded border-ink border-[2px] accent-orange"
								defaultChecked={key === 'officialDistribution' || key === 'warehouseStock'}
							/>
							<span
								className={
									key === 'officialDistribution' || key === 'warehouseStock'
										? 'font-bold text-ink'
										: ''
								}
							>
								{label}
							</span>
						</label>
					))}
				</motion.div>
			</motion.div>

			{/* PRICE RANGE SECTION */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.3, ease: BRAND_EASE, delay: 0.6 }}
				className={`space-y-3 border-t-ink border-[2px] pt-5 ${openSections.includes('price') ? '' : 'hidden'}`}
			>
				<button
					type="button"
					onClick={() => toggleSection('price')}
					className="flex items-center justify-between w-full"
				>
					<h3 className="font-title text-base uppercase tracking-wider font-bold text-ink">
						{t('sections.priceRange')}
					</h3>
					<span className="font-label text-sm font-bold text-orange">
						{t('priceRange.min')} - {t('priceRange.max')}
					</span>
				</button>

				{openSections.includes('price') && (
					<motion.div
						initial={reduceMotion ? undefined : { height: 0, opacity: 0 }}
						animate={{ height: 'auto', opacity: 1 }}
						transition={{ duration: 0.28, ease: BRAND_EASE }}
						className="space-y-2"
					>
						<input
							type="range"
							className="w-full accent-orange cursor-pointer"
							min="12"
							max="45"
							value="36"
						/>
						<div className="flex items-center justify-between gap-3 font-body text-sm">
							<div className="flex items-center gap-1 bg-cream px-3 py-1 rounded-lg border-ink border">
								<span className="text-xs text-zinc-500">$</span>
								<span className="font-bold">12.00</span>
							</div>
							<span className="text-sm font-bold">-</span>
							<div className="flex items-center gap-1 bg-cream px-3 py-1 rounded-lg border-ink border">
								<span className="text-xs text-zinc-500">$</span>
								<span className="font-bold">36.00</span>
							</div>
						</div>
					</motion.div>
				)}
			</motion.div>

			{/* CURATED ON DEMAND PROMO */}
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.4, ease: BRAND_EASE, delay: 0.7 }}
				className="p-4 rounded-xl bg-lemon border-ink border-[2px] shadow-pop-sm text-center space-y-2"
			>
				<span className="font-title text-base font-bold block">{t('curatedOnDemand.title')}</span>
				<p className="font-body text-sm text-ink">{t('curatedOnDemand.body')}</p>
				<button
					type="button"
					className="w-full py-2 px-3 rounded-full bg-ink text-white font-label text-sm font-bold uppercase hover:bg-orange transition-colors flex items-center justify-center gap-1 mx-auto"
				>
					{t('curatedOnDemand.cta')}
				</button>
			</motion.div>
		</aside>
	);
}
