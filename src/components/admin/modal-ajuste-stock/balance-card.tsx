import * as React from 'react';

interface BalanceCardProps {
  stockReserved: number;
  mode: 'acreditar' | 'descontar';
  sign: string;
  adjustment: number;
  projectedPoints: number;
}

export default function BalanceCard({
  stockReserved,
  mode,
  sign,
  adjustment,
  projectedPoints,
}: BalanceCardProps) {
  return (
    <section className="gap-space-md flex flex-col shadow-[6px_6px_0px_#1d1a21]">
      <div className="p-space-md gap-space-sm flex flex-col">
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
