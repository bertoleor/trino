import type * as React from 'react';
import { Button } from '@/components/ui/button';

interface OperationTabsProps {
  mode: 'acreditar' | 'descontar';
  setMode: React.Dispatch<React.SetStateAction<'acreditar' | 'descontar'>>;
  modeBg: string;
}

export default function OperationTabs({ mode, setMode, modeBg }: OperationTabsProps) {
  const modeAddClass =
    mode === 'acreditar' ? modeBg : 'border-transparent text-[var(--text-primary)]/50';
  const modeSubtractClass =
    mode === 'descontar' ? modeBg : 'border-transparent text-[var(--text-primary)]/50';

  return (
    <section className="gap-space-xs flex flex-col">
      <label
        htmlFor="mode-add"
        className="font-label-md text-label-md text-[var(--text-primary)]/70 uppercase"
      >
        1. Sentido del Ajuste de Stock
      </label>
      <div className="gap-space-sm grid grid-cols-2">
        <Button
          id="mode-add"
          variant="ghost"
          size="sm"
          onClick={() => setMode('acreditar')}
          className={`py-space-sm px-space-md gap-space-xs font-headline-sm text-headline-sm flex flex-1 items-center justify-center uppercase transition-all ${modeAddClass} border-b-2 border-[var(--ink)]`}
        >
          <span className="material-symbols-outlined text-[24px]">add_circle</span>+ SUMAR STOCK
        </Button>
        <Button
          id="mode-subtract"
          variant="ghost"
          size="sm"
          onClick={() => setMode('descontar')}
          className={`py-space-sm px-space-md gap-space-xs font-headline-sm text-headline-sm flex flex-1 items-center justify-center uppercase transition-all ${modeSubtractClass} border-b-2 border-[var(--ink)]`}
        >
          <span className="material-symbols-outlined text-[24px]">remove_circle</span>- RESTAR STOCK
        </Button>
      </div>
    </section>
  );
}
