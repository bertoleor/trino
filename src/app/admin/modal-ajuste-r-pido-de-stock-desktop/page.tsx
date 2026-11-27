/* eslint-disable sort-imports */
import React from 'react';
import BalanceCard from '@/components/admin/modal-ajuste-stock/balance-card';
import FormActions from '@/components/admin/modal-ajuste-stock/form-actions';
import OperationTabs from '@/components/admin/modal-ajuste-stock/operation-tabs';
import PointsInput from '@/components/admin/modal-ajuste-stock/points-input';
import ReasonSelector from '@/components/admin/modal-ajuste-stock/reason-selector';
import { Input } from '@/components/ui/input';
import { ModalBase } from '@/components/ui/modal-base';

export const dynamic = 'force-dynamic';

export default function ModalAjusteR_pidoDeStockDesktopPage() {
  const [open, setOpen] = React.useState(true);
  const [adjustment, setAdjustment] = React.useState(6);
  const [mode, setMode] = React.useState<'acreditar' | 'descontar'>('acreditar');
  const [selectedReason, setSelectedReason] = React.useState<string>('ingreso_manual');
  const [auditNote, setAuditNote] = React.useState('Remito Mayorista #OC-9042');

  const stockFloor = 14;
  const stockReserved = 3;
  const stockAvailable = stockFloor - stockReserved;
  const projectedPoints = stockFloor + adjustment;

  const handleSave = () => setOpen(false);
  const handleCancel = () => setOpen(false);

  const handleAddQuick = (amount: number) => {
    setAdjustment((prev) => Math.min(9999, prev + amount));
  };

  const handleBackspace = () => setAdjustment((prev) => (prev > 9 ? Math.floor(prev / 10) : 0));

  const modeBg = mode === 'acreditar' ? 'bg-[var(--lemon)]' : 'bg-[var(--pink)]';
  const sign = '+';
  const modeAddClass =
    mode === 'acreditar' ? modeBg : 'border-transparent text-[var(--text-primary)]/50';
  const modeSubtractClass =
    mode === 'descontar' ? modeBg : 'border-transparent text-[var(--text-primary)]/50';

  return (
    <>
      {open && (
        <ModalBase
          id="modal-ajuste-stock-desktop"
          title="Ajustar Stock en Piso"
          description="Modal de auditoría operativa inmediata - Palermo Core"
          open={open}
          onClose={handleCancel}
        >
          <div className="space-y-6">
            <div className="gap-space-md flex items-center">
              <div className="px-space-sm font-label-ticker text-label-ticker flex items-center gap-1 border-2 border-[var(--ink)] bg-[var(--cream)] py-1 text-[var(--ink)] uppercase shadow-[3px_3px_0px_#000000]">
                <span className="material-symbols-outlined text-[16px]">location_on</span>
                <span>PALERMO HUB - GAVETA #12</span>
              </div>
            </div>

            <div className="font-headline-sm text-xl text-[var(--ink)]">HQ ADMIN</div>

            <div className="py-space-xs flex items-baseline justify-between">
              <div className="gap-space-xs flex items-baseline">
                <span className="font-display-hero text-display-hero leading-none tracking-tighter text-[var(--ink)] select-all">
                  +{adjustment} U.
                </span>
              </div>
            </div>

            <OperationTabs
              mode={mode}
              setMode={setMode}
              modeBg={modeBg}
              modeAddClass={modeAddClass}
              modeSubtractClass={modeSubtractClass}
            />

            <BalanceCard
              stockFloor={stockFloor}
              stockReserved={stockReserved}
              stockAvailable={stockAvailable}
              mode={mode}
              sign={sign}
              adjustment={adjustment}
              projectedPoints={projectedPoints}
            />

            <div className="gap-space-xs flex flex-col">
              <label
                htmlFor="audit-reference"
                className="font-label-md text-label-md text-[var(--ink)] uppercase"
              >
                Nota de auditoría u orden de compra de proveedor (opcional)
              </label>
              <Input
                id="audit-reference"
                className="p-space-sm font-body-md text-body-md w-full bg-[var(--cream)] text-[var(--ink)] uppercase shadow-[3px_3px_0px_#1d1a21] focus:bg-[var(--surface-brand)] focus:outline-none"
                placeholder="EJ. REMITO MAYORISTA #OC-9042, INFORME ROTURA #412..."
                value={auditNote}
                onChange={(e) => setAuditNote(e.target.value)}
              />
            </div>

            <ReasonSelector selectedReason={selectedReason} setSelectedReason={setSelectedReason} />

            <PointsInput
              adjustment={adjustment}
              setAdjustment={setAdjustment}
              handleAddQuick={handleAddQuick}
              handleBackspace={handleBackspace}
            />

            <FormActions
              adjustment={adjustment}
              handleSave={handleSave}
              handleCancel={handleCancel}
              sign={sign}
            />
          </div>
        </ModalBase>
      )}
    </>
  );
}
