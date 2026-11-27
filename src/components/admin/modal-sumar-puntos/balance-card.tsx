import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface BalanceCardProps {
  points: number;
}

export function BalanceCard({ points }: BalanceCardProps) {
  return (
    <Card className="shadow-pop">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-[var(--pink)]">●</span> Saldo de puntos
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold text-[var(--font-display)] text-[var(--ink)]">
            {points.toLocaleString('es-AR')}
          </span>
          <span className="text-sm text-[var(--text-primary)]/60">pts</span>
        </div>
        <p className="mt-2 text-sm text-[var(--text-primary)]/50">
          Cuenta de Camila Navarro · Última actualización: hoy
        </p>
      </CardContent>
    </Card>
  );
}
