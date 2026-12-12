'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
	className?: string;
}

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(({ className, ...props }, ref) => {
	return (
		<div
			ref={ref}
			className={cn('animate-pulse rounded-full bg-[var(--ink)]/10', className)}
			{...props}
		/>
	);
});
Skeleton.displayName = 'Skeleton';

function ProductCardSkeleton() {
	return (
		<div className="flex flex-col gap-3 border-[3px] border-[var(--ink)] bg-[var(--cream)] p-3 shadow-pop">
			<Skeleton className="aspect-square w-full rounded-none" />
			<Skeleton className="h-4 w-3/4 rounded-none" />
			<Skeleton className="h-6 w-1/3 rounded-none" />
		</div>
	);
}

export { ProductCardSkeleton, Skeleton };
export default Skeleton;
