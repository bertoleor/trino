'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Sparkles, UserCheck, Verified } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';

const BRAND_EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
const FEEDBACK_DURATION = 0.16;

interface Pillar {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
}

const PILLARS: Pillar[] = [
  {
    icon: Sparkles,
    title: 'Cambio Gratis',
    desc: '30 días para probar tu tono'
  },
  {
    icon: UserCheck,
    title: 'MUA Humana',
    desc: 'Asesoría real 1 a 1'
  },
  {
    icon: Verified,
    title: 'Compra 100% Segura',
    desc: 'Pago encriptado y stock local'
  },
];

export function ContactCommitment({ locale }: { locale: string }) {
  const t = useTranslations('contact.commitment');
  const reduceMotion = useReducedMotion() ?? false;
  const feedbackTransition = getFeedbackTransition(reduceMotion);

  return (
    <motion.section
      initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={getSceneTransition(reduceMotion)}
      className="w-full bg-cobalt border-t-ink border-[4px] px-4 lg:px-12 py-10 lg:py-16 text-cream relative overflow-hidden"
    >
      {/* Decorative elements */}
      <motion.div
        initial={reduceMotion ? undefined : { scale: 0 }}
        animate={reduceMotion ? undefined : { scale: 1 }}
        transition={getSceneTransition(reduceMotion)}
        className="absolute -right-8 -bottom-8 w-48 h-48 bg-lemon border-ink border-[4px] rounded-full opacity-20 pointer-events-none"
      />
      <motion.div
        initial={reduceMotion ? undefined : { scale: 0, rotate: -12 }}
        animate={reduceMotion ? undefined : { scale: 1, rotate: 0 }}
        transition={getSceneTransition(reduceMotion)}
        className="absolute -top-10 -left-10 w-36 h-36 bg-pink border-ink border-[4px] rounded-full pointer-events-none opacity-20"
      />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Brand Statement */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="max-w-2xl text-center lg:text-left"
        >
          <motion.span
            initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lemon text-ink border-ink border-[2px] shadow-pop-sm font-label text-sm font-bold uppercase mb-3"
          >
            <span aria-hidden="true">✦</span>
            {t('badge')}
          </motion.span>

          <motion.h3
            initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="font-title text-2xl md:text-3xl font-black tracking-tight text-cream mb-3"
          >
            {t('title')}
          </motion.h3>

          <motion.p
            initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="font-body text-lg text-cream/90"
          >
            {t('body')}
          </motion.p>
        </motion.div>

        {/* Trust Pillars */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={getSceneTransition(reduceMotion)}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full lg:w-auto shrink-0"
        >
          {PILLARS.map((pillar, index) => (
            <motion.div
              key={index}
              initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="bg-cream text-ink border-ink border-[3px] rounded-[2rem] p-4 shadow-pop-lg flex flex-col items-center text-center"
            >
              <motion.div
                initial={reduceMotion ? undefined : { scale: 0 }}
                animate={reduceMotion ? undefined : { scale: 1 }}
                transition={getSceneTransition(reduceMotion)}
                className="w-12 h-12 rounded-full bg-pink border-ink border-[2px] flex items-center justify-center mb-2"
              >
                <pillar.icon aria-hidden="true" className="h-6 w-6 text-ink" />
              </motion.div>

              <motion.span
                initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={getSceneTransition(reduceMotion)}
                className="font-title text-lg font-bold leading-tight mb-1"
              >
                {pillar.title}
              </motion.span>

              <motion.p
                initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={getSceneTransition(reduceMotion)}
                className="font-body text-sm text-zinc-600"
              >
                {pillar.desc}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}