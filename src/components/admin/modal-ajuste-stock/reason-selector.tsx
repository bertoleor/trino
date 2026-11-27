import type * as React from 'react';
import { Button } from '@/components/ui/button';

interface ReasonSelectorProps {
  selectedReason: string;
  setSelectedReason: React.Dispatch<React.SetStateAction<string>>;
}

const REASONS = [
  { value: 'ingreso_manual', label: 'Ingreso Mayorista' },
  { value: 'rotura_daño', label: 'Rotura / Daño en Manipulación' },
  { value: 'conteo_físico', label: 'Conteo Físico / Diferencia de Inventario' },
  { value: 'muestra_testers', label: 'Muestra Tester' },
  { value: 'devolución_bulto', label: 'Devolución Bulto Cerrado Antes de Entrega' },
];

export default function ReasonSelector({ selectedReason, setSelectedReason }: ReasonSelectorProps) {
  return (
    <section className="gap-space-xs flex flex-col">
      <div className="flex items-center justify-between">
        <label
          htmlFor="reason-selector"
          className="font-label-md text-label-md text-[var(--ink)] uppercase"
        >
          2. Seleccione el Motivo del Ajuste
        </label>
        <span className="font-label-ticker text-label-ticker text-[var(--text-primary)]/70">
          OBLIGATORIO
        </span>
      </div>
      <div className="gap-space-xs flex flex-col" id="reason-selector">
        {REASONS.map((r) => {
          const isSelected = selectedReason === r.value;
          const reasonBtnClass = isSelected
            ? 'w-full text-left p-space-sm font-label-lg text-label-lg uppercase transition-all bg-[var(--lemon)] text-[var(--ink)] shadow-[3px_3px_0px_#1d1a21] flex items-center justify-between'
            : 'w-full text-left p-space-sm font-label-lg text-label-lg uppercase transition-all bg-[var(--cream)] text-[var(--text-primary)] shadow-[3px_3px_0px_#1d1a21] hover:bg-[var(--cream)]/50 flex items-center justify-between';
          return (
            <Button
              key={r.value}
              variant="outline"
              size="sm"
              onClick={() => setSelectedReason(r.value)}
              className={reasonBtnClass}
            >
              <span>[ {r.label} ]</span>
              {isSelected && (
                <span className="material-symbols-outlined text-[18px] text-[var(--ink)]">
                  check_circle
                </span>
              )}
            </Button>
          );
        })}
      </div>
    </section>
  );
}
