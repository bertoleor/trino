/* eslint-disable sort-imports */
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '../..');
const COMP = path.join(ROOT, 'src/components/admin/modal-sumar-puntos/projected-summary.tsx');

describe('T-K09 projected-summary guardrail', () => {
  let src: string;

  beforeEach(() => {
    src = fs.readFileSync(COMP, 'utf8');
  });

  it('projected-summary.tsx exists', () => {
    expect(fs.existsSync(COMP)).toBe(true);
  });

  it('renders "Proyección de saldo" title', () => {
    expect(src).toContain('Proyección de saldo');
  });

  it('displays projected points with es-AR formatting', () => {
    expect(src).toContain('projectedPoints.toLocaleString("es-AR")');
    expect(src).toContain('text-3xl font-bold text-[var(--ink)]');
    expect(src).toContain('pts proyectados');
  });

  it('displays ARS equivalent in aqua color', () => {
    expect(src).toContain('projectedArs.toLocaleString("es-AR")');
    expect(src).toContain('text-[var(--aqua)]');
    expect(src).toContain('ARS equivalente');
  });

  it('shows immediate reflection message', () => {
    expect(src).toContain('El nuevo saldo se verá reflejado inmediatamente en la cuenta.');
  });

  it('uses lilac border and cream background', () => {
    expect(src).toContain('border-[var(--lilac)]');
    expect(src).toContain('bg-[var(--cream)]');
    expect(src).toContain('shadow-pop-sm');
  });
});
