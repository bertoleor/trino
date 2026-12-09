'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';

export function ManifestoCta({ locale }: { locale: string }) {
  const t = useTranslations('manifesto.cta');
  const reduceMotion = useReducedMotion() ?? false;
  const feedbackTransition = getFeedbackTransition(reduceMotion);

  return (
    <section className="w-full px-4 py-16 bg-cobalt text-cream relative overflow-hidden">
      {/* Neo-pop decorative dots */}
      <motion.div
        initial={reduceMotion ? undefined : { scale: 0 }}
        animate={reduceMotion ? undefined : { scale: 1 }}
        transition={getSceneTransition(reduceMotion)}
        className="absolute -top-10 -left-10 w-44 h-44 rounded-full bg-lemon border-ink border-[4px] pointer-events-none opacity-90"
      />
      <motion.div
        initial={reduceMotion ? undefined : { scale: 0 }}
        animate={reduceMotion ? undefined : { scale: 1 }}
        transition={getSceneTransition(reduceMotion)}
        className="absolute -bottom-12 -right-12 w-56 h-56 rounded-full bg-pink border-ink border-[4px] pointer-events-none opacity-90"
      />

      <div className="max-w-4xl mx-auto relative z-10 text-center space-y-8">
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-lemon text-ink border-ink border-[2px] shadow-pop-sm font-label text-sm font-bold uppercase"
        >
          <span aria-hidden="true">⚡</span>
          {t('badge')}
        </motion.div>

        <motion.h2
          initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-cream leading-none"
        >
          {t('title')}
        </motion.h2>

        <motion.p
          initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="font-body text-lg text-cream/90 max-w-xl mx-auto leading-relaxed"
        >
          {t('body')}
        </motion.p>

        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-4"
        >
          <motion.a
            href="/tienda"
            whileHover={reduceMotion ? undefined : { x: 2, y: 2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            transition={getFeedbackTransition(reduceMotion)}
            className="w-full sm:w-auto h-14 px-8 rounded-full bg-pink text-ink border-ink border-[3px] font-label text-lg font-bold uppercase tracking-wider flex items-center justify-center gap-3 shadow-pop hover:-translate-x-[2px] hover:-translate-y-[2px] transition-all font-bold"
          >
            {t('ctaPrimary')}
            <ArrowRight aria-hidden="true" className="h-5 w-5" />
          </motion.a>

          <motion.a
            href="/login"
            whileHover={reduceMotion ? undefined : { x: 2, y: 2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            transition={getFeedbackTransition(reduceMotion)}
            className="w-full sm:w-auto h-14 px-8 rounded-full bg-white text-ink border-ink border-[3px] font-label text-lg font-bold uppercase tracking-wider flex items-center justify-center gap-3 shadow-pop hover:-translate-x-[2px] hover:-translate-y-[2px] transition-all font-bold"
          >
            {t('ctaSecondary')}
          </motion.a>
        </motion.div>

        {/* Quick badges row */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={getSceneTransition(reduceMotion)}
          className="pt-8 flex flex-wrap items-center justify-center gap-8 font-label text-xs font-bold uppercase tracking-widest text-cream/90"
        >
          {(t('badges') as unknown as string[]).map((badge: string, index: number) => (
            <motion.span
              key={index}
              initial={reduceMotion ? undefined : { opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={getSceneTransition(reduceMotion)}
              className="flex items-center gap-2"
            >
              <span aria-hidden="true">✦</span>
              {badge}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}