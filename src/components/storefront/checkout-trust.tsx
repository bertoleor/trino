'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Building, Shield, UserCheck, ShieldCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition } from '@/lib/motion-constants';

interface TrustItem {
  icon: React.ComponentType<{ className?: string }>;
  bg: string;
  title: string;
  desc: string;
}

const TRUST_ITEMS = [
  { icon: Building, bg: 'bg-lemon', title: 'Stock 100% Local en Buenos Aires', desc: 'Despacho directo sin aduanas ni demoras internacionales.' },
  { icon: Shield, bg: 'bg-pink', title: 'Embalaje Antigolpe Blindado', desc: 'Sellado térmico y protección para polvos y líquidos.' },
  { icon: UserCheck, bg: 'bg-aqua', title: 'Atención Humana sin Bots', desc: 'Resolución directa por WhatsApp y correo en minutos.' }
];

export function CheckoutTrust({ locale }: { locale: string }) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <motion.section
      initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={getSceneTransition(reduceMotion)}
      className="bg-cream border-ink border-[3px] shadow-pop-xl p-6"
    >
      <motion.h4
        initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={getSceneTransition(reduceMotion)}
        className="font-display text-sm font-bold uppercase text-ink pb-3 border-b-ink border-[2px] flex items-center gap-2"
      >
        <ShieldCheck aria-hidden="true" className="h-5 w-5 text-orange" />
        Garantía & Seguridad
      </motion.h4>

      <motion.ul
        initial={reduceMotion ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={getSceneTransition(reduceMotion)}
        className="mt-4 space-y-3.5"
      >
        {TRUST_ITEMS.map((item, index) => (
          <motion.li
            key={index}
            initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="flex items-start gap-3"
          >
            <item.icon aria-hidden="true" className={`text-lg ${item.bg} p-1 border border-ink flex-shrink-0`} />
            <div>
              <p className="font-display text-xs uppercase text-ink">{item.title}</p>
              <p className="font-body text-xs text-zinc-600">{item.desc}</p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </motion.section>
  );
}