import { Button } from '@/components/ui/button';

interface ReasonSelectorProps {
  reason: string;
  onChange: (value: string) => void;
}

const REASONS = [
  { value: 'ajuste_manual', label: 'Ajuste manual por error de carga' },
  { value: 'regalo_cumpleanos', label: 'Regalo de cumpleaños' },
  { value: 'lealtad_club', label: 'Bonificación por lealtad al club' },
  { value: 'recupero_puntos', label: 'Recupero de puntos caducados' },
  { value: 'otro', label: 'Otro motivo' },
];

export function ReasonSelector({ reason, onChange }: ReasonSelectorProps) {
  return (
    <div className="space-y-3">
      <span className="text-sm font-semibold tracking-tight text-[var(--ink)] uppercase">
        Motivo de la operación
      </span>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {REASONS.map((r) => (
          <Button
            key={r.value}
            variant="outline"
            size="sm"
            onClick={() => onChange(r.value)}
            className={`w-full justify-start text-left ${reason === r.value ? 'border-[var(--ink)] bg-[var(--lemon)] font-semibold text-[var(--ink)]' : 'border-[var(--ink)]/30 text-[var(--text-primary)]/60 hover:bg-[var(--cream)]/50'}`}
          >
            {r.label}
            {reason === r.value && <span className="ml-auto text-[var(--ink)]">✓</span>}
          </Button>
        ))}
      </div>
    </div>
  );
}
