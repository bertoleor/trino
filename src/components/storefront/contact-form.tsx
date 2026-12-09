'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Send, Camera, Sparkles, Shield, Tag } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';

const BRAND_EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
const FEEDBACK_DURATION = 0.16;

interface MotivoOption {
  value: string;
  label: string;
}

const MOTIVO_OPTIONS: MotivoOption[] = [
  { value: 'pedido', label: 'Consulta sobre el estado de mi pedido' },
  { value: 'tono', label: 'Ayuda de una MUA para elegir mi tono ideal' },
  { value: 'ingredientes', label: 'Dudas sobre ingredientes, fórmulas y Refill' },
  { value: 'cambio', label: 'Garantía de cambio gratis de producto' },
  { value: 'colab', label: 'Colaboración de contenido / Prensa / PRO' },
  { value: 'otro', label: 'Otro asunto' },
];

export function ContactForm({ locale }: { locale: string }) {
  const t = useTranslations('contact.form');
  const reduceMotion = useReducedMotion() ?? false;
  const feedbackTransition = getFeedbackTransition(reduceMotion);
  const [submitted, setSubmitted] = useState(false);
  const [attachPhoto, setAttachPhoto] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Reset form after short delay
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="formulario" className="w-full px-4 py-14 lg:py-20 bg-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* LEFT: Form */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="lg:col-span-5"
          >
            <div className="bg-white border-ink border-[4px] rounded-[3rem] p-6 lg:p-8 shadow-pop-xl relative">
              {/* Corner badge */}
              <motion.div
                initial={reduceMotion ? undefined : { opacity: 0, scale: 0.8 }}
                animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
                transition={getSceneTransition(reduceMotion)}
                className="absolute -top-4 -right-4 bg-orange text-cream border-ink border-[3px] rounded-full px-4 py-1 font-label text-xs font-bold uppercase shadow-pop-sm rotate-3"
              >
                {t('badge')}
              </motion.div>

              <motion.h2
                initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={getSceneTransition(reduceMotion)}
                className="font-title text-2xl md:text-3xl font-black text-ink mb-2"
              >
                {t('title')}
              </motion.h2>

              <motion.p
                initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={getSceneTransition(reduceMotion)}
                className="font-body text-sm text-zinc-600 mb-6"
              >
                {t('body')}
              </motion.p>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Motivo */}
                <motion.div
                  initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={getSceneTransition(reduceMotion)}
                >
                  <label htmlFor="form-motivo" className="block font-label text-sm uppercase text-ink font-bold mb-1.5">
                    {t('motivo.label')} <span className="text-orange">{t('motivo.required')}</span>
                  </label>
                  <div className="relative">
                    <select
                      id="form-motivo"
                      required
                      className="w-full bg-cream border-ink border-[2px] rounded-xl px-4 py-3 font-body text-base text-ink appearance-none focus:outline-none focus:ring-0 focus:border-ink focus:shadow-pop transition-all cursor-pointer"
                    >
                      <option disabled selected value="">{t('motivo.placeholder')}</option>
                      {MOTIVO_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink">
                      <Sparkles aria-hidden="true" className="h-5 w-5" />
                    </div>
                  </div>
                </motion.div>

                {/* Name */}
                <motion.div
                  initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={getSceneTransition(reduceMotion)}
                >
                  <label htmlFor="form-name" className="block font-label text-sm uppercase text-ink font-bold mb-1.5">
                    {t('name.label')} <span className="text-orange">{t('name.required')}</span>
                  </label>
                  <input
                    type="text"
                    id="form-name"
                    required
                    placeholder={t('name.placeholder')}
                    className="w-full bg-cream border-ink border-[2px] rounded-xl px-4 py-3 font-body text-base text-ink placeholder-zinc-500 focus:outline-none focus:shadow-pop transition-all"
                  />
                </motion.div>

                {/* Email */}
                <motion.div
                  initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={getSceneTransition(reduceMotion)}
                >
                  <label htmlFor="form-email" className="block font-label text-sm uppercase text-ink font-bold mb-1.5">
                    {t('email.label')} <span className="text-orange">{t('email.required')}</span>
                  </label>
                  <input
                    type="email"
                    id="form-email"
                    required
                    placeholder={t('email.placeholder')}
                    className="w-full bg-cream border-ink border-[2px] rounded-xl px-4 py-3 font-body text-base text-ink placeholder-zinc-500 focus:outline-none focus:shadow-pop transition-all"
                  />
                </motion.div>

                {/* Order (optional) */}
                <motion.div
                  initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={getSceneTransition(reduceMotion)}
                >
                  <label htmlFor="form-order" className="block font-label text-sm uppercase text-ink font-bold mb-1.5">
                    {t('order.label')} <span className="text-zinc-500 font-normal">{t('order.optional')}</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="form-order"
                      placeholder={t('order.placeholder')}
                      className="w-full bg-cream border-ink border-[2px] rounded-xl px-4 py-3 font-body text-base text-ink placeholder-zinc-500 focus:outline-none focus:shadow-pop transition-all"
                    />
                    <Tag aria-hidden="true" className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-500" />
                  </div>
                </motion.div>

                {/* Message */}
                <motion.div
                  initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={getSceneTransition(reduceMotion)}
                >
                  <label htmlFor="form-message" className="block font-label text-sm uppercase text-ink font-bold mb-1.5">
                    {t('message.label')} <span className="text-orange">{t('message.required')}</span>
                  </label>
                  <textarea
                    id="form-message"
                    required
                    rows={4}
                    placeholder={t('message.placeholder')}
                    className="w-full bg-cream border-ink border-[2px] rounded-xl p-4 font-body text-base text-ink placeholder-zinc-500 focus:outline-none focus:shadow-pop transition-all resize-none"
                  />
                </motion.div>

                {/* Attach photo checkbox */}
                <motion.label
                  initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={getSceneTransition(reduceMotion)}
                  className="flex items-start gap-3 cursor-pointer pt-1 group"
                >
                  <input
                    type="checkbox"
                    id="attach-photo-toggle"
                    checked={attachPhoto}
                    onChange={(e) => setAttachPhoto(e.target.checked)}
                    className="mt-1 w-5 h-5 rounded-md border-ink border-[2px] text-pink focus:ring-0 cursor-pointer accent-pink"
                  />
                  <span className="font-body text-sm text-ink">
                    <strong className="font-bold">{t('attachPhoto')}</strong>
                  </span>
                </motion.label>

                {/* Submit */}
                <motion.button
                  type="submit"
                  initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={getSceneTransition(reduceMotion)}
                  whileHover={reduceMotion ? undefined : { x: -2, y: -2, transition: getFeedbackTransition(reduceMotion) }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98, transition: getFeedbackTransition(reduceMotion) }}
                  className="w-full py-4 px-6 bg-orange hover:bg-orange/90 text-cream border-ink border-[3px] rounded-xl font-label text-lg font-bold uppercase font-bold tracking-wide shadow-pop hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-pop-lg active:translate-x-1 active:translate-y-1 active:shadow-pop-sm transition-all flex items-center justify-center gap-3 mt-4"
                >
                  <span>{t('submit')}</span>
                  <Send aria-hidden="true" className="h-5 w-5" />
                </motion.button>

                {/* Success message */}
                <motion.div
                  initial={reduceMotion ? undefined : { opacity: 0, scale: 0.9 }}
                  animate={submitted ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={getSceneTransition(reduceMotion)}
                  className="hidden p-4 rounded-xl bg-aqua border-ink border-[2px] text-ink font-body text-sm font-semibold shadow-pop"
                >
                  {t('success')}
                </motion.div>

                {/* Note */}
                <motion.div
                  initial={reduceMotion ? undefined : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={getSceneTransition(reduceMotion)}
                  className="flex items-center justify-center gap-2 pt-2 text-zinc-500"
                >
                  <Shield aria-hidden="true" className="h-4 w-4 text-aqua" />
                  <span className="font-label text-xs">{t('note')}</span>
                </motion.div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}