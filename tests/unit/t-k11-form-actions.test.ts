/* eslint-disable sort-imports */
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '../..');
const COMP = path.join(ROOT, 'src/components/admin/modal-sumar-puntos/form-actions.tsx');

describe('T-K11 form-actions guardrail', () => {
  let src: string;

  beforeEach(() => {
    src = fs.readFileSync(COMP, 'utf8');
  });

  it('form-actions.tsx exists', () => {
    expect(fs.existsSync(COMP)).toBe(true);
  });

  it('renders "Nota de auditoría" label with htmlFor', () => {
    expect(src).toContain('Nota de auditoría');
    expect(src).toContain('htmlFor="audit-note"');
  });

  it('renders textarea with minLength 15 and required', () => {
    expect(src).toContain('id="audit-note"');
    expect(src).toContain('minLength={15}');
    expect(src).toContain('required');
    expect(src).toContain('Mínimo 15 caracteres');
  });

  it('shows error when note is between 1 and 14 chars', () => {
    expect(src).toContain('auditNote.length > 0 && auditNote.length < 15');
    expect(src).toContain('La nota de auditoría es obligatoria (mínimo 15 caracteres).');
    expect(src).toContain('text-[var(--surface-error)]');
  });

  it('renders notification checkbox with aria-label', () => {
    expect(src).toContain('type="checkbox"');
    expect(src).toContain('aria-label="Notificar a Camila Navarro por email"');
    expect(src).toContain('Notificar a Camila Navarro por email');
  });

  it('disables Guardar ajuste when canSave is false', () => {
    expect(src).toContain('disabled={!canSave}');
    expect(src).toContain('Guardar ajuste');
  });

  it('calls onSave on Guardar and onCancel on Cancelar', () => {
    expect(src).toContain('onClick={onSave}');
    expect(src).toContain('onClick={onCancel}');
    expect(src).toContain('Cancelar');
  });
});
