'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Search, Sparkles, Truck, CreditCard, Zap, Heart } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';

const BRAND_EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
const FEEDBACK_DURATION = 0.16;

interface CheckoutStep2HeroProps {
  locale: string;
  activeStep: number;
}

export function CheckoutStep2Hero({ locale, activeStep = 2 }: CheckoutStep2HeroProps) {
  const t = useTranslations('checkoutStep2.header');
  const tStepper = useTranslations('checkoutStep2.stepper');
  const reduceMotion = useReducedMotion() ?? false;
  const feedbackTransition = getFeedbackTransition(reduceMotion);

  const STEPS = [
    { label: tStepper('step1Label'), title: tStepper('step1Name'), completed: true },
    { label: tStepper('step2Label'), title: tStepper('step2Title'), active: true, status: tStepper('status') },
    { label: tStepper('step3Label'), title: tStepper('step3Title') },
  ];

  return (
    <>
      {/* Top Ticker */}
      <motion.div
        initial={reduceMotion ? undefined : { x: 0 }}
        animate={reduceMotion ? undefined : { x: -50 }}
        transition={reduceMotion ? undefined : { duration: 20, repeat: Infinity, ease: 'linear' }}
        className="w-full bg-ink text-cream py-2 px-4 border-b-ink border-[2px] overflow-hidden"
      >
        <div className="flex items-center gap-6 overflow-x-auto whitespace-nowrap font-label text-xs font-bold tracking-wider uppercase text-cream">
          {t('ticker.freeShipping')}
          <span className="text-pink">•</span>
          {t('ticker.installments')}
          <span className="text-pink">•</span>
          {t('ticker.sameDay')}
          <span className="text-pink">•</span>
          {t('ticker.original')}
          {/* Duplicate for seamless loop */}
          {t('ticker.freeShipping')}
          <span className="text-pink">•</span>
          {t('ticker.installments')}
          <span className="text-pink">•</span>
          {t('ticker.sameDay')}
          <span className="text-pink">•</span>
          {t('ticker.original')}
        </div>
      </motion.div>

      {/* Header Navigation */}
      <header className="h-20 border-b-ink border-[3px] bg-cream sticky top-0 z-30">
        <div className="w-full max-w-[1360px] mx-auto px-4 lg:px-12 h-full flex items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            <a className="text-3xl md:text-4xl font-display font-black tracking-tight text-ink flex items-baseline hover:opacity-90 transition-opacity" href="/">
              trino<span className="text-pink text-4xl font-black">.</span>
            </a>
            <nav className="hidden xl:flex items-center gap-3 font-label">
              <a className="px-3.5 py-1.5 rounded-full border-2 border-transparent hover:border-ink hover:bg-lemon transition-all uppercase" href="/tienda">Catálogo</a>
              <a className="px-3.5 py-1.5 rounded-full border-2 border-transparent hover:border-ink hover:bg-pink transition-all uppercase" href="/marcas">Marcas</a>
              <a className="px-3.5 py-1.5 rounded-full border-2 border-transparent hover:border-ink hover:bg-pink transition-all uppercase flex items-center gap-1.5" href="/drops">
                Drops <span className="bg-pink text-[10px] text-white px-1.5 py-0.5 border border-ink rounded-none">HOT</span>
              </a>
              <a className="px-3.5 py-1.5 rounded-full border-2 border-transparent hover:border-ink hover:bg-lemon transition-all uppercase flex items-center gap-1.5" href="/test-de-tono">
                <span className="material-symbols-outlined text-[16px]">auto_awesome</span> Test de Tono MUA
              </a>
            </nav>
          </div>
          <div className="flex-1 max-w-md hidden md:block">
            <div className="relative flex items-center">
              <input className="w-full bg-white border-ink border-[3px] px-4 py-2 text-ink text-sm font-medium focus:outline-none focus:shadow-pop placeholder:text-zinc-500 rounded-none" placeholder="Buscar marcas virales, glazes, serums..." type="text" />
              <button className="absolute right-0 top-0 bottom-0 px-4 bg-pink text-ink border-l-ink border-[3px] flex items-center justify-center hover:bg-lemon transition-colors rounded-none" type="button">
                <span className="material-symbols-outlined text-[20px]">search</span>
              </button>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a className="w-10 h-10 rounded-full bg-white border-ink border-[3px] flex items-center justify-center shadow-pop-sm hover:bg-lemon transition-colors" href="/wishlist" title="Guardados">
              <span className="material-symbols-outlined text-[20px]">favorite</span>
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
        <div className="max-w-[1360px] mx-auto flex flex-wrap items-center justify-between gap-3 text-xs tracking-wider uppercase font-label font-black">
          <div className="flex items-center flex-wrap gap-2 text-ink">
            <span className="inline-block w-2.5 h-2.5 bg-pink border border-ink animate-pulse" aria-hidden="true" />
            <span className="font-black bg-ink text-cream px-2 py-0.5 border border-ink rounded-none">STOCK VIRAL RESERVADO</span>
            <span>TUS PRODUCTOS ESTÁN BLOQUEADOS POR</span>
            <span className="px-2 py-0.5 bg-pink text-ink border-2 border-ink font-black text-xs rounded-none" id="timer">11:36 MIN</span>
          </div>
          <div className="flex items-center gap-2 text-ink font-display font-black text-xs">
            <span className="bg-aqua px-2.5 py-1 border-2 border-ink text-ink shadow-pop-sm rounded-none">PASO 2 DE 3 · SELECCIÓN DE ENVÍO ⚡</span>
          </div>
        </div>
      </motion.div>

      {/* Stepper */}
      <motion.section
        initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={getSceneTransition(reduceMotion)}
        className="w-full max-w-[1360px] mx-auto px-4 py-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Paso 1: Completed */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="flex items-center gap-3 bg-white p-3.5 border-ink border-[2.5px] shadow-pop-sm rounded-none"
          >
            <div className="w-8 h-8 rounded-full bg-aqua border-ink border-[2px] flex items-center justify-center font-display text-sm text-ink">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">check</span>
            </div>
            <div>
              <span className="font-label text-xs uppercase tracking-wider text-zinc-500 block">PASO 1</span>
              <span className="font-display text-sm text-ink">Contacto</span>
            </div>
          </motion.div>

          {/* Paso 2: Active */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="flex items-center gap-3 bg-pink p-3.5 border-ink border-[3px] shadow-pop rounded-none"
          >
            <div className="w-8 h-8 rounded-full bg-lemon border-ink border-[2px] flex items-center justify-center font-display text-sm text-ink animate-pulse">★</div>
            <div className="flex-1">
              <span className="font-label text-xs uppercase tracking-wider text-ink font-bold block">PASO ACTUAL</span>
              <span className="font-display text-sm text-ink">¡Listo, ya es tuyo!</span>
            </div>
            <span className="bg-ink text-cream text-xs font-bold uppercase px-2 py-1 border border-ink rounded-none">OK</span>
          </motion.div>

          {/* Paso 3: Inactive */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="p-4 bg-white border-ink border-[3px] shadow-pop opacity-80 flex items-center justify-between rounded-none"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-cream text-ink border-ink border-[2px] flex items-center justify-center font-display text-sm rounded-none">03</div>
              <div>
                <p className="text-[0.65rem] font-black tracking-widest text-zinc-500 uppercase">03. MÉTODO DE PAGO</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Stock Reserve Banner */}
      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={getSceneTransition(reduceMotion)}
        className="w-full bg-lemon border-b-ink border-[3px] py-2 px-4 lg:px-12"
      >
        <div className="max-w-[1360px] mx-auto flex flex-wrap items-center justify-between gap-3 text-xs tracking-wider uppercase font-black">
          <div className="flex items-center flex-wrap gap-2 text-ink">
            <span className="inline-block w-2.5 h-2.5 bg-pink border border-ink animate-pulse" aria-hidden="true" />
            <span className="font-black">STOCK VIRAL RESERVADO</span>
            <span>TUS PRODUCTOS ESTÁN BLOQUEADOS POR</span>
            <span className="px-2 py-0.5 bg-pink text-ink border-2 border-ink font-black text-xs rounded-none">11:36 MIN</span>
          </div>
          <div className="flex items-center gap-2 text-ink font-display font-black text-xs">
            <span className="bg-aqua px-2.5 py-1 border-2 border-ink text-ink shadow-pop-sm rounded-none">PASO 2 DE 3 · SELECCIÓN DE ENVÍO ⚡</span>
          </div>
        </div>
      </motion.div>
    </>
  );
}