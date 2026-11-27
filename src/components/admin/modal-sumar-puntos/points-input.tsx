/* eslint-disable sort-imports */
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

interface PointsInputProps {
  points: string;
  onChange: (value: string) => void;
  isDescontar: boolean;
  onAddQuick: (amount: number) => void;
}

const QUICK = [
  { label: '+500', amount: 500 },
  { label: '+1.000', amount: 1000 },
  { label: '+2.500', amount: 2500 },
  { label: '+5.000', amount: 5000 },
];

export function PointsInput({ points, onChange, isDescontar, onAddQuick }: PointsInputProps) {
  return (
    <Card className="shadow-pop-sm">
      <CardHeader>
        <CardTitle>Cantidad de puntos</CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="flex items-center gap-3">
          <Input
            type="number"
            value={points}
            onChange={(e) => onChange(e.target.value.replace(/[^0-9]/g, ''))}
            placeholder="0"
            className="w-32"
          />
          <div className="flex flex-wrap gap-2">
            {QUICK.map((btn) => (
              <Button
                key={btn.label}
                variant="outline"
                size="sm"
                onClick={() => onAddQuick(btn.amount)}
              >
                {btn.label}
              </Button>
            ))}
          </div>
        </div>
        <p className="mt-3 text-xs text-[var(--text-primary)]/50">
          Ingresá la cantidad a {isDescontar ? 'descontar' : 'acreditar'}.
        </p>
      </CardContent>
    </Card>
  );
}
