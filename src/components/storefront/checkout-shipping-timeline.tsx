'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Check, Zap, Truck, Package } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition } from '@/lib/motion-constants';

interface TimelineStep {
  step: number;
  title: string;
  time: string;
  status: 'completed' | 'inProgress' | 'next' | 'future';
  description: string;
}

const TIMELINE_STEPS: TimelineStep[] = [
  {
    step: 1,
    title: '1. Pago Aprobado',
    time: 'Hoy, 14:32 hs',
    status: 'completed',
    description: 'Transacción procesada correctamente con Visa Débito (banco emisor validado).'
  },
  {
    step: 2,
    title: '2. En Preparación en Depósito Buenos Aires',
    time: 'EN CURSO',
    status: 'inProgress',
    description: 'Tu pedido está en mesa de control de calidad y embalaje reforzado con burbujas protectoras de alta densidad.'
  },
  {
    step: 3,
    title: '3. En camino con Moto Express CABA',
    time: 'Estimado: Mañana 14:00 - 18:00 hs',
    status: 'next',
    description: 'Se te notificará por SMS cuando el chofer inicie el trayecto hacia tu zona.'
  },
  {
    step: 4,
    title: '4. Entregado en mano',
    time: '',
    status: 'future',
    description: 'Firma de conformidad o recepción en portería.'
  }
];

export function CheckoutShippingTimeline({ locale }: { locale: string }) {
  const t = useTranslations('checkoutConfirmation.shippingStatus');
  const reduceMotion = useReducedMotion() ?? false;

  const getStepClasses = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-aqua border-ink border-[2px]';
      case 'inProgress': return 'bg-lemon border-ink border-[2px] shadow-pop';
      case 'next': return 'bg-white border-zinc-300 border-[2px]';
      case 'future': return 'bg-white border-zinc-300 border-[2px] opacity-60';
      default: return 'bg-white border-ink border-[2px]';
    }
  };

  const getStepIcon = (step: number, status: string) => {
    if (status === 'completed') return <Check className="h-5 w-5" />;
    if (status === 'inProgress') return <Zap className="h-5 w-5 animate-bounce" />;
    return <span className="font-display text-sm font-bold text-zinc-400">{step}</span>;
  };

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
        <div className="flex items-center gap-3">
          <Package aria-hidden="true" className="h-8 w-8 bg-lemon p-1.5 border-ink border-[2px]" />
          <div>
            <h2 className="font-title text-xl font-bold uppercase text-ink">Estado del Envío</h2>
            <p className="font-body text-sm text-zinc-600">Actualización en tiempo real desde depósito CABA</p>
          </div>
        </div>
        <span className="hidden sm:inline-block bg-lilac text-ink font-bold text-xs uppercase px-3 py-1 border-ink border-[1.5px]">Prioridad Express</span>
      </motion.div>

      {/* Timeline */}
      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={getSceneTransition(reduceMotion)}
        className="py-8 relative pl-6 space-y-8 before:absolute before:left-3.5 before:top-3 before:bottom-3 before:w-[3px] before:bg-ink"
      >
        {TIMELINE_STEPS.map((step, index) => (
          <motion.div
            key={step.step}
            initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="relative flex items-start gap-4"
          >
            <div className={`absolute -left-[30px] w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm text-ink z-10 ${getStepClasses(step.status)}`}>
              {step.status === 'completed' && <Check className="h-5 w-5" />}
              {step.status === 'inProgress' && <Zap className="h-5 w-5 animate-bounce" />}
              {step.status !== 'completed' && step.status !== 'inProgress' && (
                <span className="font-display text-sm font-bold text-zinc-400">{step.step}</span>
              )}
            </div>
            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className={`flex-1 p-3.5 ${step.status === 'inProgress' ? 'bg-cream border-ink border-[2.5px] shadow-pop' : step.status === 'completed' ? 'bg-lilac/20 border-ink border-[2px]' : 'bg-white border-zinc-300 border-[2px]'}`}
            >
              <div className="flex items-center justify-between">
                <span className={`font-display text-base font-bold ${step.status === 'completed' || step.status === 'inProgress' ? 'text-ink' : 'text-zinc-600'}`}>
                  {step.title}
                </span>
                {step.time && (
                  <span className={`font-label text-xs ${step.status === 'inProgress' ? 'bg-orange text-white' : step.status === 'completed' ? 'bg-aqua text-ink' : 'text-zinc-500'} px-2 py-0.5 border border-ink rounded`}>
                    {step.time}
                  </span>
                )}
              </div>
              <motion.p
                initial={reduceMotion ? undefined : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={getSceneTransition(reduceMotion)}
                className="font-body text-sm text-zinc-700 mt-1"
              >
                {step.description}
              </motion.p>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* Delivery + Courier Info */}
      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={getSceneTransition(reduceMotion)}
        className="mt-4 pt-6 border-t-ink border-[2px] grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="bg-cream border-ink border-[2px] p-4"
        >
          <span className="font-label text-xs uppercase text-zinc-600 block mb-1">Dirección de Entrega</span>
          <p className="font-body text-base font-bold text-ink">Av. Santa Fe 3245, Piso 4 B</p>
          <p className="font-body text-sm text-zinc-600">Palermo, CABA (C1425BGZ)</p>
          <span className="inline-block mt-2 font-label text-xs bg-white border-ink border px-2 py-0.5">Timbre: "Sofi D."</span>
        </motion.div>

        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="bg-cream border-ink border-[2px] p-4"
        >
          <span className="font-label text-xs uppercase text-zinc-600 block mb-1">Operador Logístico</span>
          <p className="font-body text-base font-bold text-ink">Moto Express CABA - Despacho 24hs</p>
          <p className="font-body text-sm text-zinc-600">Seguimiento satelital en directo habilitado.</p>
          <span className="inline-block mt-2 font-label text-xs bg-aqua border-ink border px-2 py-0.5 font-bold">Sin costo adicional</span>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}