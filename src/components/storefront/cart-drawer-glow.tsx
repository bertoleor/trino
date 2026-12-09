'use client';

import { motion, useReducedMotion } from 'motion/react';
import { 
  ShoppingBag, 
  X, 
  Bolt, 
  Star, 
  CheckCircle, 
  Minus, 
  Plus, 
  Delete, 
  ArrowForward,
  Gift,
  Shield,
  Inventory,
  LocalShipping,
  CreditCard,
  VerifiedUser
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getSceneTransition, getFeedbackTransition } from '@/lib/motion-constants';
import { cn } from '@/lib/utils';
import { formatPriceARS } from '@/lib/money/format-price-ars';

const BRAND_EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
const FEEDBACK_DURATION = 0.16;

interface CartItem {
  id: string;
  name: string;
  brand: string;
  priceCents: number;
  quantity: number;
  imageUrl: string;
  shade: string;
  badge?: string;
  glowPointsMatch?: string;
}

interface CartDrawerGlowProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  discountCents: number;
  shippingCents: number;
  totalCents: number;
  glowPointsUsed: number;
  discountCode?: string;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onApplyDiscountCode: (code: string) => void;
  onRemoveDiscountCode: () => void;
  onCheckout: () => void;
}

const SHIPPING_THRESHOLD_CENTS = 5500000; // $55.000 ARS
const SHIPPING_COST_CENTS = 450000; // $4.500 ARS

export function CartDrawerGlow({ 
  isOpen, 
  onClose, 
  items, 
  subtotal,
  discountCents,
  shippingCents,
  totalCents,
  glowPointsUsed,
  discountCode,
  onUpdateQuantity,
  onRemoveItem,
  onApplyDiscountCode,
  onRemoveDiscountCode,
  onCheckout
}: CartDrawerGlowProps) {
  const t = useTranslations('cart.drawer');
  const reduceMotion = useReducedMotion() ?? false;
  const feedbackTransition = getFeedbackTransition(reduceMotion);

  const hasFreeShipping = subtotal >= SHIPPING_THRESHOLD_CENTS;
  const shippingProgress = Math.min(100, (subtotal / SHIPPING_THRESHOLD_CENTS) * 100);
  const isShippingFree = shippingCents === 0;

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={getSceneTransition(reduceMotion)}
        className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-sm flex justify-end"
        onClick={onClose}
      >
        {/* Cart Drawer */}
        <motion.aside
          initial={reduceMotion ? undefined : { x: 490 }}
          animate={{ x: 0 }}
          transition={getSceneTransition(reduceMotion)}
          className="w-full max-w-[490px] h-full bg-cream flex flex-col shadow-[8px_0px_0px_#17141B] border-l-ink border-[3px]"
        >
          {/* Drawer Header */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="bg-cream border-b-ink border-[3px] p-4 flex items-center justify-between flex-shrink-0"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-lemon border-ink border-[2px] flex items-center justify-center shadow-pop-sm">
                <ShoppingBag aria-hidden="true" className="h-5 w-5 text-ink" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-xl font-bold text-ink">Tu Bolsa</h2>
                  <span className="bg-pink text-ink font-label text-xs font-bold uppercase px-2 py-0.5 border-ink border-[2px] shadow-pop-sm">{items.length} ítems</span>
                </div>
                <p className="font-body text-xs text-zinc-500 font-medium">Productos reservados por 15 minutos</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              whileHover={reduceMotion ? undefined : { scale: 1.1 }}
              whileTap={reduceMotion ? undefined : { scale: 0.9 }}
              transition={feedbackTransition}
              className="w-10 h-10 rounded-full bg-cream border-ink border-[2px] flex items-center justify-center text-ink hover:bg-lemon shadow-pop-sm active:scale-95 transition-all"
            >
              <X aria-hidden="true" className="h-6 w-6 font-bold" />
            </button>
          </motion.div>

          {/* Drawer Body */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="flex-1 overflow-y-auto p-4 space-y-4 bg-cream"
          >
            {/* Free Shipping Ticker */}
            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="bg-white border-ink border-[2px] p-3.5 rounded-xl space-y-2 shadow-pop-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Bolt aria-hidden="true" className="h-5 w-5 text-tangerine font-bold" />
                  <span className="font-label text-xs font-black uppercase tracking-wide text-ink">{hasFreeShipping ? t('freeShippingAchieved') : t('freeShippingProgress')}</span>
                </div>
              </div>
              {!hasFreeShipping && (
                <>
                  <p className="font-body text-xs text-zinc-500">{t('freeShippingRemaining', { amount: formatPriceARS((SHIPPING_THRESHOLD_CENTS - subtotal) / 100) })}</p>
                  <div className="w-full bg-cream border-ink border-[2px] h-3 rounded-full overflow-hidden mt-1 p-0.5">
                    <motion.div
                      initial={reduceMotion ? undefined : { width: 0 }}
                      animate={{ width: shippingProgress + '%' }}
                      transition={{ duration: 0.5, ease: BRAND_EASE }}
                      className="h-full bg-aqua rounded-full transition-all duration-500"
                    />
                  </div>
                </>
              )}
              {hasFreeShipping && (
                <p className="font-body text-xs text-zinc-500">Superaste el mínimo para envíos express bonificados a todo el país.</p>
              )}
            </motion.div>

            {/* Glow Points Discount Notification */}
            {glowPointsUsed > 0 && (
              <motion.div
                initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={getSceneTransition(reduceMotion)}
                className="bg-cream border-ink border-[2px] p-3.5 rounded-xl relative shadow-pop border-2 border-ink"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lemon text-ink border-ink border-[2px] font-label text-[10px] font-black uppercase tracking-wider shadow-pop-sm">
                      <Star aria-hidden="true" className="h-3 w-3 text-ink" style={{ fontVariationSettings: "'FILL' 1" }} />
                      <span>Beneficio Club Trino</span>
                    </div>
                    <h4 className="font-display text-base font-bold text-ink">Canjeaste {glowPointsUsed} Puntos Glow</h4>
                    <p className="font-body text-xs text-zinc-500">Tenés un descuento exclusivo de {formatPriceARS(discountCents / 100)} en tu compra total.</p>
                    <div className="pt-1 flex flex-wrap items-center gap-2">
                      <div className="inline-flex items-center gap-1.5 bg-cream border-ink border-[2px] px-2.5 py-1 rounded-lg shadow-pop-sm">
                        <span className="font-brand text-xs font-black text-ink tracking-wider">{discountCode || 'GLOW-5000-SOFI'}</span>
                        <CheckCircle aria-hidden="true" className="h-4 w-4 text-aqua font-bold" style={{ fontVariationSettings: "'FILL' 1" }} />
                      </div>
                      <span className="inline-flex items-center font-brand text-xs font-black text-ink bg-pink border-ink border-[2px] px-2.5 py-1 rounded-lg shadow-pop-sm">-{formatPriceARS(discountCents / 100)}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onRemoveDiscountCode}
                    className="font-display text-xs font-bold text-zinc-500 underline hover:text-ink transition-colors py-1"
                  >
                    Quitar
                  </button>
                </div>
              </motion.div>
            )}

            {/* Cart Items */}
            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="space-y-3"
            >
              {items.map((item) => (
                <motion.article
                  key={item.id}
                  initial={reduceMotion ? undefined : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ ...getSceneTransition(reduceMotion), delay: 0.05 }}
                  className="bg-white border-ink border-[2px] p-3 rounded-xl flex gap-3 items-center shadow-pop-sm"
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-cream border-ink border-[2px] flex-shrink-0">
                    <img 
                      src={item.imageUrl} 
                      alt={item.name} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="font-label text-[10px] uppercase font-bold text-zinc-500 block">{item.brand}</span>
                        <h5 className="font-display text-sm font-bold text-ink truncate">{item.name}</h5>
                        <p className="font-body text-xs text-zinc-500">Tono: {item.shade}</p>
                        {item.glowPointsMatch && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded bg-lemon border-ink border-[1.5px] text-[9px] font-bold uppercase">{item.glowPointsMatch}</span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="text-zinc-500 hover:text-tangerine transition-colors"
                        title="Eliminar ítem"
                      >
                        <Delete aria-hidden="true" className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-2.5">
                      <div className="flex items-center bg-cream border-ink border-[2px] rounded-lg px-1 py-0.5 shadow-pop-sm">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          aria-label="Disminuir"
                          className="w-6 h-6 flex items-center justify-center font-bold text-ink hover:bg-lemon rounded"
                        >
                          <Minus aria-hidden="true" className="h-4 w-4" />
                        </button>
                        <span className="w-6 text-center font-brand text-xs font-bold text-ink">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          aria-label="Aumentar"
                          className="w-6 h-6 flex items-center justify-center font-bold text-ink hover:bg-lemon rounded"
                        >
                          <Plus aria-hidden="true" className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="font-display text-sm font-black text-ink">
                        {formatPriceARS((item.priceCents * item.quantity) / 100)}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            {/* Gift for Glow Lover */}
            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="bg-lemon border-ink border-[2px] p-3.5 rounded-xl flex items-center gap-3 shadow-pop-sm"
            >
              <div className="w-10 h-10 rounded-full bg-white border-ink border-[2px] flex items-center justify-center flex-shrink-0">
                <Gift aria-hidden="true" className="h-5 w-5 text-ink" />
              </div>
              <div>
                <span className="font-display text-xs font-bold uppercase text-ink block">Regalo por ser Glow Lover</span>
                <p className="font-body text-xs text-ink">1 Mini Glaze Sample sorpresa incluido sin cargo en tu paquete.</p>
              </div>
            </motion.div>

            {/* Discount Code Input */}
            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="flex items-center justify-between pt-1"
            >
              <button
                type="button"
                className="font-display text-xs font-bold text-ink flex items-center gap-1 hover:underline"
              >
                <span className="material-symbols-outlined text-sm">confirmation_number</span>
                ¿Tenés otro código de descuento?
              </button>
              {discountCode && (
                <span className="font-brand text-xs font-bold text-aqua">1 cupón activo</span>
              )}
            </motion.div>
          </motion.div>

          {/* Drawer Footer - Order Summary & Checkout */}
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={getSceneTransition(reduceMotion)}
            className="p-4 bg-cream border-t-ink border-[3px] space-y-3.5 flex-shrink-0"
          >
            {/* Summary Metrics */}
            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="space-y-1.5 font-body text-xs"
            >
              <div className="flex items-center justify-between text-zinc-500">
                <span>Subtotal productos ({items.length})</span>
                <span className="font-display text-xs font-bold text-ink">{formatPriceARS(subtotal / 100)}</span>
              </div>
              {discountCents > 0 && (
                <div className="flex items-center justify-between text-ink">
                  <span className="flex items-center gap-1 font-medium">
                    <Star aria-hidden="true" className="h-4 w-4 text-tangerine" />
                    <span className="font-label text-xs font-bold uppercase">Descuento Puntos Glow ({glowPointsUsed} pts)</span>
                  </span>
                  <span className="font-display text-xs font-bold text-tangerine">-{formatPriceARS(discountCents / 100)}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-zinc-500">
                <span className="flex items-center gap-1">
                  <LocalShipping aria-hidden="true" className="h-4 w-4 text-tangerine" />
                  <span>Envío a CABA/GBA (Moto Express)</span>
                </span>
                <div className="flex items-center gap-1.5">
                  {isShippingFree ? (
                    <>
                      <span className="line-through text-zinc-500 text-[11px]">{formatPriceARS(SHIPPING_COST_CENTS / 100)}</span>
                      <span className="font-label text-xs font-black text-aqua uppercase">GRATIS</span>
                    </>
                  ) : (
                    <span className="font-display text-xs font-bold">{formatPriceARS(shippingCents / 100)}</span>
                  )}
                </div>
              </div>
              <motion.div
                initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={getSceneTransition(reduceMotion)}
                className="pt-2 border-t-ink border-[2px] flex items-baseline justify-between"
              >
                <div>
                  <span className="font-display text-base font-bold text-ink block">Total Final</span>
                  <span className="font-body text-[11px] text-zinc-500">o 3 cuotas fijas sin interés de {formatPriceARS(Math.round(totalCents / 3) / 100)}</span>
                </div>
                <div className="text-right">
                  <span className="font-display text-xl font-black text-ink">{formatPriceARS(totalCents / 100)}</span>
                  <span className="font-display text-[10px] font-bold text-zinc-500 ml-0.5">ARS</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Checkout Button */}
            <motion.button
              type="button"
              onClick={onCheckout}
              whileHover={reduceMotion ? undefined : { x: -2, y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              transition={feedbackTransition}
              className="w-full py-3.5 px-4 rounded-xl bg-ink text-cream border-ink border-[3px] shadow-pop hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-pop-lg active:translate-x-1 active:translate-y-1 active:shadow-none transition-all group flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <span className="font-brand text-xs font-black uppercase tracking-wider text-lemon">INICIAR CHECKOUT</span>
                <ArrowForward aria-hidden="true" className="h-5 w-5 text-lemon group-hover:translate-x-1 transition-transform" />
              </div>
              <span className="font-display text-sm font-black text-cream">{formatPriceARS(totalCents / 100)}</span>
            </motion.button>

            {/* Trust Badges */}
            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={getSceneTransition(reduceMotion)}
              className="grid grid-cols-3 gap-2 pt-0.5"
            >
              <div className="flex flex-col items-center text-center p-1.5 bg-white border-ink border-[2px] rounded-lg shadow-pop-sm">
                <Inventory aria-hidden="true" className="h-4 w-4 text-ink" />
                <span className="font-label text-[9px] font-bold text-ink uppercase mt-0.5">Stock CABA</span>
              </div>
              <div className="flex flex-col items-center text-center p-1.5 bg-white border-ink border-[2px] rounded-lg shadow-pop-sm">
                <Shield aria-hidden="true" className="h-4 w-4 text-ink" />
                <span className="font-label text-[9px] font-bold text-ink uppercase mt-0.5">Pago Seguro</span>
              </div>
              <div className="flex flex-col items-center text-center p-1.5 bg-white border-ink border-[2px] rounded-lg shadow-pop-sm">
                <VerifiedUser aria-hidden="true" className="h-4 w-4 text-ink" />
                <span className="font-label text-[9px] font-bold text-ink uppercase mt-0.5">Compra Protegida</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.aside>
      </motion.div>
    </>
  );
}