/* eslint-disable sort-imports */
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '../..');
const PAGE = path.join(
  ROOT,
  'src/app/admin/modal-sumar-puntos-manual-camila-navarro-desktop/page.tsx'
);

describe('T-K12 modal-sumar-puntos-manual integration guardrail', () => {
  let src: string;

  beforeEach(() => {
    src = fs.readFileSync(PAGE, 'utf8');
  });

  it('modal page exists', () => {
    expect(fs.existsSync(PAGE)).toBe(true);
  });

  it('uses ModalBase with id, title and description', () => {
    expect(src).toContain('id="modal-sumar-puntos-manual"');
    expect(src).toContain('title="Sumar Puntos Manual"');
    expect(src).toContain(
      'description="Modal para sumar puntos manualmente a la cuenta de Camila Navarro"'
    );
    expect(src).toContain('open={open}');
    expect(src).toContain('onClose={() => setOpen(false)}');
  });

  it('renders HQ ADMIN header with current points context', () => {
    expect(src).toContain('HQ ADMIN');
    expect(src).toContain('puntos actuales');
    expect(src).toContain('14200');
  });

  it('composes all 6 sub-components', () => {
    expect(src).toContain('<BalanceCard');
    expect(src).toContain('<OperationTabs');
    expect(src).toContain('<PointsInput');
    expect(src).toContain('<ProjectedSummary');
    expect(src).toContain('<ReasonSelector');
    expect(src).toContain('<FormActions');
  });

  it('calculates projected points and ARS', () => {
    expect(src).toContain('basePoints + pointsValue');
    expect(src).toContain('Math.round((pointsValue / basePoints) * 250)');
    expect(src).toContain('projectedPoints');
    expect(src).toContain('projectedArs');
  });

  it('enables save only when reason and audit note >= 15 chars', () => {
    expect(src).toContain('!!reason && auditNote.length >= 15');
    expect(src).toContain('canSave');
  });

  it('renders Badge for Camila Navarro points context', () => {
    expect(src).toContain('<Badge variant="default">Puntos de Camila Navarro</Badge>');
  });
});
