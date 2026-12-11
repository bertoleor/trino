'use client';

import type * as React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
	variant?: 'default' | 'secondary' | 'success' | 'destructive' | 'outline';
	ref?: React.Ref<HTMLSpanElement>;
}

function Badge({ className, variant, ref, ...props }: BadgeProps) {
	return (
		<span
			ref={ref}
			className={cn(
				'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[var(--ink)] font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
				variant === 'default' && 'border-[var(--ink)] bg-[var(--cream)] text-[var(--ink)]',
				variant === 'secondary' && 'border-[var(--ink)] bg-[var(--lemon)] text-[var(--ink)]',
				variant === 'success' && 'border-[var(--ink)] bg-[var(--aqua)] text-[var(--ink)]',
				variant === 'destructive' && 'border-[var(--ink)] bg-[var(--pink)] text-[var(--cream)]',
				variant === 'outline' && 'border-[var(--ink)] bg-transparent',
				className
			)}
			{...props}
		/>
	);
}
Badge.displayName = 'Badge';

export { Badge };
export default Badge;
