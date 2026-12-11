import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive';
	size?: 'sm' | 'default';
}

export const Button: React.FC<ButtonProps> = (props) => {
	const { className, variant, size, children, ...rest } = props;
	return (
		<button
			className={cn(
				'inline-flex items-center justify-center rounded-full border border-[var(--ink)] bg-[var(--cream)] px-4 py-2 text-[var(--ink)] font-bold shadow-sm hover:bg-[var(--lemon)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
				'min-h-[44px]',
				variant === 'secondary' &&
					'border-[var(--ink)] bg-[var(--lemon)] text-[var(--ink)] hover:bg-[var(--lemon)]/80',
				variant === 'outline' && 'border-[var(--ink)] bg-transparent hover:bg-[var(--cream)]/50',
				variant === 'ghost' && 'border-transparent bg-transparent hover:bg-[var(--cream)]/50',
				variant === 'destructive' &&
					'border-[var(--ink)] bg-[var(--cream)] text-[var(--ink)] hover:bg-[var(--pink)]',
				size === 'sm' && 'h-9 px-3 text-xs',
				size === 'default' && 'h-11 px-6',
				className
			)}
			{...rest}
		>
			{children}
		</button>
	);
};

Button.displayName = 'Button';

export default Button;
