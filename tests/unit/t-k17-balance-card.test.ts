/* eslint-disable sort-imports */
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '../..');
const COMP = path.join(ROOT, 'src/components/admin/modal-ajuste-stock/balance-card.tsx');

describe('T-K17 balance-card guardrail', () => {
  let src: string;

  beforeEach(() => {
    src = fs.readFileSync(COMP, 'utf8');
  });

  it('balance-card.tsx exists', () => {
    expect(fs.existsSync(COMP)).toBe(true);
  });

  it('renders product context (RARE BEAUTY / RB-BLUSH-HOPE)', () => {
    expect(src).toContain('RARE BEAUTY');
    expect(src).toContain('RB-BLUSH-HOPE');
    expect(src).toContain('Soft Pinch Liquid Blush');
  });

  it('shows Tono and PRECIO VENTA', () => {
    expect(src).toContain('Tono:');
    expect(src).toContain('PRECIO VENTA');
    expect(src).toContain('$48.500 ARS');
  });

  it('renders stock footprint (TOTAL EN PISO / DISP. INMEDIATO / RESERVADOS PEDIDOS)', () => {
    expect(src).toContain('TOTAL EN PISO');
    expect(src).toContain('DISP. INMEDIATO');
    expect(src).toContain('RESERVADOS PEDIDOS');
  });

  it('has CÁLCULO DINÁMICO EN TIEMPO REAL and SENTIDO', () => {
    expect(src).toContain('CÁLCULO DINÁMICO EN TIEMPO REAL');
    expect(src).toContain('SENTIDO:');
    expect(src).toContain('INGRESO (+ POSITIVO)');
    expect(src).toContain('EGRESO (- NEGATIVO)');
  });

  it('renders PROYECCIÓN POST-CONFIRMACIÓN', () => {
    expect(src).toContain('PROYECCIÓN POST-CONFIRMACIÓN');
    expect(src).toContain('Nuevo stock físico');
    expect(src).toContain('disponibles para venta online');
  });

  it('uses design tokens (--ink, --cream, --surface-brand)', () => {
    expect(src).toContain('var(--ink)');
    expect(src).toContain('var(--cream)');
    expect(src).toContain('var(--surface-brand)');
    expect(src).toContain('var(--surface-container-high)');
  });
});
