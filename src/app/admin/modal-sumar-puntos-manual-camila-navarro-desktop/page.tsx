/* eslint-disable sort-imports */
import * as React from 'react';
import { BalanceCard } from '@/components/admin/modal-sumar-puntos/balance-card';
import { FormActions } from '@/components/admin/modal-sumar-puntos/form-actions';
import { OperationTabs } from '@/components/admin/modal-sumar-puntos/operation-tabs';
import { PointsInput } from '@/components/admin/modal-sumar-puntos/points-input';
import { ProjectedSummary } from '@/components/admin/modal-sumar-puntos/projected-summary';
import { ReasonSelector } from '@/components/admin/modal-sumar-puntos/reason-selector';
import { Badge } from '@/components/ui/badge';
import { ModalBase } from '@/components/ui/modal-base';

export const dynamic = 'force-dynamic';

export default function ModalSumarPuntosManualCamilaNavarroDesktopPage() {
  const [open, setOpen] = React.useState(true);
  const [operation, setOperation] = React.useState<'acreditar' | 'descontar' | 'correccion'>(
    'acreditar'
  );
  const [points, setPoints] = React.useState('0');
  const [reason, setReason] = React.useState('');
  const [auditNote, setAuditNote] = React.useState('');
  const [notify, setNotify] = React.useState(false);

  const basePoints = 14200;
  const pointsValue = parseInt(points, 10) || 0;
  const projectedPoints = basePoints + pointsValue;
  const projectedArs = Math.round((pointsValue / basePoints) * 250);
  const isDescontar = operation === 'descontar';
  const canSave = !!reason && auditNote.length >= 15;

  const addQuick = (amount: number) => setPoints(String(pointsValue + amount));
  const save = () => setOpen(false);

  return (
    <>
      {open && (
        <ModalBase
          id="modal-sumar-puntos-manual"
          title="Sumar Puntos Manual"
          description="Modal para sumar puntos manualmente a la cuenta de Camila Navarro"
          open={open}
          onClose={() => setOpen(false)}
        >
          <div className="space-y-6">
            <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xl font-bold tracking-tight text-[var(--font-display)] text-[var(--ink)]">
                  HQ ADMIN
                </span>
                <Badge variant="default">Puntos de Camila Navarro</Badge>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-[var(--font-display)] text-[var(--ink)]">
                  {basePoints.toLocaleString('es-AR')}
                </span>
                <span className="text-sm text-[var(--text-primary)]/70">puntos actuales</span>
              </div>
            </header>

            <BalanceCard points={basePoints} />
            <OperationTabs operation={operation} onChange={setOperation} />
            <PointsInput
              points={points}
              onChange={setPoints}
              isDescontar={isDescontar}
              onAddQuick={addQuick}
            />
            <ProjectedSummary projectedPoints={projectedPoints} projectedArs={projectedArs} />
            <ReasonSelector reason={reason} onChange={setReason} />
            <FormActions
              auditNote={auditNote}
              onAuditChange={(e) => setAuditNote(e.target.value)}
              notify={notify}
              onNotifyChange={(e) => setNotify(e.target.checked)}
              canSave={canSave}
              onSave={save}
              onCancel={() => setOpen(false)}
            />
          </div>
        </ModalBase>
      )}
    </>
  );
}
