'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Truck, CreditCard, Building, Verified } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';

const BRAND_EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
const FEEDBACK_DURATION = 0.16;

export function CheckoutStep1Footer({ locale }: { locale: string }) {
  const t = useTranslations('checkoutStep1.footer');
  const reduceMotion = useReducedMotion() ?? false;
  const feedbackTransition = getFeedbackTransition(reduceMotion);

  return (
    <footer className="w-full border-t-ink border-[3px] bg-cream">
      {/* Newsletter */}
      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={getSceneTransition(reduceMotion)}
        className="bg-lemon border-b-ink border-[3px] px-4 py-8 lg:px-12"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="font-label text-xs font-bold uppercase px-2.5 py-1 bg-ink text-cream border-ink border-[1.5px] shadow-pop-sm">{t('newsletter.eyebrow')}</span>
            <motion.h2
              initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="font-display text-2xl md:text-3xl uppercase text-ink font-bold mt-1"
            >
              {t('newsletter.title')}
            </motion.h2>
            <p className="font-body text-sm text-ink/90 mt-1">{t('newsletter.body')}</p>
          </div>
          <form className="flex flex-col sm:flex-row items-center gap-2 w-full md:w-auto">
            <input
              type="email"
              placeholder={t('newsletter.placeholder')}
              className="w-full md:w-80 h-12 px-5 rounded-full bg-white border-ink border-[2px] font-body text-sm text-ink placeholder-zinc-500 shadow-pop-sm focus:outline-none"
            />
            <motion.button
              type="submit"
              whileHover={reduceMotion ? undefined : { x: 2, y: 2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              transition={getFeedbackTransition(reduceMotion)}
              className="h-12 px-6 rounded-full bg-ink text-cream border-ink border-[2px] font-label text-sm uppercase font-bold shadow-pop-sm hover:translate-x-1 hover:translate-y-1 hover:shadow-pop transition-all whitespace-nowrap"
            >
              {t('newsletter.cta')}
            </motion.button>
          </form>
        </div>
      </motion.div>

      {/* Trust Pillars */}
      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={getSceneTransition(reduceMotion)}
        className="bg-pink border-b-ink border-[3px] px-4 py-4 lg:px-12"
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-around gap-6 text-ink font-label text-xs uppercase tracking-wider font-bold">
          <div className="flex items-center gap-2"><span className="material-symbols-outlined text-[20px]">verified</span> 100% ORIGINALES IMPORTADOS</div>
          <div className="flex items-center gap-2"><span className="material-symbols-outlined text-[20px]">credit_card</span> 3 Y 6 CUOTAS SIN INTERÉS</div>
          <div className="flex items-center gap-2"><span className="material-symbols-outlined text-[20px]">bolt</span> ENVÍO EXPRESS 24HS EN CABA</div>
          <div className="flex items-center gap-2"><span className="material-symbols-outlined text-[20px]">local_shipping</span> ENVÍOS A TODO EL PAÍS</div>
        </div>
      </motion.div>

      {/* Footer Links */}
      <div className="py-12 px-4 lg:px-12 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2 space-y-4">
          <a className="inline-block" href="#">
            <span className="font-display text-3xl text-ink font-black tracking-tight">trino<span className="text-pink font-display">.</span></span>
          </a>
          <p className="font-body text-sm text-zinc-500 max-w-sm">Tu destino de belleza para conseguir el makeup viral de Sephora y TikTok directo en Argentina, sin trabas de aduana y con cuotas fijas.</p>
          <div className="flex items-center gap-3 pt-2">
            <div className="w-9 h-9 rounded-full bg-cream text-ink border-ink border-[2px] flex items-center justify-center font-bold font-display">t.</div>
            <div className="w-9 h-9 rounded-full bg-lemon text-ink border-ink border-[2px] flex items-center justify-center font-bold"><span className="material-symbols-outlined text-[18px]">bolt</span></div>
            <div className="w-9 h-9 rounded-full bg-pink text-ink border-ink border-[2px] flex items-center justify-center font-bold"><span className="material-symbols-outlined text-[18px]">photo_camera</span></div>
          </div>
        </div>
        <div>
          <h4 className="font-label text-sm uppercase tracking-wider text-lemon mb-4 font-black">MARCAS VIRALES</h4>
          <ul className="space-y-2 font-body text-xs text-zinc-500">
            <li className="hover:text-ink transition-colors"><a href="#">Tower 28 Beauty</a></li>
            <li className="hover:text-ink transition-colors"><a href="#">Rare Beauty</a></li>
            <li className="hover:text-ink transition-colors"><a href="#">Summer Fridays</a></li>
            <li className="hover:text-ink transition-colors"><a href="#">Saie Beauty</a></li>
            <li className="hover:text-ink transition-colors"><a href="#">Gisou Honey Hair</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label text-sm uppercase tracking-wider text-pink mb-4 font-black">COMUNIDAD</h4>
          <ul className="space-y-2 font-body text-xs text-zinc-500">
            <li className="hover:text-ink transition-colors"><a href="#">Club Trino y Beneficios</a></li>
            <li className="hover:text-ink transition-colors"><a href="#">Test de Tono con MUA</a></li>
            <li className="hover:text-ink transition-colors"><a href="#">Guía de Tonos Online</a></li>
            <li className="hover:text-ink transition-colors"><a href="#">Puntos Pick-Up CABA</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label text-sm uppercase tracking-wider text-aqua mb-4 font-black">AYUDA</h4>
          <ul className="space-y-2 font-body text-xs text-zinc-500">
            <li className="hover:text-ink transition-colors"><a href="#">Envíos y Tiempos CABA / Interior</a></li>
            <li className="hover:text-ink transition-colors"><a href="#">Asesoría de Tono con MUA</a></li>
            <li className="hover:text-ink transition-colors"><a href="#">Preguntas Frecuentes</a></li>
            <li className="hover:text-ink transition-colors"><a href="#">WhatsApp de Atención al Cliente</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-zinc-800 py-6 px-4 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-xs text-zinc-400 gap-4">
          <p>© 2024 trino. beauty Argentina. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a className="hover:text-ink transition-colors" href="#">Términos del Club</a>
            <a className="hover:text-ink transition-colors" href="#">Políticas de Envío</a>
            <a className="hover:text-ink transition-colors" href="#">Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}