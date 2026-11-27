import * as React from 'react';

interface BalanceCardProps {
  stockFloor: number;
  stockReserved: number;
  stockAvailable: number;
  mode: 'acreditar' | 'descontar';
  sign: string;
  adjustment: number;
  projectedPoints: number;
}

export default function BalanceCard({
  stockFloor,
  stockReserved,
  stockAvailable,
  mode,
  sign,
  adjustment,
  projectedPoints,
}: BalanceCardProps) {
  return (
    <section className="gap-space-md flex flex-col shadow-[6px_6px_0px_#1d1a21]">
      <div className="p-space-md gap-space-sm flex flex-col">
        <div className="gap-space-md flex items-start">
          <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center overflow-hidden bg-[var(--surface-variant)] shadow-[3px_3px_0px_#1d1a21]">
            <div className="flex h-full w-full items-center justify-center text-xl text-[var(--text-primary)]/30">
              💄
            </div>
          </div>
          <div className="flex flex-col">
            <div className="gap-space-xs mb-1 flex items-center">
              <span className="font-label-md text-label-md px-space-xs border-2 border-[var(--ink)] py-0.5 text-[var(--ink)] uppercase">
                RARE BEAUTY
              </span>
              <span className="font-label-md text-label-md px-space-xs border-2 border-[var(--ink)] py-0.5 text-[var(--ink)] uppercase">
                SKU: RB-BLUSH-HOPE
              </span>
            </div>
            <h2 className="font-headline-sm text-headline-sm leading-tight text-[var(--ink)] uppercase">
              Soft Pinch Liquid Blush
            </h2>
            <p className="font-body-md text-body-md text-[var(--text-primary)]/70">
              Tono: <strong className="font-bold text-[var(--ink)]">Hope (Dewy Rose Mauve)</strong>
            </p>
            <div className="text-right">
              <span className="font-label-ticker text-label-ticker block text-[var(--text-primary)]/70 uppercase">
                PRECIO VENTA
              </span>
              <span className="font-headline-sm text-headline-sm text-[var(--ink)]">
                $48.500 ARS
              </span>
            </div>
          </div>
        </div>
        <div className="p-space-lg flex items-center justify-between">
          <span className="font-label-ticker text-label-ticker px-space-xs bg-[var(--ink)] py-0.5 text-[var(--cream)] uppercase">
            CÁLCULO DINÁMICO EN TIEMPO REAL
          </span>
          <span className="font-label-ticker text-label-ticker text-[var(--text-primary)]/70 uppercase">
            SENTIDO: {mode === 'acreditar' ? 'INGRESO (+ POSITIVO)' : 'EGRESO (- NEGATIVO)'}
          </span>
        </div>
        <div className="py-space-xs flex items-baseline justify-between">
          <div className="gap-space-xs flex items-baseline">
            <span className="font-display-hero text-display-hero leading-none tracking-tighter text-[var(--ink)] select-all">
              {sign}
              {adjustment} U.
            </span>
          </div>
          <div className="flex flex-col items-end text-right">
            <span className="font-label-ticker text-label-ticker text-[var(--text-primary)]/70 uppercase">
              DELTA UNITARIO
            </span>
            <span className="font-label-lg text-label-lg px-space-sm bg-[var(--cream)] py-1 text-[var(--ink)] shadow-[2px_2px_0px_#1d1a21]">
              VARIACIÓN: {sign}
              {adjustment} UNIDADES
            </span>
          </div>
        </div>
        <div className="gap-space-xs pt-space-xs grid grid-cols-3">
          <div className="p-space-xs px-space-sm flex flex-col bg-[var(--surface-container-high)]">
            <span className="font-label-ticker text-label-ticker text-[var(--text-primary)]/70 uppercase">
              TOTAL EN PISO
            </span>
            <span className="font-headline-sm text-headline-sm text-[var(--ink)]">
              {stockFloor} U.
            </span>
          </div>
          <div className="p-space-xs px-space-sm flex flex-col bg-[var(--surface-container-high)]">
            <span className="font-label-ticker text-label-ticker text-[var(--text-primary)]/70 uppercase">
              DISP. INMEDIATO
            </span>
            <span className="font-headline-sm text-headline-sm text-[var(--ink)]">
              {stockAvailable} U.
            </span>
          </div>
          <div className="p-space-xs px-space-sm flex flex-col bg-[var(--surface-brand)]">
            <span className="font-label-ticker text-label-ticker text-[var(--ink)] uppercase">
              RESERVADOS PEDIDOS
            </span>
            <span className="font-headline-sm text-headline-sm text-[var(--ink)]">
              {stockReserved} U.
            </span>
          </div>
        </div>
        <div className="p-space-sm gap-space-sm flex items-center bg-[var(--cream)] shadow-[3px_3px_0px_#1d1a21]">
          <span className="material-symbols-outlined text-[28px] text-[var(--ink)]">
            arrow_forward
          </span>
          <div className="flex flex-col">
            <span className="font-label-ticker text-label-ticker text-[var(--text-primary)]/70 uppercase">
              PROYECCIÓN POST-CONFIRMACIÓN
            </span>
            <p className="font-headline-sm text-headline-sm leading-tight text-[var(--ink)] uppercase">
              Nuevo stock físico:{' '}
              <strong className="font-black text-[var(--ink)] underline decoration-2">
                {projectedPoints} unidades
              </strong>{' '}
              ({Math.max(0, projectedPoints - stockReserved)} disponibles para venta online)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
