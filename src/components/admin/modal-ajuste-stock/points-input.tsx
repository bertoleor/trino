import type * as React from 'react';
import { Button } from '@/components/ui/button';

interface PointsInputProps {
  adjustment: number;
  setAdjustment: React.Dispatch<React.SetStateAction<number>>;
  handleAddQuick: (amount: number) => void;
  handleBackspace: () => void;
}

export default function PointsInput({
  adjustment,
  setAdjustment,
  handleAddQuick,
  handleBackspace,
}: PointsInputProps) {
  return (
    <section className="gap-space-xs pt-space-xs flex flex-col">
      <div className="flex items-center justify-between">
        <span className="font-label-md text-label-md text-[var(--ink)] uppercase">
          3. Teclado Numérico Rápido
        </span>
        <span className="font-label-ticker text-label-ticker flex items-center gap-1 text-[var(--text-primary)]/70">
          <span className="material-symbols-outlined text-[14px]">keyboard</span>TIPEO FÍSICO
          HABILITADO
        </span>
      </div>
      <div className="gap-space-xs grid grid-cols-3">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
          <Button
            key={d}
            variant="outline"
            size="sm"
            onClick={() => {
              const s = String(adjustment);
              setAdjustment(s === '0' ? parseInt(d, 10) : Math.min(9999, parseInt(s + d, 10)));
            }}
            data-key={d}
            className="font-headline-md text-headline-md h-14 bg-[var(--cream)] text-[var(--ink)] shadow-[3px_3px_0px_#1d1a21] transition-all hover:bg-[var(--lemon)] active:translate-x-0.5 active:translate-y-0.5"
          >
            {d}
          </Button>
        ))}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setAdjustment(0)}
          data-key="CLEAR"
          className="font-headline-sm text-headline-sm h-14 bg-[var(--surface-error)] text-[var(--ink)] shadow-[3px_3px_0px_#1d1a21] transition-all hover:bg-[var(--ink)] active:translate-x-0.5 active:translate-y-0.5"
        >
          C
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleBackspace}
          data-key="BACKSPACE"
          className="font-headline-md text-headline-md flex h-14 items-center justify-center bg-[var(--cream)] text-[var(--ink)] shadow-[3px_3px_0px_#1d1a21] transition-all hover:bg-[var(--lemon)] active:translate-x-0.5 active:translate-y-0.5"
        >
          <span className="material-symbols-outlined text-[24px]">backspace</span>
        </Button>
      </div>
      <div className="gap-space-xs pt-space-xs flex">
        {[
          { label: '+500', amount: 500 },
          { label: '+1.000', amount: 1000 },
          { label: '+2.500', amount: 2500 },
          { label: '+5.000', amount: 5000 },
        ].map((btn) => (
          <Button
            key={btn.label}
            variant="outline"
            size="sm"
            onClick={() => handleAddQuick(btn.amount)}
            className="py-space-sm px-space-md font-label-lg text-label-lg flex-1 bg-[var(--cream)] text-[var(--ink)] uppercase shadow-[3px_3px_0px_#1d1a21] transition-all hover:bg-[var(--lemon)]"
          >
            {btn.label}
          </Button>
        ))}
      </div>
      <div className="px-space-sm font-label-ticker text-label-ticker flex items-center justify-between bg-[var(--cream)] py-1 text-[var(--text-primary)]/70">
        <span>ESC: CANCELAR</span>
        <span>ENTER: CONFIRMAR</span>
        <span>TAB: MOTIVOS</span>
      </div>
    </section>
  );
}
