'use client';
import { getFeedbackTransition, getSceneTransition } from '@/lib/motion-constants';
import { motion, useReducedMotion } from 'motion/react';

import Image from 'next/image';
import { MessageSquare } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function CheckoutMuaAdvisory({ locale: _locale }: { locale: string }) {
	const _t = useTranslations('checkoutConfirmation.muaAdvisory');
	const reduceMotion = useReducedMotion() ?? false;
	const _feedbackTransition = getFeedbackTransition(reduceMotion);

	return (
		<motion.section
			initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={getSceneTransition(reduceMotion)}
			className="bg-white border-ink border-[3px] shadow-pop-xl p-6"
		>
			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: -8 }}
				animate={{ opacity: 1, y: 0 }}
				transition={getSceneTransition(reduceMotion)}
				className="flex items-center gap-3 pb-3 border-b-ink border-[2px]"
			>
				<div className="w-12 h-12 rounded-full bg-aqua border-ink border-[2px] flex items-center justify-center overflow-hidden">
					<Image
						width={48}
						height={48}
						src="/images/checkout/mua-advisor.webp"
						alt="MUA Advisor"
						className="w-full h-full object-cover"
					/>
				</div>
				<div>
					<span className="font-label text-xs uppercase text-zinc-500 font-bold block">
						Soporte Express 1 a 1
					</span>
					<h4 className="font-display text-base font-bold text-ink">¿Dudas con los Tonos?</h4>
				</div>
			</motion.div>

			<motion.p
				initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
				animate={{ opacity: 1, y: 0 }}
				transition={getSceneTransition(reduceMotion)}
				className="font-body text-sm text-zinc-700 mt-4 leading-relaxed"
			>
				¿No sabés cómo combinar el <strong>Gloss Oil Watermelon</strong> con el{' '}
				<strong>Solar Pop Coral Sun</strong>? Hablá gratis ahora mismo con nuestra MUA de guardia en
				CABA.
			</motion.p>

			<motion.div
				initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
				animate={{ opacity: 1, y: 0 }}
				transition={getSceneTransition(reduceMotion)}
				className="bg-cream border-ink border-[1.5px] p-3 mt-4 flex items-center gap-2"
			>
				<span className="w-2.5 h-2.5 rounded-full bg-aqua animate-pulse" aria-hidden="true" />
				<span className="font-body text-sm font-bold text-ink">
					Micaela (MUA Trino) está online
				</span>
			</motion.div>

			<motion.button
				type="button"
				initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={getSceneTransition(reduceMotion)}
				whileHover={
					reduceMotion
						? undefined
						: { scale: 1.02, transition: getFeedbackTransition(reduceMotion) }
				}
				whileTap={
					reduceMotion
						? undefined
						: { scale: 0.98, transition: getFeedbackTransition(reduceMotion) }
				}
				className="w-full mt-4 bg-aqua hover:bg-ink hover:text-cream text-ink py-3 border-ink border-[2px] font-display text-sm font-bold uppercase tracking-wide shadow-pop flex items-center justify-center gap-2 transition-all"
			>
				<MessageSquare aria-hidden="true" className="h-5 w-5" />
				Chatear con una MUA
			</motion.button>
		</motion.section>
	);
}
