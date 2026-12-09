'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Camera, Link2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';

export function CheckoutSocialShare({ locale }: { locale: string }) {
  const t = useTranslations('checkoutConfirmation.socialShare');
  const reduceMotion = useReducedMotion() ?? false;
  const feedbackTransition = getFeedbackTransition(reduceMotion);

  return (
    <motion.section
      initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={getSceneTransition(reduceMotion)}
      className="bg-pink border-ink border-[3px] shadow-pop-xl p-6 text-ink"
    >
      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={getSceneTransition(reduceMotion)}
        className="inline-block bg-ink text-cream font-label text-sm font-bold uppercase px-2.5 py-1 tracking-wider mb-3"
      >
        Ganá Crédito Instantáneo
      </motion.div>

      <motion.h3
        initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={getSceneTransition(reduceMotion)}
        className="font-title text-xl font-bold uppercase leading-tight"
      >
        ¡Mostrá tu pedido en Stories!
      </motion.h3>

      <motion.p
        initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={getSceneTransition(reduceMotion)}
        className="font-body text-base text-zinc-800 mt-2 leading-snug"
      >
        Mostrá lo que elegiste antes de que llegue a tu puerta. Subí una captura o tu unboxing con el hashtag <strong>#TrinoGlow</strong> y arrobá a <strong>@trino.beauty</strong> para llevarte <strong><u>$5.000 ARS</u></strong> de crédito en tu cuenta.
      </motion.p>

      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={getSceneTransition(reduceMotion)}
        className="mt-5 space-y-2"
      >
        <motion.button
          type="button"
          whileHover={reduceMotion ? undefined : { scale: 1.02 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          transition={getFeedbackTransition(reduceMotion)}
          className="w-full bg-ink hover:bg-cobalt text-cream font-display text-sm font-bold uppercase tracking-wide shadow-pop hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 py-3"
        >
          <Camera aria-hidden="true" className="h-5 w-5" />
          Compartir en Stories
        </motion.button>

        <motion.button
          type="button"
          whileHover={reduceMotion ? undefined : { scale: 1.02 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          transition={getFeedbackTransition(reduceMotion)}
          className="w-full bg-cream hover:bg-white text-ink font-label text-lg font-bold uppercase tracking-wide border-ink border-[2px] shadow-pop-sm transition-all py-2.5"
        >
          <Link2 aria-hidden="true" className="h-5 w-5 mr-2" />
          Copiar Enlace de Compra
        </motion.button>
      </motion.div>
    </motion.section>
  );
}