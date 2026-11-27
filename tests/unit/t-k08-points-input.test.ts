/* eslint-disable sort-imports */
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '../..');
const COMP = path.join(ROOT, 'src/components/admin/modal-sumar-puntos/points-input.tsx');

describe('T-K08 points-input guardrail', () => {
  let src: string;

  beforeEach(() => {
    src = fs.readFileSync(COMP, 'utf8');
  });

  it('points-input.tsx exists', () => {
    expect(fs.existsSync(COMP)).toBe(true);
  });

  it('renders "Cantidad de puntos" title', () => {
    expect(src).toContain('Cantidad de puntos');
  });

  it('accepts only numeric input (strips non-digits)', () => {
    expect(src).toContain('type="number"');
    expect(src).toContain('replace(/[^0-9]/g, "")');
    expect(src).toContain('placeholder="0"');
  });

  it('provides 4 quick buttons +500 / +1.000 / +2.500 / +5.000', () => {
    expect(src).toContain('+500');
    expect(src).toContain('+1.000');
    expect(src).toContain('+2.500');
    expect(src).toContain('+5.000');
    expect(src).toContain('amount: 500');
    expect(src).toContain('amount: 1000');
    expect(src).toContain('amount: 2500');
    expect(src).toContain('amount: 5000');
  });

  it('calls onAddQuick with the button amount', () => {
    expect(src).toContain('onAddQuick(btn.amount)');
    expect(src).toContain('onClick={() => onAddQuick(btn.amount)}');
  });

  it('shows action label based on isDescontar flag', () => {
    expect(src).toContain('isDescontar ? "descontar" : "acreditar"');
    expect(src).toContain('Ingresá la cantidad a');
  });

  it('uses outline variant for quick buttons and number input', () => {
    expect(src).toContain('variant="outline"');
    expect(src).toContain('type="number"');
  });
});
