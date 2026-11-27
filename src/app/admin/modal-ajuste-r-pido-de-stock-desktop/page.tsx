/* eslint-disable sort-imports */
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ModalBase } from '@/components/ui/modal-base';

export const dynamic = 'force-dynamic';

export default function ModalAjusteR_pidoDeStockDesktopPage() {
  const [open, setOpen] = useState(true);
  const [adjustment, setAdjustment] = useState(6);
  const [auditNote, setAuditNote] = useState('Remito Mayorista #OC-9042');

  const handleSave = () => setOpen(false);
  const handleCancel = () => setOpen(false);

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
            <div className="gap-space-md flex items-center">
              <div className="px-space-sm font-label-ticker text-label-ticker flex items-center gap-1 border-2 border-[var(--ink)] bg-[var(--cream)] py-1 text-[var(--ink)] uppercase shadow-[3px_3px_0px_#000000]">
                <span className="material-symbols-outlined text-[16px]">location_on</span>
                <span>PALERMO HUB - GAVETA #12</span>
              </div>
            </div>

            <div className="py-space-xs flex items-baseline justify-between">
              <div className="gap-space-xs flex items-baseline">
                <span className="font-display-hero text-display-hero leading-none tracking-tighter text-[var(--ink)] select-all">
                  +{adjustment} U.
                </span>
              </div>
            </div>

            <div className="gap-space-xs flex flex-col">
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
                  onClick={() => setAdjustment((a) => a + 1)}
                  className="py-space-sm px-space-md gap-space-xs font-headline-sm text-headline-sm flex flex-1 items-center justify-center border-b-2 border-[var(--ink)] bg-[var(--lemon)] text-[var(--ink)] uppercase transition-all"
                >
                  <span className="material-symbols-outlined text-[24px]">add_circle</span>+ SUMAR
                  STOCK
                </Button>
                <Button
                  id="mode-subtract"
                  variant="ghost"
                  size="sm"
                  onClick={() => setAdjustment((a) => Math.max(0, a - 1))}
                  className="py-space-sm px-space-md gap-space-xs font-headline-sm text-headline-sm flex flex-1 items-center justify-center border-b-2 border-[var(--ink)] border-transparent text-[var(--text-primary)]/50 uppercase transition-all"
                >
                  <span className="material-symbols-outlined text-[24px]">remove_circle</span>-
                  RESTAR STOCK
                </Button>
              </div>
            </div>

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
          </div>

          <div className="p-space-md gap-space-md flex items-center justify-between bg-[var(--surface-brand)]">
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
              <span>CONFIRMAR AJUSTE (+{adjustment} U.)</span>
              <span className="material-symbols-outlined text-[24px]">east</span>
            </Button>
          </div>
        </ModalBase>
      )}
    </>
  );
}
