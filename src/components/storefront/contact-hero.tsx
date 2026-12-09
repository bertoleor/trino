'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Search, Sparkles } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';

const BRAND_EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
const FEEDBACK_DURATION = 0.16;

export function ContactHero({ locale }: { locale: string }) {
  const t = useTranslations('contact.hero');
  const reduceMotion = useReducedMotion() ?? false;
  const feedbackTransition = getFeedbackTransition(reduceMotion);

  return (
    <section className="relative w-full border-b-ink border-[4px] bg-cream px-4 lg:px-12 py-10 lg:py-16 overflow-hidden">
      {/* Decorative elements */}
      <motion.div
        initial={reduceMotion ? undefined : { scale: 0 }}
        animate={reduceMotion ? undefined : { scale: 1 }}
        transition={getSceneTransition(reduceMotion)}
        className="absolute -top-12 -right-12 w-64 h-64 rounded-full bg-lemon border-ink border-[4px] pointer-events-none opacity-40"
      />
      <motion.div
        initial={reduceMotion ? undefined : { scale: 0, rotate: -12 }}
        animate={reduceMotion ? undefined : { scale: 1, rotate: 0 }}
        transition={getSceneTransition(reduceMotion)}
        className="absolute bottom-6 left-8 w-20 h-20 rounded-[2rem] bg-pink border-ink border-[4px] rotate-12 pointer-events-none opacity-30"
      />
      <motion.div
        initial={reduceMotion ? undefined : { rotate: 0 }}
        animate={reduceMotion ? undefined : { rotate: 45 }}
        transition={getSceneTransition(reduceMotion)}
        className="absolute top-1/2 right-1/4 w-12 h-12 bg-aqua border-ink border-[4px] rotate-45 pointer-events-none hidden xl:block"
      />

      <div className="max-w-6xl mx-auto relative z-10 flex flex-col items-center text-center">
        {/* Badge */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-aqua border-ink border-[2px] shadow-pop-sm mb-6 animate-pulse"
        >
          <Sparkles aria-hidden="true" className="h-5 w-5 text-ink" />
          <span className="font-label text-sm font-bold uppercase tracking-wider text-ink">{t('badge')}</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="font-display text-4xl md:text-5xl lg:text-6xl text-ink font-black tracking-tight max-w-4xl mb-6"
        >
          {t('titleLead')}
          <span className="bg-pink text-ink px-3 py-1 inline-block border-ink border-[2px] shadow-pop -rotate-1 rounded-md">{t('titleAccent')}</span>.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="font-body text-lg text-zinc-600 max-w-2xl mb-10"
        >
          {t('body')}
        </motion.p>

        {/* Search Bar */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="w-full max-w-2xl relative"
        >
          <div className="flex items-stretch bg-white border-ink border-[4px] rounded-full shadow-pop p-1.5 focus-within:-translate-x-[1px] focus-within:-translate-y-[1px] focus-within:shadow-pop-lg transition-all">
            <div className="flex items-center pl-4 pr-2 text-ink">
              <Search aria-hidden="true" className="h-6 w-6" />
            </div>
            <input
              className="w-full bg-transparent font-body text-base text-ink placeholder-zinc-500 focus:outline-none px-2 py-3"
              placeholder={t('searchPlaceholder')}
              type="text"
            />
            <motion.button
              type="button"
              whileHover={reduceMotion ? undefined : { scale: 1.02 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              transition={getFeedbackTransition(reduceMotion)}
              className="px-6 rounded-full bg-lemon hover:bg-lemon/80 text-ink border-ink border-[2px] font-label text-sm font-bold uppercase flex items-center justify-center gap-1 shadow-pop-sm active:translate-x-0.5 active:translate-y-0.5 transition-transform whitespace-nowrap"
            >
              <span>{t('search')}</span>
              <Sparkles aria-hidden="true" className="h-4 w-4" />
            </motion.button>
          </div>

          {/* Quick chips */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="flex flex-wrap items-center justify-center gap-2 mt-4 text-left"
          >
            <span className="font-label text-xs text-zinc-500 uppercase tracking-wider">{t('topSearchesLabel')}</span>
            {(t('topSearches') as unknown as string[]).map((search, index) => (
              <motion.button
                key={index}
                type="button"
                whileHover={reduceMotion ? undefined : { scale: 1.02 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                transition={getFeedbackTransition(reduceMotion)}
                className="px-3 py-1 rounded-full bg-white border-ink border-[2px] font-label text-xs text-ink hover:bg-lemon shadow-pop-sm transition-colors"
              >
                ✦ {search}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}