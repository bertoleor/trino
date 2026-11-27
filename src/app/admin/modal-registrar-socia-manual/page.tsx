/* eslint-disable sort-imports */
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ModalBase } from '@/components/ui/modal-base';

export const dynamic = 'force-dynamic';

export default function ModalRegistrarSociaManualPage() {
  const [open, setOpen] = React.useState(true);
  const [nombre, setNombre] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [telefono, setTelefono] = React.useState('');

  const handleSave = () => setOpen(false);
  const handleCancel = () => setOpen(false);

  return (
    <>
      {open && (
        <ModalBase
          id="modal-registrar-socia-manual"
          title="Registrar Socia Manual"
          description="Modal para registrar manualmente a una nueva socia"
          open={open}
          onClose={handleCancel}
        >
          <div className="space-y-6">
            <div className="gap-space-md flex items-center">
              <div className="px-space-sm font-label-ticker text-label-ticker flex items-center gap-1 border-2 border-[var(--ink)] bg-[var(--cream)] py-1 text-[var(--ink)] uppercase shadow-[3px_3px_0px_#000000]">
                <span className="material-symbols-outlined text-[16px]">person_add</span>
                <span>NUEVA SOCIA - MANUAL</span>
              </div>
            </div>

            <div className="gap-space-xs flex flex-col">
              <label
                htmlFor="nombre"
                className="font-label-md text-label-md text-[var(--text-primary)]/70 uppercase"
              >
                1. Nombre
              </label>
              <Input
                id="nombre"
                className="p-space-sm font-body-md text-body-md w-full bg-[var(--cream)] text-[var(--ink)] uppercase shadow-[3px_3px_0px_#1d1a21] focus:bg-[var(--surface-brand)] focus:outline-none"
                placeholder="EJ. Camila Navarro"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </div>

            <div className="gap-space-xs flex flex-col">
              <label
                htmlFor="email"
                className="font-label-md text-label-md text-[var(--text-primary)]/70 uppercase"
              >
                2. Email
              </label>
              <Input
                id="email"
                type="email"
                className="p-space-sm font-body-md text-body-md w-full bg-[var(--cream)] text-[var(--ink)] shadow-[3px_3px_0px_#1d1a21] focus:bg-[var(--surface-brand)] focus:outline-none"
                placeholder="EJ. camila@trino.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="gap-space-xs flex flex-col">
              <label
                htmlFor="telefono"
                className="font-label-md text-label-md text-[var(--text-primary)]/70 uppercase"
              >
                3. Teléfono
              </label>
              <Input
                id="telefono"
                type="tel"
                className="p-space-sm font-body-md text-body-md w-full bg-[var(--cream)] text-[var(--ink)] shadow-[3px_3px_0px_#1d1a21] focus:bg-[var(--surface-brand)] focus:outline-none"
                placeholder="EJ. +54 9 11 1234-5678"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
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
                disabled={nombre === '' || email === '' || telefono === ''}
                onClick={handleSave}
                className="py-space-sm px-space-lg font-headline-sm text-headline-sm gap-space-sm flex max-w-md flex-1 items-center justify-center bg-[var(--ink)] text-[var(--cream)] uppercase shadow-[6px_6px_0px_#1d1a21] transition-all hover:bg-[var(--lemon)] active:translate-x-1 active:translate-y-1"
              >
                <span>REGISTRAR SOCIA</span>
                <span className="material-symbols-outlined text-[24px]">east</span>
              </Button>
            </div>
          </div>
        </ModalBase>
      )}
    </>
  );
}
