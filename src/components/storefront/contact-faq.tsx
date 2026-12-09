'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CheckCircle, Sparkles, Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';

const BRAND_EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
const FEEDBACK_DURATION = 0.16;

interface FAQItem {
  id: string;
  category: string;
  number: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'cambios-tonos',
    category: 'cambios tonos',
    number: '01',
    question: '¿Cómo funciona la garantía de cambio de tono gratis?',
    answer: 'Comprar maquillaje online a veces genera dudas de si el tono se verá igual en tu piel. En Trino creamos la <strong>Garantía Tono Perfecto 30 Días</strong>: Probás el producto con tranquilidad hasta 30 días posteriores a la recepción. Si no combina con tu subtono, nos escribís a soporte y coordinamos el retiro y el envío del tono correcto <strong>100% sin costo de logística</strong>.'
  },
  {
    id: 'envios',
    category: 'envios',
    number: '02',
    question: '¿Cuánto tarda en llegar mi pedido y cuánto cuesta el envío?',
    answer: 'Todos nuestros envíos son despachados con empaque protegido y seguimiento online en tiempo real: <strong>Envío Express (AMBA / CABA)</strong>: 24 a 48 hs hábiles. Gratis en compras superiores a $35.000 ARS. <strong>Envío a todo el país</strong>: 3 a 5 días hábiles. Con tracking en tiempo real vía WhatsApp y correo.'
  },
  {
    id: 'mayoristas',
    category: 'mayoristas',
    number: '03',
    question: '¿Tienen venta mayorista o precios especiales para makeup artists y revendedoras?',
    answer: '¡Sí! Contamos con un canal mayorista y programa especial para revendedoras, salones y makeup artists independientes: <strong>Mínimo de compra accesible</strong>: A partir de 15 unidades surtidas obtenés un 30% a 45% de descuento sobre el precio de lista. <strong>Catálogo y lista en PDF</strong>: Escribinos por WhatsApp o seleccioná la opción \'Colaboración / PRO\' en el formulario para recibir la lista actualizada en el acto.'
  },
  {
    id: 'tonos',
    category: 'tonos',
    number: '04',
    question: '¿Los productos son aptos para todo tipo de piel?',
    answer: 'Nuestras fórmulas están diseñadas para adaptarse tanto a pieles secas, mixtas como grasas, con texturas ligeras, construibles y de acabado modulable. Recomendamos siempre realizar una prueba de parche previa si tenés tendencia a alergias o reactividad cutánea. Podés escribirle a nuestro equipo de MUA vía WhatsApp para recibir asesoramiento personalizado según tu tipo de piel antes de elegir.'
  },
  {
    id: 'envios-cambios',
    category: 'envios cambios',
    number: '05',
    question: '¿Puedo armar un pedido compartido con una amiga para el envío gratis?',
    answer: '¡Sí! En el carrito podés activar el <strong>Modo Pedido Dúo</strong>. Generás un link de carrito conjunto, cada una selecciona sus productos y tonos, suman el monto para superar los $35.000 ARS y desbloquear el envío bonificado gratis, y enviamos las dos cajas identificadas individualmente al mismo domicilio.'
  }
];

const TABS: string[] = ['all', 'envios', 'tonos', 'mayoristas', 'cambios'];

export function ContactFAQ({ locale }: { locale: string }) {
  const t = useTranslations('contact.faq');
  const reduceMotion = useReducedMotion() ?? false;
  const [activeTab, setActiveTab] = useState<'all' | 'envios' | 'tonos' | 'mayoristas' | 'cambios'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState<string[]>([]);
  const feedbackTransition = getFeedbackTransition(reduceMotion);

  const filteredItems = FAQ_ITEMS.filter((item) => {
    const matchesTab = activeTab === 'all' || item.category === activeTab;
    const matchesSearch = searchQuery === '' ||
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const toggleItem = (id: string) => {
    setOpenItems((prev) => prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]);
  };

  const handleTabClick = (tab: 'all' | 'envios' | 'tonos' | 'mayoristas' | 'cambios') => {
    setActiveTab(tab);
    setSearchQuery('');
  };

  const handleTabClickHandler = (tabKey: string) => {
    const tabMap: Record<string, 'all' | 'envios' | 'tonos' | 'mayoristas' | 'cambios'> = {
      all: 'all',
      envios: 'envios',
      tonos: 'tonos',
      mayoristas: 'mayoristas',
      cambios: 'cambios',
    };
    const tab = tabMap[tabKey];
    if (tab) handleTabClick(tab);
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    setActiveTab('all');
  };

  const tabs = (t('tabs') as unknown as string[]);

  return (
    <section id="formulario" className="w-full px-4 py-14 lg:py-20 bg-cream">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-6 border-b-ink border-[2px]"
        >
          <div>
            <span className="font-label text-sm uppercase tracking-wider text-cobalt font-bold block mb-1">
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
          <motion.p
            initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="font-body text-base text-zinc-600 max-w-md"
          >
            {t('body')}
          </motion.p>
        </motion.div>

        {/* Search + Tabs */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          {/* Search */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="relative w-full md:w-1/2"
          >
            <div className="flex items-stretch bg-white border-ink border-[4px] rounded-full shadow-pop p-1.5 focus-within:-translate-x-[1px] focus-within:-translate-y-[1px] focus-within:shadow-pop-lg transition-all">
              <div className="flex items-center pl-4 pr-2 text-ink">
                <Sparkles aria-hidden="true" className="h-6 w-6" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleSearch(e.target.value ?? '')}
                className="w-full bg-transparent font-body text-base text-ink placeholder-zinc-500 focus:outline-none px-2 py-3"
                placeholder={t('searchPlaceholder') || 'Buscá una duda...'}
              />
            </div>
          </motion.div>

          {/* Tabs */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="flex flex-wrap items-center gap-2 overflow-x-auto pb-3 no-scrollbar"
          >
            {(tabs as string[]).map((tabLabel, index) => {
              const tabKey = TABS[index];
              return (
                <motion.button
                  key={tabKey}
                  type="button"
                  onClick={() => handleTabClickHandler(tabKey as 'all' | 'envios' | 'tonos' | 'mayoristas' | 'cambios')}
                  initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={getSceneTransition(reduceMotion)}
                  whileHover={reduceMotion ? undefined : { scale: 1.02, transition: getFeedbackTransition(reduceMotion) }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98, transition: getFeedbackTransition(reduceMotion) }}
                  className={`faq-tab px-4 py-2 rounded-full border-ink border-[2px] font-label text-sm uppercase font-bold transition-all shadow-pop-sm whitespace-nowrap ${
                    activeTab === tabKey
                      ? 'bg-ink text-cream'
                      : 'bg-white text-ink hover:bg-lemon'
                  }`}
                >
                  {tabLabel}
                </motion.button>
              );
            })}
          </motion.div>
        </motion.div>

        {/* FAQ Items */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={getSceneTransition(reduceMotion)}
          className="space-y-4"
          id="faq-accordion-container"
        >
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className={`faq-item group bg-white border-ink border-[3px] rounded-[2rem] shadow-pop-lg overflow-hidden transition-all ${!filteredItems.some(f => f.id === item.id) ? 'hidden' : ''}`}
              data-category={item.category}
            >
              <motion.button
                type="button"
                onClick={() => toggleItem(item.id)}
                initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={getSceneTransition(reduceMotion)}
                whileHover={reduceMotion ? undefined : { scale: 1.01, transition: getFeedbackTransition(reduceMotion) }}
                whileTap={reduceMotion ? undefined : { scale: 0.98, transition: getFeedbackTransition(reduceMotion) }}
                className="w-full p-5 lg:p-6 text-left flex items-center justify-between gap-4 font-title text-lg text-ink font-bold focus:outline-none"
              >
                <motion.div
                  initial={reduceMotion ? undefined : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={getSceneTransition(reduceMotion)}
                  className="flex items-center gap-3"
                >
                  <span className="w-8 h-8 rounded-full bg-pink border-ink border-[2px] text-ink font-label text-sm flex items-center justify-center shrink-0">
                    {item.number}
                  </span>
                  <motion.span
                    initial={reduceMotion ? undefined : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={getSceneTransition(reduceMotion)}
                  >
                    {item.question}
                  </motion.span>
                </motion.div>

                <motion.div
                  initial={reduceMotion ? undefined : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={getSceneTransition(reduceMotion)}
                  className="faq-arrow-circle w-9 h-9 rounded-full bg-cream border-ink border-[2px] flex items-center justify-center shrink-0 group-hover:bg-lemon transition-colors"
                >
                  <CheckCircle
                    aria-hidden="true"
                    className={`h-5 w-5 transition-transform duration-300 ${openItems.includes(item.id) ? 'rotate-180' : ''}`}
                  />
                </motion.div>
              </motion.button>

              <motion.div
                className={`faq-content hidden px-6 pb-6 pt-1 text-zinc-600 font-body text-base border-t-ink border-[2px] border-dashed border-opacity-20 bg-cream/40 ${openItems.includes(item.id) ? '' : 'hidden'}`}
              >
                <motion.div
                  initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={getSceneTransition(reduceMotion)}
                  dangerouslySetInnerHTML={{ __html: item.answer }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Card */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="mt-8 p-5 bg-lemon border-ink border-[3px] rounded-[2rem] shadow-pop-lg flex items-center justify-between gap-4"
        >
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="flex items-center gap-3"
          >
            <Sparkles aria-hidden="true" className="h-7 w-7 text-ink" />
            <div>
              <p className="font-title text-lg font-bold text-ink">{t('cta.title')}</p>
              <p className="font-body text-sm text-ink">{t('cta.body')}</p>
            </div>
          </motion.div>
          <motion.a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            initial={reduceMotion ? undefined : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={getSceneTransition(reduceMotion)}
            whileHover={reduceMotion ? undefined : { scale: 1.02, transition: getFeedbackTransition(reduceMotion) }}
            whileTap={reduceMotion ? undefined : { scale: 0.98, transition: getFeedbackTransition(reduceMotion) }}
            className="px-5 py-2.5 rounded-xl bg-white border-ink border-[2px] font-label text-sm font-bold uppercase text-ink shadow-pop-sm hover:bg-pink transition-colors whitespace-nowrap shrink-0"
          >
            {t('cta.cta')}
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}