'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Sparkles, Download, MessageCircle, Truck, PartyPopper } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';

const FEEDBACK_DURATION = 0.16;

interface CheckoutHeroProps {
  locale: string;
  orderId: string;
  customerName: string;
  customerEmail: string;
}

export function CheckoutHero({ locale, orderId, customerName, customerEmail }: CheckoutHeroProps) {
  const t = useTranslations('checkoutConfirmation.hero');
  const reduceMotion = useReducedMotion() ?? false;
  const feedbackTransition = getFeedbackTransition(reduceMotion);

  return (
    <section className="max-w-7xl mx-auto px-4 pt-10 pb-6 w-full">
      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={getSceneTransition(reduceMotion)}
        className="relative bg-white border-ink border-[3px] p-6 md:p-10 shadow-pop-xl overflow-hidden"
      >
        {/* Decorative Stickers */}
        <motion.div
          initial={reduceMotion ? undefined : { rotate: 0, scale: 0.8 }}
          animate={reduceMotion ? undefined : { rotate: 12, scale: 1 }}
          transition={getSceneTransition(reduceMotion)}
          className="absolute -top-3 -right-3 md:top-6 md:right-8 rotate-12 z-10 pointer-events-none"
        >
          <span className="inline-block bg-orange text-cream font-label text-sm font-bold uppercase px-4 py-2 border-ink border-[2.5px] shadow-pop">
            PACKING NOW! 📦
          </span>
        </motion.div>

        <motion.div
          initial={reduceMotion ? undefined : { rotate: 0, scale: 0.8 }}
          animate={reduceMotion ? undefined : { rotate: -6, scale: 1 }}
          transition={getSceneTransition(reduceMotion)}
          className="absolute bottom-4 right-10 -rotate-6 hidden lg:block pointer-events-none"
        >
          <span className="inline-block bg-lilac text-ink font-label text-sm font-bold uppercase px-3 py-1.5 border-ink border-[2px] shadow-pop-sm">
            #TRINOGLOW ✨
          </span>
        </motion.div>

        <div className="max-w-3xl space-y-4">
          {/* Payment Approved Badge */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="inline-flex items-center gap-2 bg-aqua text-ink px-3.5 py-1.5 border-ink border-[2px] shadow-pop-sm"
          >
            <PartyPopper aria-hidden="true" className="h-5 w-5" />
            <span className="font-label text-lg font-bold uppercase tracking-wide">Pago 100% aprobado</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="font-display text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-ink leading-none"
          >
            ¡PEDIDO CONFIRMADO! 🎉
          </motion.h1>

          {/* Order ID + Delivery Method */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <span className="font-display text-lg font-bold">Identificador de orden:</span>
            <span className="bg-lemon text-ink px-3.5 py-1 border-ink border-[2px] font-label text-base shadow-pop-sm">
              #TRN-84920
            </span>
            <span className="bg-cream text-ink px-2.5 py-1 border-ink border-[1.5px] font-label text-sm font-semibold">
              CABA Express 24hs
            </span>
          </motion.div>

          {/* Body */}
          <motion.p
            initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="font-body text-lg text-zinc-700 pt-2 leading-relaxed max-w-2xl"
          >
            ¡Mil gracias por tu compra, Sofi! Ya enviamos el comprobante fiscal y el detalle del drop a tu casilla: sofi.diseno@gmail.com.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="flex flex-wrap items-center gap-4 pt-6"
          >
            <motion.button
              type="button"
              whileHover={reduceMotion ? undefined : { x: 2, y: 2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              transition={getFeedbackTransition(reduceMotion)}
              className="bg-ink text-cream font-label text-base font-bold uppercase tracking-wider border-ink border-[2px] shadow-pop hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all flex items-center gap-2 px-6 py-3.5"
            >
              <Truck aria-hidden="true" className="h-5 w-5" />
              Seguir envío en vivo
            </motion.button>

            <motion.button
              type="button"
              whileHover={reduceMotion ? undefined : { scale: 1.02 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              transition={getFeedbackTransition(reduceMotion)}
              className="bg-cream text-ink font-label text-lg font-bold uppercase tracking-wide border-ink border-[2px] shadow-pop-sm hover:bg-lemon transition-all flex items-center gap-2 px-5 py-3.5"
            >
              <Download aria-hidden="true" className="h-5 w-5" />
              Descargar Factura B (PDF)
            </motion.button>

            <motion.a
              href="#"
              whileHover={reduceMotion ? undefined : { scale: 1.02 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              transition={getFeedbackTransition(reduceMotion)}
              className="bg-aqua text-ink font-label text-lg font-bold uppercase tracking-wide border-ink border-[2px] shadow-pop hover:bg-ink hover:text-cream transition-all flex items-center gap-2 px-4 py-3.5"
            >
              <MessageCircle aria-hidden="true" className="h-5 w-5" />
              WhatsApp Directo
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}