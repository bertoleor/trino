import type * as React from 'react';
import { Button } from '@/components/ui/button';

interface FormActionsProps {
  auditNote: string;
  onAuditChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  notify: boolean;
  onNotifyChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  canSave: boolean;
  onSave: () => void;
  onCancel: () => void;
}

export function FormActions({
  auditNote,
  onAuditChange,
  notify,
  onNotifyChange,
  canSave,
  onSave,
  onCancel,
}: FormActionsProps) {
  const showError = auditNote.length > 0 && auditNote.length < 15;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label
          htmlFor="audit-note"
          className="text-sm font-semibold tracking-tight text-[var(--ink)] uppercase"
        >
          Nota de auditoría
        </label>
        <textarea
          id="audit-note"
          className="flex h-24 w-full rounded-none border-2 border-[var(--ink)] bg-[var(--cream)] px-4 py-2 text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:outline-none"
          placeholder="Mínimo 15 caracteres · Describe el motivo de este ajuste manual..."
          value={auditNote}
          onChange={onAuditChange}
          minLength={15}
          required
        />
        {showError && (
          <p className="text-xs text-[var(--surface-error)]">
            La nota de auditoría es obligatoria (mínimo 15 caracteres).
          </p>
        )}
      </div>

      <label className="flex cursor-pointer items-center gap-3 select-none">
        <input
          type="checkbox"
          checked={notify}
          onChange={onNotifyChange}
          className="h-5 w-5 shrink-0 rounded-none border-2 border-[var(--ink)] bg-[var(--cream)] text-[var(--focus-ring)] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:outline-none"
          aria-label="Notificar a Camila Navarro por email"
        />
        <span className="text-sm text-[var(--text-primary)]">
          Notificar a Camila Navarro por email
        </span>
      </label>

      <div className="flex justify-end gap-3 border-t-2 border-[var(--ink)]/20 pt-6">
        <Button variant="ghost" size="sm" onClick={onCancel}>
          Cancelar
        </Button>
        <Button variant="default" size="sm" disabled={!canSave} onClick={onSave}>
          Guardar ajuste
        </Button>
      </div>
    </div>
  );
}
