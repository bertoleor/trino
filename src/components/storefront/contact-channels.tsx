'use client';

import { motion, useReducedMotion } from 'motion/react';
import { MessageSquare, Mail, Sparkles, ArrowRight, Copy } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';

const BRAND_EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
const FEEDBACK_DURATION = 0.16;

interface Channel {
  icon: React.ComponentType<{ className?: string }>;
  bgColor: string;
  badge: string;
  title: string;
  body: string;
  cta: string;
  hours?: string;
  link?: string;
  copyLabel?: string;
  copyValue?: string;
  subtitle?: string;
}

const CHANNELS: Channel[] = [
  {
    icon: MessageSquare,
    bgColor: 'bg-lemon',
    badge: 'RESPUESTA INMEDIATA',
    title: 'WhatsApp con Makeup Artist',
    body: 'Mandanos foto de tu piel o swatches que te gusten. Una profesional te guía en 5 minutos para elegir tu tono exacto.',
    cta: 'Chatear por WhatsApp',
    hours: 'Lunes a Sábados 9:00 a 20:00 hs',
    link: 'https://wa.me/',
  },
  {
    icon: Mail,
    bgColor: 'bg-pink',
    badge: '24 HS HÁBILES',
    title: 'Email y Soporte Pedidos',
    body: 'Para cambios de dirección, seguimiento de paquetes despachados, facturación o devoluciones de producto sin cargo.',
    cta: 'Completar Ticket Web',
    copyLabel: 'Copiar email',
    copyValue: 'hola@trinobeauty.com',
    hours: 'Respuesta en 24 hs hábiles',
  },
  {
    icon: Sparkles,
    bgColor: 'bg-lilac',
    badge: 'COMMUNITY & PRO',
    title: 'Creadores y Alianzas B2B',
    body: '¿Hacés contenido de belleza real? ¿Tenés un concept store o estudio de maquillaje y querés tener Trino en tu catálogo?',
    cta: 'Escribir a Alianzas',
    subtitle: 'PR Kits, Descuentos PRO y Wholesale',
    link: 'mailto:colaboraciones@trinobeauty.com?subject=Propuesta%20Alianza%20Trino',
  },
];

export function ContactChannels({ locale }: { locale: string }) {
  const t = useTranslations('contact.channels');
  const reduceMotion = useReducedMotion() ?? false;
  const feedbackTransition = getFeedbackTransition(reduceMotion);

  return (
    <section className="w-full px-4 py-10 bg-cream border-b-ink border-[4px]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          <div>
            <span className="font-label text-sm uppercase tracking-wider text-orange font-bold block mb-1">
              {t('eyebrow')}
            </span>
            <motion.h2
              initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="font-title text-2xl md:text-3xl font-bold text-ink"
            >
              {t('title')}
            </motion.h2>
          </div>
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border-ink border-[2px] font-label text-xs"
          >
            <Sparkles aria-hidden="true" className="h-4 w-4 text-aqua animate-pulse" />
            <span className="font-bold text-ink">{t('muaOnline')}</span>
          </motion.div>
        </motion.div>

        {/* Channel Cards */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={getSceneTransition(reduceMotion)}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {CHANNELS.map((channel, index) => (
            <motion.div
              key={index}
              initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              whileHover={reduceMotion ? undefined : { y: -4, boxShadow: '8px 8px 0px #17141B', transition: getFeedbackTransition(reduceMotion) }}
              className={`relative flex flex-col justify-between ${channel.bgColor} border-ink border-[4px] rounded-[2rem] p-7 shadow-pop-xl hover:-translate-y-1 transition-all`}
            >
              <motion.div
                initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={getSceneTransition(reduceMotion)}
                className="flex items-start justify-between mb-6"
              >
                <motion.div
                  initial={reduceMotion ? undefined : { scale: 0 }}
                  animate={reduceMotion ? undefined : { scale: 1 }}
                  transition={getSceneTransition(reduceMotion)}
                  className="w-14 h-14 rounded-xl bg-white border-ink border-[3px] flex items-center justify-center text-ink shadow-pop-sm"
                >
                  <channel.icon aria-hidden="true" className="h-8 w-8" />
                </motion.div>
                <motion.span
                  initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={getSceneTransition(reduceMotion)}
                  className="px-3 py-1 rounded-full bg-ink text-cream font-label text-xs font-bold uppercase tracking-wider font-bold shadow-pop-sm"
                >
                  {channel.badge}
                </motion.span>
              </motion.div>

              <motion.div
                initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={getSceneTransition(reduceMotion)}
              >
                <motion.h3
                  initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={getSceneTransition(reduceMotion)}
                  className="font-title text-lg font-bold text-ink mb-2"
                >
                  {channel.title}
                </motion.h3>
                <motion.p
                  initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={getSceneTransition(reduceMotion)}
                  className="font-body text-base text-ink mb-6"
                >
                  {channel.body}
                </motion.p>
              </motion.div>

              <motion.div
                initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={getSceneTransition(reduceMotion)}
                className="pt-4 border-t-ink border-[2px]"
              >
                {channel.link ? (
                  <motion.a
                    href={channel.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={reduceMotion ? undefined : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={getSceneTransition(reduceMotion)}
                    whileHover={reduceMotion ? undefined : { scale: 1.02, transition: getFeedbackTransition(reduceMotion) }}
                    whileTap={reduceMotion ? undefined : { scale: 0.98, transition: getFeedbackTransition(reduceMotion) }}
                    className="w-full py-3.5 px-5 bg-ink text-cream hover:bg-zinc-900 border-ink border-[2px] rounded-xl font-label text-sm font-bold uppercase flex items-center justify-center gap-2 shadow-pop active:translate-x-0.5 active:translate-y-0.5 transition-all text-center"
                  >
                    {channel.cta}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </motion.a>
                ) : (
                  <div>
                    <motion.div
                      initial={reduceMotion ? undefined : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={getSceneTransition(reduceMotion)}
                      className="flex items-center gap-2 mb-2"
                    >
                      <input
                        className="w-full bg-white border-ink border-[2px] rounded-lg px-3 py-2 font-mono text-sm font-bold text-ink"
                        readOnly
                        value={channel.copyValue || ''}
                      />
                      <motion.button
                        type="button"
                        whileHover={reduceMotion ? undefined : { scale: 1.05 }}
                        whileTap={reduceMotion ? undefined : { scale: 0.95 }}
                        transition={getFeedbackTransition(reduceMotion)}
                        className="px-3 py-2 bg-white hover:bg-lemon border-ink border-[2px] rounded-lg font-label text-xs font-bold uppercase text-ink shadow-pop-sm flex items-center justify-center transition-colors"
                      >
                        {t('email.copyLabel')}
                      </motion.button>
                    </motion.div>
                    <motion.a
                      href={`/${locale}/contacto#formulario`}
                      initial={reduceMotion ? undefined : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={getSceneTransition(reduceMotion)}
                      whileHover={reduceMotion ? undefined : { scale: 1.02, transition: getFeedbackTransition(reduceMotion) }}
                      whileTap={reduceMotion ? undefined : { scale: 0.98, transition: getFeedbackTransition(reduceMotion) }}
                      className="w-full py-3 px-5 bg-white text-ink hover:bg-lemon border-ink border-[2px] rounded-xl font-label text-sm font-bold uppercase flex items-center justify-center gap-2 shadow-pop transition-all text-center"
                    >
                      {t('email.ctaWeb')}
                      <Sparkles aria-hidden="true" className="h-4 w-4" />
                    </motion.a>
                    {channel.subtitle && (
                      <motion.span
                        initial={reduceMotion ? undefined : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={getSceneTransition(reduceMotion)}
                        className="block text-center font-label text-xs text-zinc-600 mt-2 font-semibold"
                      >
                        {channel.subtitle}
                      </motion.span>
                    )}
                  </div>)
                }
              </motion.div>

              {channel.hours && (
                <motion.span
                  initial={reduceMotion ? undefined : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={getSceneTransition(reduceMotion)}
                  className="block text-center font-label text-xs text-zinc-500 mt-2 font-semibold"
                >
                  {channel.hours}
                </motion.span>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}