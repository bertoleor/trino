/* eslint-disable sort-imports */
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '../..');
const COMP = path.join(ROOT, 'src/components/admin/modal-ajuste-stock/reason-selector.tsx');

describe('T-K20 reason-selector guardrail', () => {
  let src: string;

  beforeEach(() => {
    src = fs.readFileSync(COMP, 'utf8');
  });

  it('reason-selector.tsx exists', () => {
    expect(fs.existsSync(COMP)).toBe(true);
  });

  it('renders reason labels (Ingreso Mayorista, Rotura / Daño, etc.)', () => {
    expect(src).toContain('Ingreso Mayorista');
    expect(src).toContain('Rotura / Daño en Manipulación');
    expect(src).toContain('Conteo Físico / Diferencia de Inventario');
    expect(src).toContain('Muestra Tester');
    expect(src).toContain('Devolución Bulto Cerrado Antes de Entrega');
  });

  it('renders 2. Seleccione el Motivo del Ajuste label', () => {
    expect(src).toContain('2. Seleccione el Motivo del Ajuste');
    expect(src).toContain('OBLIGATORIO');
  });

  it('uses id="reason-selector"', () => {
    expect(src).toContain('id="reason-selector"');
    expect(src).toContain('htmlFor="reason-selector"');
  });

  it('uses tokens (--ink, --cream, --lemon)', () => {
    expect(src).toContain('var(--ink)');
    expect(src).toContain('var(--cream)');
    expect(src).toContain('var(--lemon)');
  });
});
