'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition } from '@/lib/motion-constants';

interface DualityItem {
  title: string;
  desc: string;
}

const SOMOS_ITEMS = [
  { title: 'Pop y audaces sin culpa', desc: 'Cosmética viral, dupes amados y tonos para probar.' },
  { title: 'Útiles y accesibles', desc: 'Productos versátiles que rinden y cuidan tu bolsillo.' },
  { title: 'Espontáneas y reales', desc: 'Aplicaciones con los dedos, retoques en el colectivo, belleza viva en movimiento.' },
  { title: 'Inclusivas de verdad', desc: 'Formuladas para rendir con impacto en todos los tonos y subtonos de piel.' }
];

const NO_SOMOS_ITEMS = [
  { title: 'Sobreprecios inflados', desc: 'No cobramos de más por marcas infladas por hype innecesario.' },
  { title: 'Solemnes ni aburridas', desc: 'Maquillaje accesible para divertirse todos los días.' },
  { title: 'Promesas milagrosas ni cosmética pretenciosa', desc: 'Sin marketing engañoso ni filtros irreales. Cosmética que cumple lo que promete.' }
];

export function ManifestoDuality({ locale }: { locale: string }) {
  const t = useTranslations('manifesto.duality');
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section className="w-full px-4 py-16 bg-cream border-b-ink border-[4px]">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="text-center max-w-2xl mx-auto space-y-3"
        >
          <span className="font-label text-sm uppercase tracking-wider text-orange font-bold block">
            {t('eyebrow')}
          </span>
          <motion.h2
            initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="font-title text-3xl md:text-4xl font-bold text-ink"
          >
            {t('title')}
          </motion.h2>
        </motion.div>

        {/* Split Slabs: Lemon vs Ink */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="grid grid-cols-1 md:grid-cols-2 rounded-[2rem] border-ink border-[4px] overflow-hidden shadow-pop-xl"
        >
          {/* Left: SOMOS (Lemon Pop) */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="bg-lemon p-8 md:p-12 border-b-ink border-[4px] md:border-b-0 md:border-r-ink md:border-[4px] space-y-8"
          >
            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="flex items-center justify-between"
            >
              <span className="px-4 py-1.5 rounded-full bg-ink text-lemon font-title text-lg font-bold uppercase tracking-tight">
                {t('somos.label')}
              </span>
              <Check aria-hidden="true" className="h-9 w-9 text-ink" />
            </motion.div>

            <motion.ul
              initial={reduceMotion ? undefined : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={getSceneTransition(reduceMotion)}
              className="space-y-4"
            >
              {SOMOS_ITEMS.map((item, index) => (
                <motion.li
                  key={index}
                  initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={getSceneTransition(reduceMotion)}
                  className="flex items-start gap-4"
                >
                  <span className="w-8 h-8 rounded-full bg-ink text-cream flex items-center justify-center font-bold text-[18px] shrink-0 mt-0.5">
                    <Check aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <strong className="font-title text-lg font-bold text-ink block">{item.title}</strong>
                    <span className="font-body text-base text-ink/80">{item.desc}</span>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Right: NO SOMOS (Deep Ink) */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="bg-ink p-8 md:p-12 text-cream space-y-8"
          >
            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="flex items-center justify-between"
            >
              <span className="px-4 py-1.5 rounded-full bg-orange text-cream font-title text-lg font-bold uppercase tracking-tight">
                {t('noSomos.label')}
              </span>
              <X aria-hidden="true" className="h-9 w-9 text-orange" />
            </motion.div>

            <motion.ul
              initial={reduceMotion ? undefined : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={getSceneTransition(reduceMotion)}
              className="space-y-4"
            >
              {NO_SOMOS_ITEMS.map((item, index) => (
                <motion.li
                  key={index}
                  initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={getSceneTransition(reduceMotion)}
                  className="flex items-start gap-4"
                >
                  <span className="w-8 h-8 rounded-full bg-orange text-cream flex items-center justify-center font-bold text-[18px] shrink-0 mt-0.5">
                    <X aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <strong className="font-title text-lg font-bold text-cream block">{item.title}</strong>
                    <span className="font-body text-base text-zinc-300">{item.desc}</span>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}