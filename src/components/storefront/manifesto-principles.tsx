'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Heart, FlaskConical, Zap, Search, Smile } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';

interface Principle {
  number: string;
  icon: string;
  title: string;
  body: string;
  tag: string;
  bg: string;
  iconBg: string;
  tagDot: string;
  textColor?: string;
  wide?: boolean;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  favorite: Heart,
  biotech: FlaskConical,
  bolt: Zap,
  search: Search,
  sentiment_very_satisfied: Smile,
};

const PRINCIPLES = [
  { number: '01', icon: 'favorite', title: 'Cómplice.', body: 'Hablamos de vos a vos, sin dar cátedra ni juzgar tus rutinas. No hay reglas obligatorias ni pasos "correctos", solo herramientas para que juegues como quieras.', tag: 'TONO CERCANO', bg: 'bg-cream', iconBg: 'bg-pink', tagDot: 'bg-pink' },
  { number: '02', icon: 'biotech', title: 'Curiosa.', body: 'Buscamos las tendencias más virales, probamos los dupes del momento y compartimos lo que de verdad funciona.', tag: 'CURADURÍA VIRAL', bg: 'bg-lemon', iconBg: 'bg-white', tagDot: 'bg-ink' },
  { number: '03', icon: 'bolt', title: 'Atrevida.', body: 'El color no pide permiso, nosotras tampoco. Pigmentos saturados, destellos multidimensionales y acabados ultra glow diseñados para destacar en la multitud.', tag: 'ALTA INTENSIDAD', bg: 'bg-orange', iconBg: 'bg-ink', tagDot: 'bg-lemon', textColor: 'text-cream' },
  { number: '04', icon: 'search', title: 'Clara.', body: 'Precios honestos y directos. Cosmética accesible sin sobreprecios ni falsas promesas.', tag: 'PRECIOS TRANSPARENTES', bg: 'bg-white', iconBg: 'bg-aqua', tagDot: 'bg-aqua' },
  { number: '05', icon: 'sentiment_very_satisfied', title: 'Optimista.', body: 'La belleza es juego, disfrute diario y celebración de tu vibra única. Si maquillarte se siente como una tarea o una exigencia estética, algo está roto. Con trino. volvemos a divertirnos en el espejo.', tag: 'CULTURA TRINO', bg: 'bg-cobalt', iconBg: 'bg-lemon', tagDot: 'bg-lemon', textColor: 'text-cream', wide: true },
];

export function ManifestoPrinciples({ locale }: { locale: string }) {
  const t = useTranslations('manifesto.principles');
  const reduceMotion = useReducedMotion() ?? false;
  const feedbackTransition = getFeedbackTransition(reduceMotion);

  const principleCards = PRINCIPLES.map((principle, index) => {
    const Icon = ICON_MAP[principle.icon] || Heart;
    const iconColor = principle.textColor ? 'white' : 'inherit';

    return (
      <motion.div
        key={principle.number}
        initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={getSceneTransition(reduceMotion)}
        whileHover={reduceMotion ? undefined : { x: -4, y: -4, boxShadow: '7px 7px 0px #17141B', transition: feedbackTransition }}
        className={`${principle.bg} ${principle.textColor || 'text-ink'} rounded-xl border-ink border-[3px] p-6 shadow-pop-lg flex flex-col justify-between group ${principle.wide ? 'lg:col-span-2' : ''}`}
      >
        <div>
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="flex items-center justify-between mb-4"
          >
            <span className={`w-12 h-12 rounded-full ${principle.iconBg} border-ink border-[2px] flex items-center justify-center font-title text-lg text-ink font-bold shadow-pop-sm`}>
              {principle.number}
            </span>
            <Icon
              aria-hidden="true"
              className="h-7 w-7"
              style={{ color: iconColor }}
            />
          </motion.div>

          <motion.h3
            initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="font-title text-xl font-bold mb-3"
          >
            {principle.title}
          </motion.h3>

          <motion.p
            initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="font-body text-base leading-relaxed"
          >
            {principle.body}
          </motion.p>
        </div>

        <div className="pt-6 mt-6 border-t-ink border-[2px] border-opacity-20 flex items-center justify-between">
          <span className="font-label text-xs font-bold uppercase tracking-wider text-ink">{principle.tag}</span>
          <span className={`w-2 h-2 rounded-full ${principle.tagDot}`} aria-hidden="true" />
        </div>
      </motion.div>
    );
  });

  return (
    <section id="principios" className="w-full px-4 py-16 bg-cream border-b-ink border-[4px]">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b-ink border-[2px]"
        >
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink border-ink border-[2px] shadow-pop-sm text-ink font-label text-xs font-bold uppercase mb-3">
              {t('eyebrow')}
            </span>
            <motion.h2
              initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="font-title text-3xl md:text-4xl font-bold tracking-tight text-ink"
            >
              {t('title')}
            </motion.h2>
          </div>
          <motion.p
            initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="font-body text-lg text-zinc-600 max-w-md"
          >
            {t('body')}
          </motion.p>
        </motion.div>

        {/* Principles Grid (Bento cards) */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={getSceneTransition(reduceMotion)}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {principleCards}
        </motion.div>
      </div>
    </section>
  );
}