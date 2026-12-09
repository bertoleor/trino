'use client';

import { motion, useReducedMotion } from 'motion/react';
import { MessageSquare, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';

interface GalleryItem {
  image: string;
  badge: string;
  title: string;
  desc: string;
}

const GALLERY = [
  { image: '/images/manifesto/swatches-live.webp', badge: 'SWATCHES EN VIVO', title: 'Swatches en Vivo', desc: 'Muestras reales de pigmento y acabado en luz natural.' },
  { image: '/images/manifesto/stock-real.webp', badge: 'STOCK REAL', title: 'Stock Inmediato y Empaques Protegidos', desc: 'Todos los productos en depósito local listos para despacho sin demoras ni sorpresas.' }
];

export function ManifestoTeam({ locale }: { locale: string }) {
  const t = useTranslations('manifesto.team');
  const reduceMotion = useReducedMotion() ?? false;
  const feedbackTransition = getFeedbackTransition(reduceMotion);

  return (
    <section className="w-full px-4 py-16 bg-cream border-b-ink border-[4px]">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Intro */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b-ink border-[2px]"
        >
          <div>
            <span className="font-label text-xs uppercase font-bold text-orange tracking-widest block mb-2">
              {t('eyebrow')}
            </span>
            <motion.h2
              initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="font-title text-3xl md:text-4xl font-bold text-ink"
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

        {/* Laboratory Showcase Mosaic */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={getSceneTransition(reduceMotion)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          {/* Team Quote & Bio Box */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="lg:col-span-5 bg-cream rounded-xl border-ink border-[3px] p-8 shadow-pop-xl flex flex-col justify-between"
          >
            <div className="space-y-6">
              <motion.div
                initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={getSceneTransition(reduceMotion)}
                className="inline-flex items-center gap-3"
              >
                <MessageSquare aria-hidden="true" className="h-9 w-9 text-pink text-[36px]" />
                <span className="font-label text-xs uppercase font-bold text-ink tracking-wider">
                  {t('founder.quotePrefix') || 'CARTA DE NUESTRA FUNDADORA'}
                </span>
              </motion.div>

              <motion.p
                initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={getSceneTransition(reduceMotion)}
                className="font-title text-lg font-semibold leading-relaxed text-ink"
              >
                {t('founder.quote')}
              </motion.p>

              <motion.div
                initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={getSceneTransition(reduceMotion)}
                className="space-y-1 pt-4 border-t-ink border-[2px] border-opacity-20"
              >
                <strong className="font-title text-lg font-bold text-ink block">
                  {t('founder.name')}
                </strong>
                <span className="font-body text-sm text-zinc-600">
                  {t('founder.role')}
                </span>
              </motion.div>
            </div>

            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="mt-8 pt-6 border-t-ink border-[2px] border-opacity-20 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-lemon border-ink border-[2px] flex items-center justify-center font-bold font-title text-lg text-ink">
                {t('founder.initials')}
              </div>
              <div className="font-label text-sm text-ink">
                <span className="font-bold block">{t('teamMember.label')}</span>
                <span className="text-zinc-600">{t('teamMember.desc')}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* 2 Visual Photo Tiles */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {[
              { image: '/images/manifesto/swatches-live.webp', badge: 'SWATCHES EN VIVO', title: 'Swatches en Vivo', desc: 'Muestras reales de pigmento y acabado en luz natural.' },
              { image: '/images/manifesto/stock-real.webp', badge: 'STOCK REAL', title: 'Stock Inmediato y Empaques Protegidos', desc: 'Todos los productos en depósito local listos para despacho sin demoras ni sorpresas.' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={getSceneTransition(reduceMotion)}
                className="bg-white rounded-xl border-ink border-[3px] p-3 shadow-pop-lg flex flex-col"
              >
                <div className="relative aspect-square w-full rounded-lg border-ink border-[2px] overflow-hidden bg-cream mb-3">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 50vw"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-ink text-cream font-label text-xs font-bold uppercase px-3 py-1 rounded-full border-ink border">
                    {item.badge}
                  </span>
                </div>
                <div className="p-2">
                  <motion.h4
                    initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={getSceneTransition(reduceMotion)}
                    className="font-title text-lg font-bold text-ink"
                  >
                    {item.title}
                  </motion.h4>
                  <motion.p
                    initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={getSceneTransition(reduceMotion)}
                    className="font-body text-sm text-zinc-600 mt-1"
                  >
                    {item.desc}
                  </motion.p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}