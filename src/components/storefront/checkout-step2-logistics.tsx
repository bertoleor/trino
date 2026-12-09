'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Zap, Truck, Shield, Clock, Package2, MapPin, Package } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';
import { CheckoutStep2OrderSummary } from './checkout-step2-order-summary';

const BRAND_EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
const FEEDBACK_DURATION = 0.16;

interface ShippingOption {
  id: string;
  name: string;
  badge: string;
  description: string;
  originalPrice: string;
  discountedPrice: string;
  freeShippingBadge: string;
  timeSlots?: {
    label: string;
    tarde: { label: string; description: string };
    vespertina: { label: string; description: string };
    [key: string]: { label: string; description: string } | string;
  };
  note?: string;
  price: string;
  bonusBadge?: string;
}

const SHIPPING_OPTIONS = [
  {
    id: 'motoExpress',
    name: 'MOTO EXPRESS SAME-DAY (CABA)',
    badge: 'LLEGA HOY 15 A 19:30 HS',
    description: 'Envío en moto mismo día dentro de CABA. Seguimiento GPS en tiempo real por WhatsApp.',
    originalPrice: '$4.200 ARS',
    discountedPrice: '$0 ARS',
    freeShippingBadge: 'ENVÍO GRATIS (SUPERASTE $45.000)',
    timeSlots: {
      label: 'SELECCIONÁ TU FRANJA HORARIA PREFERIDA PARA LA ENTREGA DE HOY:',
      tarde: { label: 'Franja Tarde: 15:00 a 18:00 hs', description: 'Recomendada · Mayor disponibilidad' },
      vespertina: { label: 'Franja Vespertina: 18:00 a 20:30 hs', description: 'Para cuando volvés a casa' }
    },
    note: 'El cadete de moto solicitará DNI de Sofía Albarracín. Seguimiento GPS en tiempo real por WhatsApp.',
    price: '$0 ARS'
  },
  {
    id: 'pickup',
    name: 'RETIRO EN SHOWROOM Y PICK-UP POINT',
    badge: 'GRATIS · LISTO EN 2 HORAS',
    description: 'Honduras 4920, Palermo Soho (entre Armenia y Gurruchaga). Horario: Lun a Sáb 11:00 a 19:30 hs con DNI y número de orden.',
    price: '$0 ARS'
  },
  {
    id: 'correoArgentino',
    name: 'CORREO ARGENTINO A DOMICILIO (CABA Y GBA)',
    badge: '2 A 4 DÍAS HÁBILES',
    description: 'Ideal si no vas a estar hoy en tu domicilio. Número de seguimiento oficial por mail y WhatsApp.',
    price: '$0 ARS',
    bonusBadge: 'Bonificado'
  }
];

export function CheckoutStep2Logistics({ locale }: { locale: string }) {
  const t = useTranslations('checkoutStep2.logistics');
  const reduceMotion = useReducedMotion() ?? false;
  const [selectedOption, setSelectedOption] = useState('motoExpress');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('tarde');
  const feedbackTransition = getFeedbackTransition(reduceMotion);

  return (
    <>
      <section className="w-full px-4 py-8">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-12 py-8 flex flex-col gap-8 flex-1">
          {/* Stepper already in hero */}

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT: Logistics Options (7 cols) */}
            <section className="lg:col-span-7 flex flex-col gap-6">
              <div className="bg-white border-ink border-[3px] p-6 sm:p-7 shadow-pop-lg rounded-none flex flex-col gap-6">
                {/* Section Title */}
                <div className="flex items-center justify-between border-b-ink border-[3px] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-lemon border-ink border-[2px] shadow-pop-sm flex items-center justify-center rounded-none flex-shrink-0">
                      <Truck aria-hidden="true" className="h-6 w-6 text-ink" />
                    </div>
                    <div>
                      <h2 className="font-title text-lg sm:text-xl font-black uppercase tracking-tight text-ink">Opciones de Logística y Envío</h2>
                      <p className="font-body text-xs text-zinc-600">Elegí cómo querés recibir o retirar tus fórmulas virales hoy</p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-block bg-aqua text-ink text-[10px] font-black uppercase px-2.5 py-1 border-ink border-[2px] shadow-pop-sm">ZONA CABA ACTIVA</span>
                </div>

                {/* Delivery Address */}
                <div className="bg-cream border-ink border-[3px] p-3.5 flex items-center justify-between gap-3 shadow-pop-sm rounded-none">
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <MapPin aria-hidden="true" className="h-5 w-5 text-pink flex-shrink-0" />
                    <p className="font-body text-sm font-semibold truncate text-ink"><strong className="font-black text-ink">Entregando en:</strong> Gorriti 5120, 4to B, Palermo Soho (CP 1414, CABA)</p>
                  </div>
                  <a className="text-[11px] font-black uppercase text-ink underline hover:text-pink whitespace-nowrap flex-shrink-0" href="#">CAMBIAR DIRECCIÓN</a>
                </div>

                {/* Shipping Options */}
                <div className="flex flex-col gap-4">
                  {SHIPPING_OPTIONS.map((option) => (
                    <motion.label
                      key={option.id}
                      initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={getSceneTransition(reduceMotion)}
                      whileHover={reduceMotion ? undefined : { scale: 1.01 }}
                      className={`cursor-pointer block ${option.id === 'motoExpress' ? 'bg-yellow-50' : 'bg-white'} border-ink border-[3px] p-5 shadow-pop-lg rounded-none relative ${selectedOption === option.id ? 'bg-yellow-50' : ''}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3.5">
                          <input
                            type="radio"
                            name="shipping_method"
                            value={option.id}
                            checked={selectedOption === option.id}
                            onChange={() => setSelectedOption(option.id)}
                            className="mt-1 w-5 h-5 accent-ink cursor-pointer"
                          />
                          <div className="flex flex-col gap-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-display text-base font-bold uppercase tracking-tight text-ink">{option.name}</h3>
                              <span className={`px-2 py-0.5 bg-ink text-cream text-[10px] font-black uppercase px-2 py-0.5 rounded-none border-ink border-[1.5px]`}>{option.badge}</span>
                            </div>
                            <p className="font-body text-xs text-zinc-600">{option.description}</p>
                            {option.timeSlots && (
                              <>
                                <div className="mt-4 pt-3.5 border-t-ink border-[2px] flex flex-col gap-2.5">
                                  <p className="font-label text-[11px] font-black uppercase tracking-wider text-ink">{option.timeSlots.label}</p>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                    {['tarde', 'vespertina'].map((slot) => (
                                      <motion.label
                                        key={slot}
                                        initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={getSceneTransition(reduceMotion)}
                                        whileHover={reduceMotion ? undefined : { scale: 1.02 }}
                                        className={`flex items-center gap-2.5 bg-white border-ink border-[2px] p-2.5 rounded-none shadow-pop-sm cursor-pointer ${selectedTimeSlot === slot ? 'bg-ink border-pink' : 'bg-white/70 border-ink hover:bg-cream transition-colors'}`}
                                      >
                                        <input
                                          type="radio"
                                          name="delivery_slot"
                                          value={slot}
                                          checked={selectedTimeSlot === slot}
                                          onChange={() => setSelectedTimeSlot(slot)}
                                          className="accent-ink w-4 h-4 cursor-pointer"
                                        />
                                        <div>
                                          <p className="font-label text-xs font-black text-ink">{option.timeSlots![slot as 'tarde' | 'vespertina'].label}</p>
                                          <p className="font-body text-[10px] text-aqua font-extrabold uppercase">{option.timeSlots![slot as 'tarde' | 'vespertina'].description}</p>
                                        </div>
                                      </motion.label>
                                    ))}
                                  </div>
                                </div>
                              </>
                            )}
                          </div>
                          {option.note && (
                            <div className="flex items-center gap-2 mt-1 text-[11px] text-ink font-semibold bg-white p-2.5 border-ink border-[2px] rounded-none shadow-pop-sm">
                              <Shield aria-hidden="true" className="h-4 w-4 text-aqua flex-shrink-0" />
                              <span>{option.note}</span>
                            </div>
                          )}
                        </div>
                        <div className="text-right flex-shrink-0">
                          <span className="block text-xs line-through text-zinc-500 text-[11px] font-bold">{option.originalPrice}</span>
                          <span className="font-display text-lg font-black text-ink font-rubik">{option.discountedPrice}</span>
                        </div>
                      </div>
                  </motion.label>
                ))}
              </div>

              {/* Biosecurity Panel */}
              <motion.div
                initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={getSceneTransition(reduceMotion)}
                className="bg-aqua/10 border-ink border-[3px] rounded-none p-4 shadow-pop space-y-2"
              >
                <div className="flex items-start gap-2 text-ink">
                  <Shield aria-hidden="true" className="h-5 w-5 text-aqua flex-shrink-0" />
                  <div>
                    <p className="font-label text-xs uppercase tracking-wide font-black">{t('biosecurity.title')}</p>
                    <p className="font-body text-[11px] leading-relaxed text-ink/90 mt-1">{t('biosecurity.body')}</p>
                  </div>
                </div>
              </motion.div>

              {/* Continue Button */}
              <motion.div
                initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={getSceneTransition(reduceMotion)}
                className="pt-2"
              >
                <motion.button
                  type="button"
                  whileHover={reduceMotion ? undefined : { x: -2, y: -2 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  transition={getFeedbackTransition(reduceMotion)}
                  className="w-full bg-pink text-ink border-ink border-[3px] py-3.5 px-6 text-base sm:text-lg uppercase tracking-wider shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-pop-lg active:translate-x-0 active:translate-y-0 active:shadow-none transition-all flex items-center justify-center gap-2 font-black cursor-pointer rounded-none font-display"
                >
                  <span>CONTINUAR A MÉTODO DE PAGO →</span>
                </motion.button>
                <div className="flex flex-wrap items-center justify-center gap-3 mt-3 text-zinc-500 text-xs font-bold uppercase">
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px] text-aqua">verified_user</span>Encriptación SSL 256 bits</span>
                  <span>•</span>
                  <span>Factura Electrónica AFIP Tipo B / A</span>
                  <span>•</span>
                  <span>Stock Viral Reservado</span>
                </div>
              </motion.div>
            </div>
          </section>

          {/* RIGHT COLUMN: Order Summary (5 cols) */}
          <aside className="lg:col-span-5 flex flex-col gap-6">
            <CheckoutStep2OrderSummary locale={locale} />
          </aside>
        </div>
      </div>
    </section>
  </>
  );
}