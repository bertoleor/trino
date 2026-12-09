'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Sparkles, Tag, CreditCard, Truck } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';

const FEEDBACK_DURATION = 0.16;

interface OrderItem {
  name: string;
  price: string;
  shade: string;
  qty: string;
  lot: string;
  imageUrl: string;
  bgColor: string;
}

const ORDER_ITEMS = [
  { name: 'Gloss Oil Dew Viral', price: '$18.000 ARS', shade: 'Watermelon Pop', qty: '1 unidad', lot: 'Lote #GL-9921', imageUrl: '/images/confirmation/gloss-oil-dew.webp', bgColor: 'bg-lemon' },
  { name: 'Solar Pop Liquid Blush', price: '$22.000 ARS', shade: 'Coral Sun', qty: '1 unidad', lot: 'Lote #BL-1044', imageUrl: '/images/confirmation/solar-pop-blush.webp', bgColor: 'bg-pink' },
  { name: 'Dewy Glow Stick Balm', price: '$19.500 ARS', shade: 'Universal Dew', qty: '1 unidad', lot: 'Lote #GB-5582', imageUrl: '/images/confirmation/dewy-glow-stick.webp', bgColor: 'bg-lilac' },
];

export function CheckoutOrderSummary({ locale }: { locale: string }) {
  const t = useTranslations('checkoutConfirmation.orderSummary');
  const reduceMotion = useReducedMotion() ?? false;
  const feedbackTransition = getFeedbackTransition(reduceMotion);

  return (
    <motion.section
      initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={getSceneTransition(reduceMotion)}
      className="bg-white border-ink border-[3px] shadow-pop-xl p-6 md:p-8"
    >
      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={getSceneTransition(reduceMotion)}
        className="flex items-center justify-between pb-6 border-b-ink border-[2px]"
      >
        <div>
          <h2 className="font-title text-xl font-bold uppercase text-ink">Productos en este Paquete (3)</h2>
          <p className="font-body text-sm text-zinc-600">Verificados por número de lote original</p>
        </div>
        <span className="bg-pink text-ink font-display text-sm font-bold uppercase px-3 py-1 border-ink border-[2px]">Drop N° 44</span>
      </motion.div>

      {/* Items List */}
      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={getSceneTransition(reduceMotion)}
        className="divide-y-ink divide-[2px] border-b-ink border-[2px]"
      >
        {ORDER_ITEMS.map((item, index) => (
          <motion.div
            key={item.name}
            initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="py-5 flex items-center gap-4"
          >
            <div className={`w-20 h-20 ${item.bgColor} border-ink border-[2px] p-1.5 flex-shrink-0`}>
              <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-bold text-ink truncate">{item.name}</h3>
                <span className="font-display text-base font-bold text-ink whitespace-nowrap">{item.price}</span>
              </div>
              <p className="font-body text-sm text-zinc-600 mt-0.5">Tono: <span className="font-bold text-ink">{item.shade}</span></p>
              <div className="flex items-center gap-2 mt-2">
                <span className="font-label text-xs font-bold bg-cream border-ink border px-2 py-0.5">{item.qty}</span>
                <span className="font-label text-xs text-zinc-500">{item.lot}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Financial Breakdown */}
      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={getSceneTransition(reduceMotion)}
        className="pt-6 space-y-2.5"
      >
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="flex justify-between font-body text-base text-zinc-700"
        >
          <span>Subtotal Productos (3)</span>
          <span className="font-bold text-ink">$59.500 ARS</span>
        </motion.div>

        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="flex justify-between font-body text-base text-zinc-700"
        >
          <span className="flex items-center gap-2">
            <Truck aria-hidden="true" className="h-4 w-4" />
            Envío Moto Express CABA
            <span className="bg-aqua text-ink font-bold text-xs px-2 py-0.2 border border-ink">GRATIS (Superó $35.000)</span>
          </span>
          <span className="font-bold text-aqua">$0 ARS</span>
        </motion.div>

        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="flex justify-between font-body text-base text-orange"
        >
          <span className="font-semibold">Descuento Club Trino (Cupón POP10 - 10% OFF)</span>
          <span className="font-bold">-$5.950 ARS</span>
        </motion.div>

        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="pt-4 border-t-ink border-[2.5px] flex flex-col md:flex-row md:items-end justify-between gap-2"
        >
          <div>
            <span className="font-label text-xs uppercase tracking-wider text-zinc-600 block">Total Final Abonado</span>
            <span className="font-display text-2xl md:text-3xl text-ink font-black">$53.550 ARS</span>
          </div>
          <div className="text-right">
            <span className="inline-block bg-lemon text-ink border-ink border-[2px] font-bold text-xs uppercase px-3 py-1.5 shadow-pop-sm">
              3 cuotas sin interés de $17.850 ARS
            </span>
            <p className="font-body text-sm text-zinc-600 mt-1">Tarjeta Visa Débito / Banco Galicia (**** 4182)</p>
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}