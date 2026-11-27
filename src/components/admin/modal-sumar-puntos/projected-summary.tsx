import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ProjectedSummaryProps {
  projectedPoints: number;
  projectedArs: number;
}

export function ProjectedSummary({ projectedPoints, projectedArs }: ProjectedSummaryProps) {
  return (
    <Card className="shadow-pop-sm border-2 border-[var(--lilac)] bg-[var(--cream)]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-[var(--lilac)]">●</span> Proyección de saldo
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-[var(--font-display)] text-[var(--ink)]">
            {projectedPoints.toLocaleString('es-AR')}
          </span>
          <span className="text-sm text-[var(--text-primary)]/60">pts proyectados</span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-xl font-bold text-[var(--aqua)] text-[var(--font-display)]">
            +${projectedArs.toLocaleString('es-AR')}
          </span>
          <span className="text-sm text-[var(--text-primary)]/50">ARS equivalente</span>
        </div>
        <p className="mt-3 text-xs text-[var(--text-primary)]/50">
          El nuevo saldo se verá reflejado inmediatamente en la cuenta.
        </p>
      </CardContent>
    </Card>
  );
}
