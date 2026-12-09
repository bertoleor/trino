'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';

const BRAND_EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
const FEEDBACK_DURATION = 0.16;

export function ManifestoHero({ locale }: { locale: string }) {
  const t = useTranslations('manifesto.hero');
  const reduceMotion = useReducedMotion() ?? false;
  const feedbackTransition = getFeedbackTransition(reduceMotion);

  return (
    <section className="w-full px-4 py-10 lg:py-16 bg-cream border-b-ink border-[4px] relative overflow-hidden">
      {/* Decorative background elements */}
      <motion.div
        initial={reduceMotion ? undefined : { scale: 0 }}
        animate={reduceMotion ? undefined : { scale: 1 }}
        transition={getSceneTransition(reduceMotion)}
        className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-lemon border-ink border-[4px] pointer-events-none -z-10 opacity-80"
      />
      <motion.div
        initial={reduceMotion ? undefined : { scale: 0 }}
        animate={reduceMotion ? undefined : { scale: 1 }}
        transition={getSceneTransition(reduceMotion)}
        className="absolute bottom-10 left-6 w-16 h-16 rounded-full bg-pink border-ink border-[2px] pointer-events-none -z-10"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Upper Badge & Index */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="flex flex-wrap items-center justify-between gap-4 mb-8"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-lemon border-ink border-[2px] shadow-pop-sm">
            <ShieldCheck aria-hidden="true" className="h-5 w-5 text-ink" />
            <span className="font-label text-sm font-bold uppercase tracking-wider text-ink">{t('badge')}</span>
          </span>
          <div className="flex items-center gap-2 font-label text-xs font-bold uppercase tracking-widest bg-white px-4 py-2 rounded-full border-ink border-[2px] shadow-pop-sm">
            <span>{t('edition')}</span>
            <span className="text-zinc-400">/</span>
            <span>{t('docType')}</span>
          </div>
        </motion.div>

        {/* Main Grid Hero */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          {/* Text Column */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="lg:col-span-7 space-y-6"
          >
            <motion.h1
              initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-ink leading-[1.05]"
            >
              {t('titleLead')}
              <motion.span
                initial={reduceMotion ? undefined : { rotate: 0 }}
                animate={reduceMotion ? undefined : { rotate: -1 }}
                transition={getSceneTransition(reduceMotion)}
                className="relative inline-block px-3 py-1 bg-pink text-ink border-ink border-[3px] rounded-xl shadow-pop rotate-[-1deg]"
              >
                {t('titleAccent1')}
              </motion.span>
              Cero perfección.
              <motion.span
                initial={reduceMotion ? undefined : { rotate: 0 }}
                animate={reduceMotion ? undefined : { rotate: 1.5 }}
                transition={getSceneTransition(reduceMotion)}
                className="relative inline-block px-3 py-1 bg-lemon text-ink border-ink border-[3px] rounded-xl shadow-pop rotate-[1.5deg]"
              >
                {t('titleAccent2')}
              </motion.span>
            </motion.h1>

            <motion.p
              initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="font-body text-lg text-ink/90 max-w-xl leading-relaxed pt-2"
            >
              {t('body')}
            </motion.p>

            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="flex flex-wrap items-center gap-4 pt-4"
            >
              <motion.a
                href="#principios"
                whileHover={reduceMotion ? undefined : { x: 2, y: 2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                transition={getFeedbackTransition(reduceMotion)}
                className="h-14 px-8 rounded-full bg-ink text-cream border-ink border-[2px] font-label text-lg font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-pop hover:-translate-x-[2px] hover:-translate-y-[2px] transition-all"
              >
                {t('ctaPrimary')}
                <ArrowDown aria-hidden="true" className="h-5 w-5" />
              </motion.a>

              <div className="flex items-center gap-3 px-5 py-3 rounded-full bg-white border-ink border-[2px] shadow-pop-sm">
                <motion.span
                  animate={reduceMotion ? undefined : { scale: [1, 1.3, 1] }}
                  transition={reduceMotion ? undefined : { duration: 1, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-3 h-3 rounded-full bg-aqua animate-pulse"
                  aria-hidden="true"
                />
                <span className="font-label text-xs font-bold uppercase text-ink">{t('ctaSecondary')}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual Hero Frame */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="lg:col-span-5 relative"
          >
            {/* Main Card Frame */}
            <div className="relative bg-white p-3 rounded-xl border-ink border-[3px] shadow-pop-xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border-ink border-[2px] bg-cream">
                <img
                  src="/images/manifesto/hero-portrait.webp"
                  alt="Campaña viral trino. beauty"
                  className="w-full h-full object-cover"
                />
                {/* Bottom caption overlay */}
                <div className="absolute bottom-3 left-3 right-3 bg-cream border-ink border-[2px] p-3 rounded-md shadow-pop">
                  <span className="font-label text-xs font-bold uppercase text-orange block tracking-widest font-bold">
                    {t('visual.caption')}
                  </span>
                  <p className="font-title text-base font-bold text-ink">
                    {t('visual.captionBody')}
                  </p>
                </div>
              </div>

              {/* Sticker 1: Top Right Floating Stamp */}
              <motion.div
                initial={reduceMotion ? undefined : { rotate: 0, scale: 0.8 }}
                animate={reduceMotion ? undefined : { rotate: 12, scale: 1 }}
                transition={getSceneTransition(reduceMotion)}
                className="absolute -top-6 -right-6 bg-cobalt text-cream p-3 rounded-full border-ink border-[2px] shadow-pop rotate-12 flex flex-col items-center justify-center w-24 h-24 text-center"
              >
                <Sparkles aria-hidden="true" className="h-6 w-6" />
                <span className="font-label text-xs font-bold leading-tight">{t('visual.sticker1')}</span>
              </motion.div>

              {/* Sticker 2: Left Middle Badge */}
              <motion.div
                initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={getSceneTransition(reduceMotion)}
                className="absolute -left-6 top-1/2 -translate-y-1/2 bg-orange text-cream p-3 rounded-full border-ink border-[2px] shadow-pop rotate-12 flex flex-col items-center justify-center w-24 h-24 text-center"
              >
                <Zap aria-hidden="true" className="h-6 w-6" />
                <span className="font-label text-xs font-bold leading-tight">PIGMENTO PURO</span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}