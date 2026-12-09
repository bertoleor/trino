'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';

const BRAND_EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';

export function ManifestoTicker({ locale }: { locale: string }) {
  const t = useTranslations('manifesto.ticker');
  const reduceMotion = useReducedMotion() ?? false;

  const itemsRaw = t('items');
  const items = Array.isArray(itemsRaw) ? itemsRaw : [itemsRaw];

  return (
    <motion.div
      initial={reduceMotion ? undefined : { x: 0 }}
      animate={reduceMotion ? undefined : { x: -50 }}
      transition={reduceMotion ? undefined : { duration: 24, repeat: Infinity, ease: 'linear' }}
      className="w-full bg-ink py-3 overflow-hidden border-b-ink border-[2px]"
    >
      <div className="flex items-center gap-12 whitespace-nowrap font-label text-sm font-bold tracking-widest uppercase text-cream">
        {items.map((item: string, i: number) => (
          <span key={i} className="whitespace-nowrap flex items-center gap-3 font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-lemon border border-ink" aria-hidden="true" />
            {item}
          </span>
        ))}
        {/* Duplicate for seamless loop */}
        {items.map((item: string, i: number) => (
          <span key={`dup-${i}`} className="whitespace-nowrap flex items-center gap-3 font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-lemon border border-ink" aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}