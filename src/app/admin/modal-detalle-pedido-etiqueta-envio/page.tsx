/* eslint-disable sort-imports */
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ModalBase } from '@/components/ui/modal-base';

export const dynamic = 'force-dynamic';

export default function ModalDetallePedidoEtiquetaEnvioPage() {
  const [open, setOpen] = React.useState(true);
  const [pedidoId] = React.useState('PED-2026-1142');
  const [trackingNumber, setTrackingNumber] = React.useState('');

  const handleSave = () => setOpen(false);
  const handleCancel = () => setOpen(false);

  return (
    <>
      {open && (
        <ModalBase
          id="modal-detalle-pedido-etiqueta-envio"
          title="Detalle Pedido - Etiqueta de Envío"
          description="Modal de gestión de etiquetas de envío y tracking"
          open={open}
          onClose={handleCancel}
        >
          <div className="space-y-6">
            <div className="gap-space-md flex items-center">
              <div className="px-space-sm font-label-ticker text-label-ticker flex items-center gap-1 border-2 border-[var(--ink)] bg-[var(--cream)] py-1 text-[var(--ink)] uppercase shadow-[3px_3px_0px_#000000]">
                <span className="material-symbols-outlined text-[16px]">local_shipping</span>
                <span>ENVÍO - PEDIDO #{pedidoId}</span>
              </div>
            </div>

            <div className="py-space-xs flex items-baseline justify-between">
              <div className="gap-space-xs flex items-baseline">
                <span className="font-display-hero text-display-hero leading-none tracking-tighter text-[var(--ink)] select-all">
                  {pedidoId}
                </span>
              </div>
            </div>

            <div className="gap-space-xs flex flex-col">
              <label
                htmlFor="tracking-number"
                className="font-label-md text-label-md text-[var(--text-primary)]/70 uppercase"
              >
                1. Número de Tracking
              </label>
              <Input
                id="tracking-number"
                className="p-space-sm font-body-md text-body-md w-full bg-[var(--cream)] text-[var(--ink)] uppercase shadow-[3px_3px_0px_#1d1a21] focus:bg-[var(--surface-brand)] focus:outline-none"
                placeholder="EJ. AR123456789BR"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
              />
            </div>

            <div className="gap-space-xs pt-space-xs flex flex-col">
              <div className="gap-space-sm flex items-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {}}
                  className="py-space-sm px-space-md font-label-lg text-label-lg flex-1 bg-[var(--cream)] text-[var(--ink)] uppercase shadow-[3px_3px_0px_#1d1a21] transition-all hover:bg-[var(--lemon)]"
                >
                  <span className="material-symbols-outlined text-[20px]">print</span>IMPRIMIR
                  ETIQUETA
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {}}
                  className="py-space-sm px-space-md font-label-lg text-label-lg flex-1 bg-[var(--cream)] text-[var(--ink)] uppercase shadow-[3px_3px_0px_#1d1a21] transition-all hover:bg-[var(--lemon)]"
                >
                  <span className="material-symbols-outlined text-[20px]">email</span>ENVIAR POR
                  EMAIL
                </Button>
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
                disabled={trackingNumber === ''}
                onClick={handleSave}
                className="py-space-sm px-space-lg font-headline-sm text-headline-sm gap-space-sm flex max-w-md flex-1 items-center justify-center bg-[var(--ink)] text-[var(--cream)] uppercase shadow-[6px_6px_0px_#1d1a21] transition-all hover:bg-[var(--lemon)] active:translate-x-1 active:translate-y-1"
              >
                <span>GUARDAR ETIQUETA</span>
                <span className="material-symbols-outlined text-[24px]">east</span>
              </Button>
            </div>
          </div>
        </ModalBase>
      )}
    </>
  );
}
