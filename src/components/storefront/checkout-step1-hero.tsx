'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Search, Sparkles, Truck, CreditCard, Zap, Heart } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';

const BRAND_EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
const FEEDBACK_DURATION = 0.16;

export function CheckoutStep1Hero({ locale }: { locale: string }) {
  const t = useTranslations('checkoutStep1.header');
  const reduceMotion = useReducedMotion() ?? false;
  const feedbackTransition = getFeedbackTransition(reduceMotion);

  return (
    <>
      {/* Top Ticker */}
      <motion.div
        initial={reduceMotion ? undefined : { x: 0 }}
        animate={reduceMotion ? undefined : { x: -50 }}
        transition={reduceMotion ? undefined : { duration: 20, repeat: Infinity, ease: 'linear' }}
        className="w-full bg-ink text-cream py-1.5 px-4 overflow-hidden border-b-ink border-[2px]"
      >
        <div className="flex items-center gap-6 overflow-x-auto whitespace-nowrap font-label text-xs font-bold tracking-wider uppercase text-cream">
          <span className="whitespace-nowrap flex items-center gap-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-pink animate-pulse" aria-hidden="true" />
            {t('ticker.freeShipping')}
          </span>
          <span className="text-pink">•</span>
          <span className="whitespace-nowrap flex items-center gap-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-lemon border border-ink" aria-hidden="true" />
            {t('ticker.installments')}
          </span>
          <span className="text-pink">•</span>
          <span className="whitespace-nowrap flex items-center gap-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-aqua border border-ink" aria-hidden="true" />
            {t('ticker.sameDay')}
          </span>
          <span className="text-pink">•</span>
          <span className="whitespace-nowrap flex items-center gap-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-pink border border-ink" aria-hidden="true" />
            {t('ticker.original')}
          </span>
          {/* Duplicate for seamless loop */}
          <span className="whitespace-nowrap flex items-center gap-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-pink animate-pulse" aria-hidden="true" />
            {t('ticker.freeShipping')}
          </span>
          <span className="text-pink">•</span>
          <span className="whitespace-nowrap flex items-center gap-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-lemon border border-ink" aria-hidden="true" />
            {t('ticker.installments')}
          </span>
          <span className="text-pink">•</span>
          <span className="whitespace-nowrap flex items-center gap-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-aqua border border-ink" aria-hidden="true" />
            {t('ticker.sameDay')}
          </span>
          <span className="text-pink">•</span>
          <span className="whitespace-nowrap flex items-center gap-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-pink border border-ink" aria-hidden="true" />
            {t('ticker.original')}
          </span>
        </div>
      </motion.div>

      {/* Header Navigation */}
      <header className="h-20 border-b-ink border-[3px] bg-cream sticky top-0 z-30">
        <div className="w-full max-w-7xl mx-auto px-4 lg:px-12 h-full flex items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            <a className="text-3xl md:text-4xl font-display font-black tracking-tight text-ink flex items-baseline hover:opacity-90 transition-opacity" href="/">
              trino<span className="text-pink text-4xl font-black">.</span>
            </a>
            <nav className="hidden xl:flex items-center gap-3 font-label">
              <a className="font-bold text-xs uppercase px-3 py-1.5 border-2 border-transparent hover:border-ink hover:bg-lemon text-ink transition-all rounded-none" href="/tienda">
                Catálogo
              </a>
              <a className="font-bold text-xs uppercase px-3 py-1.5 border-2 border-transparent hover:border-ink hover:bg-lemon text-ink transition-all rounded-none" href="/marcas">
                Marcas
              </a>
              <a className="font-bold text-xs uppercase px-3 py-1.5 border-2 border-transparent hover:border-ink hover:bg-lemon text-ink transition-all rounded-none flex items-center gap-1" href="/drops">
                Drops
                <span className="bg-pink text-[10px] text-white px-1.5 py-0.2 border border-ink rounded-none">HOT</span>
              </a>
              <a className="font-bold text-xs uppercase px-3 py-1.5 border-2 border-transparent hover:border-ink hover:bg-lemon text-ink transition-all rounded-none flex items-center gap-1" href="/test-de-tono">
                <span className="material-symbols-outlined text-[16px]">auto_awesome</span> Test de Tono MUA
              </a>
            </nav>
          </div>
          <div className="flex-1 max-w-md hidden md:block">
            <div className="relative flex items-center">
              <input
                className="w-full bg-white border-ink border-[3px] px-4 py-2 text-ink text-sm font-medium focus:outline-none focus:shadow-pop placeholder:text-zinc-500 rounded-none"
                placeholder={t('search')}
                type="text"
              />
              <button className="absolute right-0 top-0 bottom-0 px-4 bg-pink text-ink border-l-ink border-[3px] flex items-center justify-center hover:bg-lemon transition-colors rounded-none" type="button">
                <Search aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a className="w-10 h-10 rounded-full bg-white border-ink border-[3px] flex items-center justify-center shadow-pop-sm hover:bg-lemon transition-colors" href="/wishlist" title="Guardados">
              <Heart aria-hidden="true" className="h-5 w-5 text-ink" />
            </a>
            <a className="relative w-10 h-10 rounded-full bg-lemon border-ink border-[3px] flex items-center justify-center shadow-pop-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all" href="/bolsa" title="Bolsa de compras">
              <span className="material-symbols-outlined text-[22px]">shopping_bag</span>
              <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-orange border-ink border-[3px] text-white font-display text-[10px] font-bold flex items-center justify-center">2</span>
            </a>
            <div className="flex items-center gap-2 pl-2">
              <div className="w-10 h-10 rounded-full bg-pink border-ink border-[3px] overflow-hidden shadow-pop-sm">
                <img alt="Sofía M." className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDn52ZhwVk2HVzyst4rVcnSZw9I9pT-T8vzvVUUXTfYMakBTyuOwzDirAki8265AQn2U6cLN7ASzNpYm8VwbnkMU4pkXuEWzen1bBuDdO0ut7n6UPk5yghR1YJedclhV4OuOZsqX3UKaeabqA3Q1CKWigYQyHjMwa7NaGiGEVnSgPZmf1eyujpsqPgqKQmWe-Nuvcf7IuDMq7creOv14hiaQOvMWgLfMc3-6NfO-Vyo" />
              </div>
              <span className="hidden xl:inline font-display font-bold text-sm">Sofía M.</span>
            </div>
          </div>
        </div>
      </header>

      {/* Timer & Status Banner */}
      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={getSceneTransition(reduceMotion)}
        className="w-full bg-lemon border-b-ink border-[3px] py-2.5 px-4 lg:px-12"
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs tracking-wider uppercase font-label font-black">
          <div className="flex items-center flex-wrap gap-2 text-ink">
            <span className="inline-block w-2.5 h-2.5 bg-pink border border-ink animate-pulse" aria-hidden="true" />
            <span className="font-black bg-ink text-lemon px-2 py-0.5 border border-ink rounded-none">STOCK VIRAL RESERVADO</span>
            <span>TUS PRODUCTOS ESTÁN BLOQUEADOS POR</span>
            <span className="px-2 py-0.5 bg-pink text-ink border-2 border-ink font-black text-sm rounded-none" id="timer">11:36 MIN</span>
          </div>
          <div className="hidden md:flex items-center gap-2 text-ink font-display font-black text-xs">
            <span className="bg-aqua px-2.5 py-1 border-2 border-ink text-ink shadow-pop-sm rounded-none">PASO 1 DE 3 · CONTACTO Y ENTREGA ⚡</span>
          </div>
        </div>
      </motion.div>
    </>
  );
}