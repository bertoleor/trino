'use client';
import { Check, Star, Zap } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

import { getSceneTransition } from '@/lib/motion-constants';
import { useTranslations } from 'next-intl';

interface Step {
	label: string;
	title: string;
	completed?: boolean;
	active?: boolean;
	status?: string;
}

const STEPS: Step[] = [
	{ label: 'Paso 1', title: 'Bolsa de Belleza', completed: true },
	{ label: 'Paso 2', title: 'Envío y Pago', completed: true },
	{ label: 'Paso 3', title: '¡Listo, ya es tuyo!', active: true, status: 'OK' },
];

export function CheckoutStepper({
	locale: _locale,
	activeStep: _activeStep,
}: {
	locale: string;
	activeStep: number;
}) {
	const t = useTranslations('checkoutConfirmation.stepper');
	const reduceMotion = useReducedMotion() ?? false;

	return (
		<section className="w-full bg-cream border-b-ink border-[3px]">
			<div className="max-w-7xl mx-auto px-4 py-6">
				<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
					{
						// eslint-disable-next-line complexity -- design-driven conditional copy/styling; extracting helpers would scatter the section. ticket: lint/design-branching
						STEPS.map((step, index) => (
							<motion.div
								key={step.label}
								initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
								animate={{ opacity: 1, y: 0 }}
								transition={getSceneTransition(reduceMotion)}
								className={`flex items-center gap-3 p-3.5 border-[2.5px] shadow-pop-sm ${
									step.active ? 'bg-pink border-ink border-[3px] shadow-pop' : 'bg-white border-ink'
								}`}
							>
								<div
									className={`w-8 h-8 rounded-full flex items-center justify-center font-display text-sm text-ink border-ink border-[2px] ${
										step.completed || step.active ? 'bg-aqua' : ''
									}`}
								>
									{step.completed ? (
										<Check aria-hidden="true" className="h-5 w-5" />
									) : step.active ? (
										<Star aria-hidden="true" className="h-5 w-5 animate-pulse" />
									) : (
										<Zap aria-hidden="true" className="h-5 w-5" />
									)}
								</div>
								<div>
									<span
										className={`font-label text-xs uppercase tracking-wider block ${step.completed || step.active ? 'text-ink font-bold' : 'text-zinc-500'}`}
									>
										{t(`step${index + 1}.label`) || step.label}
									</span>
									<span
										className={`font-display text-sm ${step.completed || step.active ? 'text-ink' : 'text-zinc-600'}`}
									>
										{t(`step${index + 1}.title`) || step.title}
									</span>
								</div>
								{step.active && (
									<span className="bg-ink text-cream text-xs font-bold uppercase px-2 py-1 border border-ink">
										{t(`step${index + 1}.status`) || step.status}
									</span>
								)}
							</motion.div>
						))
					}
				</div>
			</div>
		</section>
	);
}
