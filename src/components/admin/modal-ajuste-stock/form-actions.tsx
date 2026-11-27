import * as React from 'react';
import { Button } from '@/components/ui/button';

interface FormActionsProps {
  adjustment: number;
  handleSave: () => void;
  handleCancel: () => void;
  sign: string;
}

export default function FormActions({
  adjustment,
  handleSave,
  handleCancel,
  sign,
}: FormActionsProps) {
  return (
    <section className="p-space-md gap-space-md flex items-center justify-between bg-[var(--surface-brand)]">
      <div className="gap-space-sm flex items-center">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCancel}
          className="px-space-lg py-space-sm font-headline-sm text-headline-sm bg-[var(--cream)] text-[var(--ink)] uppercase shadow-[4px_4px_0px_#1d1a21] transition-all hover:bg-[var(--lemon)] active:translate-x-0.5 active:translate-y-0.5"
        >
          CANCELAR
        </Button>
      </div>
      <Button
        variant="default"
        size="sm"
        disabled={adjustment === 0}
        onClick={handleSave}
        className="py-space-sm px-space-lg font-headline-sm text-headline-sm gap-space-sm flex max-w-md flex-1 items-center justify-center bg-[var(--ink)] text-[var(--cream)] uppercase shadow-[6px_6px_0px_#1d1a21] transition-all hover:bg-[var(--lemon)] active:translate-x-1 active:translate-y-1"
      >
        <span>
          CONFIRMAR AJUSTE ({sign}
          {adjustment} U.)
        </span>
        <span className="material-symbols-outlined text-[24px]">east</span>
      </Button>
    </section>
  );
}
