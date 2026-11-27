/* eslint-disable sort-imports */
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ModalBase } from '@/components/ui/modal-base';

export const dynamic = 'force-dynamic';

export default function ModalIngresoMercaderYRemitoProveedorPage() {
  const [open, setOpen] = React.useState(true);
  const [nombreMercader, setNombreMercader] = React.useState('');
  const [numeroRemito, setNumeroRemito] = React.useState('');
  const [proveedor, setProveedor] = React.useState('');

  const handleSave = () => setOpen(false);
  const handleCancel = () => setOpen(false);

  return (
    <>
      {open && (
        <ModalBase
          id="modal-ingreso-mercader-y-remito-proveedor"
          title="Ingreso Mercader y Remito Proveedor"
          description="Modal para registrar ingreso de mercadería y remito de proveedor"
          open={open}
          onClose={handleCancel}
        >
          <div className="space-y-6">
            <div className="gap-space-md flex items-center">
              <div className="px-space-sm font-label-ticker text-label-ticker flex items-center gap-1 border-2 border-[var(--ink)] bg-[var(--cream)] py-1 text-[var(--ink)] uppercase shadow-[3px_3px_0px_#000000]">
                <span className="material-symbols-outlined text-[16px]">inventory_2</span>
                <span>INGRESO MERCADER - PROVEEDOR</span>
              </div>
            </div>

            <div className="gap-space-xs flex flex-col">
              <label
                htmlFor="nombre-mercader"
                className="font-label-md text-label-md text-[var(--text-primary)]/70 uppercase"
              >
                1. Nombre del Mercader
              </label>
              <Input
                id="nombre-mercader"
                className="p-space-sm font-body-md text-body-md w-full bg-[var(--cream)] text-[var(--ink)] uppercase shadow-[3px_3px_0px_#1d1a21] focus:bg-[var(--surface-brand)] focus:outline-none"
                placeholder="EJ. Juan Pérez"
                value={nombreMercader}
                onChange={(e) => setNombreMercader(e.target.value)}
              />
            </div>

            <div className="gap-space-xs flex flex-col">
              <label
                htmlFor="numero-remito"
                className="font-label-md text-label-md text-[var(--text-primary)]/70 uppercase"
              >
                2. Número de Remito
              </label>
              <Input
                id="numero-remito"
                className="p-space-sm font-body-md text-body-md w-full bg-[var(--cream)] text-[var(--ink)] uppercase shadow-[3px_3px_0px_#1d1a21] focus:bg-[var(--surface-brand)] focus:outline-none"
                placeholder="EJ. REM-2026-001"
                value={numeroRemito}
                onChange={(e) => setNumeroRemito(e.target.value)}
              />
            </div>

            <div className="gap-space-xs flex flex-col">
              <label
                htmlFor="proveedor"
                className="font-label-md text-label-md text-[var(--text-primary)]/70 uppercase"
              >
                3. Proveedor
              </label>
              <Input
                id="proveedor"
                className="p-space-sm font-body-md text-body-md w-full bg-[var(--cream)] text-[var(--ink)] uppercase shadow-[3px_3px_0px_#1d1a21] focus:bg-[var(--surface-brand)] focus:outline-none"
                placeholder="EJ. Proveedor Mayorista SA"
                value={proveedor}
                onChange={(e) => setProveedor(e.target.value)}
              />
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
                disabled={nombreMercader === '' || numeroRemito === '' || proveedor === ''}
                onClick={handleSave}
                className="py-space-sm px-space-lg font-headline-sm text-headline-sm gap-space-sm flex max-w-md flex-1 items-center justify-center bg-[var(--ink)] text-[var(--cream)] uppercase shadow-[6px_6px_0px_#1d1a21] transition-all hover:bg-[var(--lemon)] active:translate-x-1 active:translate-y-1"
              >
                <span>GUARDAR INGRESO</span>
                <span className="material-symbols-outlined text-[24px]">east</span>
              </Button>
            </div>
          </div>
        </ModalBase>
      )}
    </>
  );
}
