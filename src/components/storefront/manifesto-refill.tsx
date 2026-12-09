'use client';

import { motion, useReducedMotion } from 'motion/react';
import { HardDrive, Recycle, Shield, ShieldCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';

interface RefillFeature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
}

const REFILL_FEATURES = [
  { icon: HardDrive, title: 'Cierres Magnéticos Ultra Precisos', desc: 'Cierre satisfactorio milimétrico que protege la fórmula y evita aperturas accidentales.' },
  { icon: Recycle, title: '100% Reciclable y Reutilizable', desc: 'Cada estuche nace para volver. Sistema refill que elimina residuos plásticos de un solo uso.' },
  { icon: Shield, title: 'Protección Total de Fórmula', desc: 'Barrera hermética contra aire, luz y humedad. La potencia del activo se mantiene intacta.' }
];

export function ManifestoRefill({ locale }: { locale: string }) {
  const t = useTranslations('manifesto.refill');
  const reduceMotion = useReducedMotion() ?? false;
  const feedbackTransition = getFeedbackTransition(reduceMotion);

  return (
    <section className="w-full px-4 py-16 bg-lilac border-b-ink border-[4px]">
      <div className="max-w-7xl mx-auto space-y-12">
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="lg:col-span-8 space-y-4"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-aqua border-ink border-[2px] shadow-pop-sm text-ink font-label text-xs font-bold uppercase">
              <ShieldCheck aria-hidden="true" className="h-4 w-4" />
              {t('badge')}
            </span>
            <motion.h2
              initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="font-title text-3xl md:text-4xl font-bold leading-tight text-ink"
            >
              {t('title')}
            </motion.h2>
            <motion.p
              initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="font-body text-lg text-zinc-600 max-w-2xl"
            >
              {t('body')}
            </motion.p>
          </motion.div>

          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="lg:col-span-4 flex justify-center"
          >
            <div className="w-48 h-48 rounded-full bg-lemon border-ink border-[4px] shadow-pop-xl flex flex-col items-center justify-center text-center p-4 rotate-[-4deg]">
              <span className="font-display text-4xl md:text-5xl leading-none font-bold text-ink">
                {t('visual.title')}
              </span>
              <span className="font-label text-sm uppercase font-bold text-ink mt-1">
                {t('visual.subtitle')}
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={getSceneTransition(reduceMotion)}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {REFILL_FEATURES.map((feature, index) => (
            <motion.div
              key={index}
              initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="bg-white rounded-xl border-ink border-[3px] p-6 shadow-pop-lg space-y-4"
            >
              <feature.icon aria-hidden="true" className="w-12 h-12 rounded-xl bg-aqua border-ink border-[2px] flex items-center justify-center shadow-pop-sm text-ink text-[24px]" />
              <motion.h3
                initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={getSceneTransition(reduceMotion)}
                className="font-title text-xl font-bold text-ink"
              >
                {feature.title}
              </motion.h3>
              <motion.p
                initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={getSceneTransition(reduceMotion)}
                className="font-body text-sm text-zinc-600"
              >
                {feature.desc}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}