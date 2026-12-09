'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';

export function CheckoutCtaSection({ locale }: { locale: string }) {
  const t = useTranslations('checkoutConfirmation.ctaSection');
  const reduceMotion = useReducedMotion() ?? false;
  const feedbackTransition = getFeedbackTransition(reduceMotion);

  return (
    <motion.section
      initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={getSceneTransition(reduceMotion)}
      className="max-w-7xl mx-auto px-4 pt-10 w-full"
    >
      <div className="bg-cobalt border-ink border-[3px] p-6 md:p-8 shadow-pop-xl text-cream flex flex-col md:flex-row items-center justify-between gap-6">
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="space-y-2 text-center md:text-left"
        >
          <motion.span
            initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="inline-block bg-lemon text-ink font-label text-sm font-bold uppercase px-3 py-1 border-ink border-[1.5px] font-bold"
          >
            ¿Te quedaste con ganas de más glow?
          </motion.span>

          <motion.h2
            initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight"
          >
            DESCUBRÍ NUEVOS DROPS VIRALES
          </motion.h2>

          <motion.p
            initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="font-body text-base text-blue-100 max-w-xl"
          >
            Nuevos ingresos de marcas internacionales todos los jueves a las 19:00 hs. Mirá las tendencias que son furor en TikTok antes de que se agoten.
          </motion.p>
        </motion.div>

        <motion.a
          href="/tienda"
          initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={getSceneTransition(reduceMotion)}
          whileHover={reduceMotion ? undefined : { x: 2, y: 2, transition: getFeedbackTransition(reduceMotion) }}
          whileTap={reduceMotion ? undefined : { scale: 0.98, transition: getFeedbackTransition(reduceMotion) }}
          className="bg-lemon hover:bg-white text-ink px-8 py-4 font-display text-sm font-bold uppercase tracking-wider border-ink border-[2.5px] shadow-pop hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all text-center whitespace-nowrap shrink-0"
        >
          Explorar el Catálogo Completo ➔
          <ArrowRight aria-hidden="true" className="h-5 w-5 ml-2" />
        </motion.a>
      </div>
    </motion.section>
  );
}