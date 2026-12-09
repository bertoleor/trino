'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';

export function CheckoutClubPoints({ locale }: { locale: string }) {
  const t = useTranslations('checkoutConfirmation.clubPoints');
  const reduceMotion = useReducedMotion() ?? false;
  const feedbackTransition = getFeedbackTransition(reduceMotion);

  return (
    <motion.section
      initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={getSceneTransition(reduceMotion)}
      className="bg-lilac border-ink border-[3px] shadow-pop-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6"
    >
      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={getSceneTransition(reduceMotion)}
        className="flex items-center gap-4"
      >
        <div className="w-16 h-16 rounded-full bg-lemon border-ink border-[2.5px] flex items-center justify-center font-display text-2xl shadow-pop-sm">
          <Sparkles aria-hidden="true" className="h-8 w-8 text-ink" />
        </div>
        <div>
          <span className="font-label text-sm uppercase font-bold text-ink tracking-wider block">{t('label')}</span>
          <motion.h3
            initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="font-title text-xl font-bold text-ink uppercase"
          >
            {t('pointsAdded')}
          </motion.h3>
          <motion.p
            initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="font-body text-sm text-ink mt-0.5"
          >
            {t('totalPoints')}
          </motion.p>
        </div>
      </motion.div>

      <motion.button
        type="button"
        initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={getSceneTransition(reduceMotion)}
        whileHover={reduceMotion ? undefined : { x: 2, y: 2, transition: feedbackTransition }}
        whileTap={reduceMotion ? undefined : { scale: 0.98, transition: feedbackTransition }}
        className="bg-cream hover:bg-white text-ink border-ink border-[2px] px-5 py-2.5 font-display text-sm font-bold uppercase whitespace-nowrap shadow-pop-sm"
      >
        {t('cta')}
        <ArrowRight aria-hidden="true" className="h-4 w-4 ml-2" />
      </motion.button>
    </motion.section>
  );
}