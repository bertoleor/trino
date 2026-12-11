'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
	({ className, type, ...props }, ref) => {
		return (
			<input
				type={type}
				ref={ref}
				className={cn(
					'flex h-11 w-full rounded-none border border-[var(--ink)] bg-[var(--cream)] px-3 py-2 text-[var(--ink)] shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-bold placeholder:text-[var(--text-primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
					className
				)}
				{...props}
			/>
		);
	}
);
Input.displayName = 'Input';

export { Input };
export default Input;
